/**
 * English form words. The English field labels live on the forms themselves
 * (src/data/tools.ts), so `forms` is filled in by index.ts. #194
 */
import type { ToolUi } from "./types";

export const ui: ToolUi = {
  numberLocale: "en-US",
  units: "Units",
  metric: "Metric (m, cm, L)",
  imperial: "Imperial (ft, in, US gal)",
  result: "Result",
  reset: "Reset to the starting values",
  invalid: "Enter a number of zero or more in every field.",
  zero: "Coverage, tile size, box size and pack size must be more than zero.",
  presets: "{label} presets",
  rangeSep: " – ",
};
