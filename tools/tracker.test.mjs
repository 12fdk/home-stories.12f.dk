// Unit tests for src/utils/tracker.mjs (/tools/home-renovation-tracker/, #206).
// node --test 'tools/*.test.mjs'
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  summary,
  sortTasks,
  isLate,
  localDay,
  csvCell,
  costsCsv,
  tasksCsv,
  toBackup,
  parseBackup,
  emptyState,
  isEmpty,
  exampleState,
  MAX_ROWS,
} from "../src/utils/tracker.mjs";

const cost = (o) => ({ what: "x", category: "materials", room: "", planned: 0, paid: 0, ...o });
const task = (o) => ({ what: "x", room: "", due: "", done: false, ...o });

test("a line that ran over counts with what was paid", () => {
  const s = summary({
    budget: 1000,
    costs: [cost({ planned: 300, paid: 350 }), cost({ category: "labour", planned: 500, paid: 100 })],
    tasks: [],
  });
  assert.equal(s.planned, 800);
  assert.equal(s.paid, 450);
  assert.equal(s.expected, 850);
  assert.equal(s.toPay, 400);
  assert.equal(s.left, 150);
  assert.deepEqual(
    s.categories.map((c) => [c.value, c.expected, c.paid]),
    [["materials", 350, 350], ["labour", 500, 100], ["contractor", 0, 0], ["fees", 0, 0]],
  );
});

test("over budget gives a negative rest, and cents stay clean", () => {
  const s = summary({ budget: 0.2, costs: [cost({ planned: 0.1 }), cost({ planned: 0.2 })], tasks: [] });
  assert.equal(s.expected, 0.3);
  assert.equal(s.left, -0.1);
});

test("tasks: open first, by due date, undated last; late only when open", () => {
  const list = [task({ what: "done", done: true, due: "2027-01-01" }), task({ what: "none" }), task({ what: "b", due: "2027-02-01" }), task({ what: "a", due: "2027-01-15" })];
  assert.deepEqual(sortTasks(list).map((t) => t.what), ["a", "b", "none", "done"]);
  assert.equal(list[0].what, "done"); // not sorted in place
  assert.equal(isLate(task({ due: "2027-01-01" }), "2027-01-02"), true);
  assert.equal(isLate(task({ due: "2027-01-02" }), "2027-01-02"), false);
  assert.equal(isLate(task({ due: "2027-01-01", done: true }), "2027-01-02"), false);
  assert.equal(isLate(task({}), "2027-01-02"), false);
});

test("localDay uses the visitor's own day", () => {
  assert.equal(localDay(new Date(2027, 0, 5, 0, 30)), "2027-01-05");
});

test("CSV quotes separators and disarms formulas", () => {
  assert.equal(csvCell('Tiles, 60 × 60 "grey"'), '"Tiles, 60 × 60 ""grey"""');
  assert.equal(csvCell("=HYPERLINK(1)"), "'=HYPERLINK(1)");
  assert.equal(csvCell("@x"), "'@x");
  assert.equal(csvCell(-5), "-5");
  const csv = costsCsv({ costs: [cost({ what: "Tiles", room: "Bath", planned: 100, paid: 40 })] });
  assert.equal(csv, "\ufeffItem,Category,Room,Planned,Paid,Left to pay\r\nTiles,Materials,Bath,100,40,60\r\n");
  assert.match(tasksCsv({ tasks: [task({ what: "Call", due: "2027-01-01", done: true })] }), /Call,,2027-01-01,Yes/);
});

test("a backup survives the round trip", () => {
  const state = exampleState(new Date(2027, 0, 30));
  assert.deepEqual(parseBackup(toBackup(state)), state);
  assert.equal(state.tasks[1].due, "2027-02-04");
});

test("a file that is not a backup is refused, and odd fields are cleaned", () => {
  assert.equal(parseBackup("not json"), null);
  assert.equal(parseBackup("null"), null);
  assert.equal(parseBackup('{"costs":[],"tasks":[]}'), null);
  const wrap = (o) => JSON.stringify({ app: "home-stories-tracker", version: 1, costs: [], tasks: [], ...o });
  assert.equal(parseBackup(wrap({ costs: Array(MAX_ROWS + 1).fill({}) })), null);
  const r = parseBackup(
    wrap({
      budget: "1000",
      extra: 1,
      costs: [{ what: " Tiles ", category: "nope", planned: -4, paid: 1.005, x: 1 }, { what: "" }, null],
      tasks: [{ what: "Call", due: "2027-02-31", done: "yes" }],
    }),
  );
  assert.deepEqual(r, {
    name: "",
    budget: 0,
    costs: [{ what: "Tiles", category: "materials", room: "", planned: 0, paid: 1.01 }],
    tasks: [{ what: "Call", room: "", due: "", done: false }],
  });
});

test("isEmpty", () => {
  assert.equal(isEmpty(emptyState()), true);
  assert.equal(isEmpty({ ...emptyState(), budget: 5 }), false);
});
