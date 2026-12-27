/**
 * Sums, exports and backup checks for the in-browser renovation tracker
 * (/tools/home-renovation-tracker/, #206). Pure functions, no DOM, tested in
 * tools/tracker.test.mjs. The page is src/components/tools/Tracker.astro.
 *
 * Money is a plain number in whatever currency the visitor thinks in.
 */

export const STORAGE_KEY = "hs-tracker-v1";
export const APP_ID = "home-stories-tracker";
export const MAX_ROWS = 2000;
const MAX_TEXT = 200;

export const CATEGORIES = [
  { value: "materials", label: "Materials" },
  { value: "labour", label: "Labour" },
  { value: "contractor", label: "Contractor" },
  { value: "fees", label: "Fees and other" },
];
const CATEGORY_VALUES = CATEGORIES.map((c) => c.value);
export const categoryLabel = (value) => CATEGORIES.find((c) => c.value === value)?.label ?? value;

export const emptyState = () => ({ name: "", budget: 0, costs: [], tasks: [] });

/** Float noise (0.1 + 0.2) does not belong in a column of money. */
const cents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * A row's expected cost is the planned amount until more than that is paid:
 * a line that ran over counts with what it really cost.
 */
export function summary({ budget, costs, tasks }) {
  const sum = (rows, pick) => cents(rows.reduce((total, row) => total + pick(row), 0));
  const expectedOf = (c) => Math.max(c.planned, c.paid);
  const expected = sum(costs, expectedOf);
  const paid = sum(costs, (c) => c.paid);
  return {
    planned: sum(costs, (c) => c.planned),
    paid,
    expected,
    toPay: cents(expected - paid),
    /** Negative when the expected costs are above the budget. */
    left: cents(budget - expected),
    categories: CATEGORIES.map(({ value, label }) => {
      const rows = costs.filter((c) => c.category === value);
      return { value, label, expected: sum(rows, expectedOf), paid: sum(rows, (c) => c.paid) };
    }),
    tasksDone: tasks.filter((t) => t.done).length,
    tasksTotal: tasks.length,
  };
}

/** Open tasks first, the earliest due date on top, undated ones after them. */
export function sortTasks(tasks) {
  return [...tasks].sort(
    (a, b) => Number(a.done) - Number(b.done) || (a.due || "9999").localeCompare(b.due || "9999"),
  );
}

/** `today` and `due` are YYYY-MM-DD in the visitor's own time zone. */
export const isLate = (task, today) => !task.done && Boolean(task.due) && task.due < today;

/** YYYY-MM-DD of a Date in local time; toISOString() would give the UTC day. */
export function localDay(date) {
  const p = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/**
 * One CSV cell. Text that starts with = + - @ (or a tab or line break) would
 * run as a formula in a spreadsheet, so it gets a leading apostrophe. Numbers
 * are written as numbers.
 */
export function csvCell(value) {
  if (typeof value === "number") return String(value);
  let s = String(value ?? "");
  if (/^[=+\-@\t\r\n]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

/** The byte order mark makes Excel read the file as UTF-8. */
const toCsv = (rows) => `\ufeff${rows.map((r) => r.map(csvCell).join(",")).join("\r\n")}\r\n`;

export function costsCsv({ costs }) {
  return toCsv([
    ["Item", "Category", "Room", "Planned", "Paid", "Left to pay"],
    ...costs.map((c) => [
      c.what,
      categoryLabel(c.category),
      c.room,
      c.planned,
      c.paid,
      cents(Math.max(0, c.planned - c.paid)),
    ]),
  ]);
}

export function tasksCsv({ tasks }) {
  return toCsv([
    ["Task", "Room", "Due", "Done"],
    ...sortTasks(tasks).map((t) => [t.what, t.room, t.due, t.done ? "Yes" : "No"]),
  ]);
}

export const toBackup = (state) => JSON.stringify({ app: APP_ID, version: 1, ...state }, null, 2);

const text = (v) => (typeof v === "string" ? v.trim().slice(0, MAX_TEXT) : "");
const money = (v) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? cents(v) : 0);
/** A real calendar day: 2027-02-31 matches the pattern but is not one. */
const day = (v) => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return "";
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0, 10) === v ? v : "";
};

export const cleanCost = (c) => ({
  what: text(c?.what),
  category: CATEGORY_VALUES.includes(c?.category) ? c.category : "materials",
  room: text(c?.room),
  planned: money(c?.planned),
  paid: money(c?.paid),
});

export const cleanTask = (t) => ({
  what: text(t?.what),
  room: text(t?.room),
  due: day(t?.due),
  done: t?.done === true,
});

/**
 * Read a backup file or the saved copy. Returns null when it is not one, so
 * the page can keep what it has. Only known fields survive.
 */
export function parseBackup(raw) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (data?.app !== APP_ID || data.version !== 1) return null;
  if (!Array.isArray(data.costs) || !Array.isArray(data.tasks)) return null;
  if (data.costs.length > MAX_ROWS || data.tasks.length > MAX_ROWS) return null;
  return {
    name: text(data.name),
    budget: money(data.budget),
    costs: data.costs.map(cleanCost).filter((c) => c.what),
    tasks: data.tasks.map(cleanTask).filter((t) => t.what),
  };
}

export const isEmpty = (s) => !s.name && !s.budget && !s.costs.length && !s.tasks.length;

/** The labelled example. `today` is a Date; the due dates follow from it. */
export function exampleState(today) {
  const inDays = (n) => localDay(new Date(today.getFullYear(), today.getMonth(), today.getDate() + n));
  return {
    name: "Example: bathroom",
    budget: 18000,
    costs: [
      { what: "Wall and floor tiles", category: "materials", room: "Bathroom", planned: 2400, paid: 2550 },
      { what: "Shower, toilet and basin", category: "materials", room: "Bathroom", planned: 3200, paid: 0 },
      { what: "Plumber, first payment", category: "contractor", room: "Bathroom", planned: 4500, paid: 4500 },
      { what: "Tiler, five days", category: "labour", room: "Bathroom", planned: 2750, paid: 0 },
      { what: "Permit and skip hire", category: "fees", room: "", planned: 850, paid: 600 },
    ],
    tasks: [
      { what: "Photograph the pipes before the walls close", room: "Bathroom", due: inDays(2), done: false },
      { what: "Order the shower screen", room: "Bathroom", due: inDays(5), done: false },
      { what: "Get three quotes", room: "", due: "", done: true },
    ],
  };
}
