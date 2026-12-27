/**
 * The maths behind the /tools/ calculators. Plain ES module, no DOM and no
 * Astro, so the pages, the browser script and tools/calculators.test.mjs all
 * import the same functions. #162
 *
 * Every function works in metric (m, m², litres, m² per litre). The page
 * converts imperial input to metric first and the result back, with the
 * factors in UNITS below. Money is a plain number in whatever currency the
 * visitor thinks in: nothing here knows about currencies.
 *
 * Invalid input (empty, negative, not a number) makes a function return null,
 * and the page shows a dash instead of a misleading number.
 */

/** Counts are rounded up, but 10.000000001 boxes is still 10 boxes. */
const EPS = 1e-9;
export const ceilCount = (x) => Math.ceil(x - EPS) || 0; // `|| 0` turns -0 into 0

const ok = (...values) => values.every((v) => typeof v === "number" && Number.isFinite(v) && v >= 0);

/**
 * Conversion to metric for each kind of quantity. `toMetric` multiplies an
 * imperial value into its metric twin; `digits` is how precisely a converted
 * value is shown in each system.
 */
export const UNITS = {
  length: { metric: "m", imperial: "ft", toMetric: 0.3048, digits: { metric: 2, imperial: 2 } },
  size: { metric: "cm", imperial: "in", toMetric: 2.54, digits: { metric: 1, imperial: 2 } },
  area: { metric: "m²", imperial: "sq ft", toMetric: 0.09290304, digits: { metric: 2, imperial: 1 } },
  volume: { metric: "L", imperial: "US gal", toMetric: 3.785411784, digits: { metric: 2, imperial: 2 } },
  // m² per litre from sq ft per US gallon: 0.09290304 / 3.785411784
  coverage: { metric: "m²/L", imperial: "sq ft/gal", toMetric: 0.09290304 / 3.785411784, digits: { metric: 1, imperial: 0 } },
  // Money per area: a price per sq ft is 10.76× the same price per m², since
  // one sq ft is 0.0929 m². The page puts the currency sign in front of the
  // unit ("€/m²", "$/sq ft"). #194
  price: { metric: "/m²", imperial: "/sq ft", toMetric: 1 / 0.09290304, digits: { metric: 2, imperial: 2 } },
};

export function toMetric(value, dim, system) {
  const unit = UNITS[dim];
  if (!unit || system === "metric") return value;
  return value * unit.toMetric;
}

export function fromMetric(value, dim, system) {
  const unit = UNITS[dim];
  if (!unit || system === "metric") return value;
  return value / unit.toMetric;
}

/** Round to `digits` places without float noise (0.1 + 0.2 → 0.3). */
export function round(value, digits = 2) {
  const f = 10 ** digits;
  return Math.round((value + Number.EPSILON) * f) / f;
}

/**
 * Renovation budget with a contingency on top.
 * The contingency is a percentage of the whole pre-contingency subtotal, not
 * of the build alone (see /blog/renovation-contingency-budget/).
 */
export function budget({ lines, contingencyPct }) {
  if (!Array.isArray(lines) || !ok(...lines, contingencyPct)) return null;
  const subtotal = lines.reduce((sum, v) => sum + v, 0);
  const contingency = subtotal * (contingencyPct / 100);
  return { subtotal, contingency, total: subtotal + contingency };
}

/** Starting contingency by the state of the house, as the contingency post sets it out. */
export const CONTINGENCY_PRESETS = [
  { pct: 15, label: "Newer home, surfaces only" },
  { pct: 20, label: "Older home, or opening walls and floors" },
  { pct: 25, label: "Pre-war, or known structural unknowns" },
];

/**
 * Paint for one rectangular room.
 * Wall area = 2 × (length + width) × height − doors and windows.
 * Litres = paint area × coats ÷ coverage per litre.
 */
export function paint({ length, width, height, openings, includeCeiling, coats, coverage, tinSize }) {
  if (!ok(length, width, height, openings, coats, coverage, tinSize)) return null;
  if (coverage === 0 || tinSize === 0) return null;
  const grossWalls = 2 * (length + width) * height;
  const walls = Math.max(0, grossWalls - openings);
  const ceiling = includeCeiling ? length * width : 0;
  const area = walls + ceiling;
  const litres = (area * coats) / coverage;
  return { grossWalls, walls, ceiling, area, litres, tins: ceilCount(litres / tinSize) };
}

/**
 * Tiles for a floor or wall.
 * Tiles = (area × (1 + waste %)) ÷ area of one tile, rounded up.
 * Tile sizes are in cm (metric) and grout joints are ignored, which slightly
 * over-counts: the safe side.
 */
export function tile({ length, width, extraArea, tileLength, tileWidth, wastePct, tilesPerBox }) {
  if (!ok(length, width, extraArea, tileLength, tileWidth, wastePct, tilesPerBox)) return null;
  const tileArea = (tileLength / 100) * (tileWidth / 100);
  if (tileArea === 0 || tilesPerBox === 0) return null;
  const area = length * width + extraArea;
  const areaWithWaste = area * (1 + wastePct / 100);
  const tiles = ceilCount(areaWithWaste / tileArea);
  const boxes = ceilCount(tiles / tilesPerBox);
  return {
    area,
    tileArea,
    areaWithWaste,
    tiles,
    boxes,
    tilesBought: boxes * tilesPerBox,
    areaBought: boxes * tilesPerBox * tileArea,
  };
}

/**
 * Flooring sold in packs that state their coverage (laminate, vinyl plank,
 * engineered wood).
 * Packs = (area × (1 + waste %)) ÷ coverage per pack, rounded up.
 */
export function flooring({ length, width, extraArea, wastePct, packCoverage }) {
  if (!ok(length, width, extraArea, wastePct, packCoverage) || packCoverage === 0) return null;
  const area = length * width + extraArea;
  const areaWithWaste = area * (1 + wastePct / 100);
  const packs = ceilCount(areaWithWaste / packCoverage);
  const areaBought = packs * packCoverage;
  return { area, areaWithWaste, packs, areaBought, spare: areaBought - area };
}

/**
 * Renovation cost estimate from an area and a price range (#194).
 * cost = area × price per m² (low and high), plus the contingency % on each.
 * The bathroom and kitchen cost guides embed it with their own sourced prices.
 * Low and high are sorted, so swapped inputs still give a sensible range.
 */
export function cost({ area, priceLow, priceHigh, contingencyPct }) {
  if (!ok(area, priceLow, priceHigh, contingencyPct)) return null;
  const lo = Math.min(priceLow, priceHigh);
  const hi = Math.max(priceLow, priceHigh);
  const pct = contingencyPct / 100;
  const baseLow = area * lo;
  const baseHigh = area * hi;
  return {
    area,
    baseLow,
    baseHigh,
    contingencyLow: baseLow * pct,
    contingencyHigh: baseHigh * pct,
    totalLow: baseLow + baseLow * pct,
    totalHigh: baseHigh + baseHigh * pct,
  };
}

/**
 * Whole-home renovation estimate (#206): kitchen, bathrooms and the other rooms
 * each have their own floor area and price per area, because one average price
 * hides that kitchens and bathrooms cost far more per m² than a bedroom.
 */
export function renovation({ kitchenArea, kitchenPrice, bathArea, bathPrice, otherArea, otherPrice, contingencyPct }) {
  if (!ok(kitchenArea, kitchenPrice, bathArea, bathPrice, otherArea, otherPrice, contingencyPct)) return null;
  const kitchen = kitchenArea * kitchenPrice;
  const bath = bathArea * bathPrice;
  const other = otherArea * otherPrice;
  const subtotal = kitchen + bath + other;
  const contingency = subtotal * (contingencyPct / 100);
  return { kitchen, bath, other, subtotal, contingency, total: subtotal + contingency };
}

/**
 * Wallpaper by the drop method (#206). Areas mislead here: a roll is cut into
 * whole drops, and the piece left at the end is usually too short to use.
 * wallWidth and height in m, roll width in cm, roll length in m, repeat and
 * trim in cm. With a repeat, each drop is cut to a whole number of repeats.
 */
export function wallpaper({ wallWidth, height, rollWidth, rollLength, repeat, trim }) {
  if (!ok(wallWidth, height, rollWidth, rollLength, repeat, trim)) return null;
  if (rollWidth === 0 || rollLength === 0 || height === 0) return null;
  const needed = height + trim / 100;
  const cut = repeat > 0 ? ceilCount(needed / (repeat / 100)) * (repeat / 100) : needed;
  const dropsPerRoll = Math.floor(rollLength / cut + EPS);
  if (dropsPerRoll === 0) return null;
  const drops = ceilCount(wallWidth / (rollWidth / 100));
  return { drops, cut, dropsPerRoll, rolls: ceilCount(drops / dropsPerRoll) };
}

export const CALCULATORS = { budget, paint, tile, flooring, cost, renovation, wallpaper };

/**
 * Format a result for the page's language (#192). `useGrouping: "always"`
 * groups 4-digit numbers too: Italian (CLDR minimumGroupingDigits 2) would
 * otherwise print "4000 €" next to body text that says "4.000 €". en, da, de
 * and nl group from 4 digits anyway, so they do not change. A browser without
 * the Intl.NumberFormat v3 values reads "always" as true: grouping as before.
 */
export function formatNumber(value, locale, digits = 2) {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: digits, useGrouping: "always" }).format(value);
}

/** A whole amount in `currency`, grouped like formatNumber ("4.000 €"). */
export function formatMoney(value, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
    useGrouping: "always",
  }).format(value);
}

/**
 * Read a number the way a visitor types it in their language (#194).
 * `decimal` is the page's decimal separator: "," for da/de/it/nl, "." for en.
 * Both separators are accepted, so "2.5" on a German page is still 2,5:
 *   - "." and "," both present: the last one is the decimal separator;
 *   - only the page's thousands separator, in groups of three ("1.500" on a
 *     German page, "1,500" on an English one): a thousands separator;
 *   - otherwise either one is the decimal separator.
 * Spaces (also the no-break spaces Intl writes in "12 000") are ignored.
 * Returns NaN for empty or non-numeric input.
 */
export function parseLocaleNumber(raw, decimal = ".") {
  let s = String(raw ?? "").replace(/[\s\u00a0\u202f']/g, "");
  if (s === "") return NaN;
  const thousands = decimal === "," ? "." : ",";
  const lastDot = s.lastIndexOf(".");
  const lastComma = s.lastIndexOf(",");
  if (lastDot !== -1 && lastComma !== -1) {
    const dec = lastDot > lastComma ? "." : ",";
    const other = dec === "." ? "," : ".";
    s = s.split(other).join("").replace(dec, ".");
  } else if (THOUSANDS[thousands].test(s)) {
    s = s.split(thousands).join("");
  } else {
    s = s.replace(",", ".");
  }
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
  return Number(s);
}

const THOUSANDS = { ".": /^-?\d{1,3}(\.\d{3})+$/, ",": /^-?\d{1,3}(,\d{3})+$/ };
