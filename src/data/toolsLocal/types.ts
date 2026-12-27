/**
 * Types for the calculators in other languages (#194). One file per language
 * (da.ts, de.ts, es.ts, …) holds:
 *   - `ui`: the words of the calculator form itself (units, result, reset, …);
 *   - `forms`: the field and result labels of each calculator, as text laid
 *     over the English form in src/data/tools.ts (names, units and maths are
 *     shared, so a language file can't break a calculation);
 *   - `pages` and `hub`: the native calculator pages under /de/rechner/,
 *     /da/beregnere/, /fr/calculatrices/ and so on (#194, #206).
 *
 * Same rules as tools.ts: each page is written for its own local search, not
 * translated from English, and no figure is stated as a fact unless a source
 * is listed under `sources`. Typical values are editable starting points.
 * Local pages are metric only, with a decimal comma.
 */
import type { Calc, ToolLang } from "../tools";

/** The words of the form around the fields. */
export interface ToolUi {
  /** Intl locale for numbers, e.g. "de-DE": decides the decimal comma. */
  numberLocale: string;
  units: string;
  metric: string;
  imperial: string;
  result: string;
  reset: string;
  /** Shown when a field is empty, negative or not a number. */
  invalid: string;
  /** Shown when a size that is divided by is zero (coverage, pack, tile). */
  zero: string;
  /** aria-label of a group of preset buttons: "{label}" is the field label. */
  presets: string;
  /** "from" and "to" of a range output: "€ 7.200 – 10.800". */
  rangeSep: string;
}

/** Text for one field, laid over the English field with the same name. */
export interface FieldText {
  label: string;
  hint?: string;
  suffix?: string;
  /** Starting value in metric, when the local default differs (tin sizes). */
  metric?: number;
  /** Preset buttons. Values are metric; replaces the English presets. */
  presets?: { value: number; label: string }[];
}

/** One calculator form in one language. */
export interface FormText {
  label: string;
  /** Fieldset legends, in the order of the English form. */
  legends: string[];
  fields: Record<string, FieldText>;
  outputs: Record<string, string>;
}

/** A native calculator page (#194). The form comes from `forms[calc]`. */
export interface LocalToolPage {
  lang: Exclude<ToolLang, "en">;
  /** The English page it is the local version of (hreflang). */
  tool: "flooring-calculator" | "paint-calculator";
  calc: Extract<Calc, "flooring" | "paint">;
  /** Exact URL, with slashes. Other pages link here: do not change it. */
  path: string;
  /** The local search phrase the page is written for, and how it was checked. */
  keyword: string;
  keywordNote: string;
  label: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** One line for the hub. */
  summary: string;
  imageAlt: string;
  intro: string[];
  formula: string[];
  assumptions: { title: string; body: string }[];
  sources: { label: string; url: string }[];
  explainer: { heading: string; body: string[] }[];
  faq: { q: string; a: string }[];
  /** Short line above the app link. Only what the app does today. */
  appNote: string;
  /** Starting values (metric) for this page, over the form's own. */
  values?: Record<string, number>;
  /** YYYY-MM-DD. */
  published: string;
}

/** The words of the page around the calculator, and the hub. */
export interface PageUi {
  home: string;
  /** Name of the hub, e.g. "Rechner". */
  hub: string;
  breadcrumb: string;
  toCalculator: string;
  formula: string;
  formulaNote: string;
  assumptions: string;
  sources: string;
  faq: string;
  otherCalculators: string;
  /** Link text to the English calculators. */
  moreInEnglish: string;
  ctaHeading: string;
  ctaBody: string;
  ctaButton: string;
}

export interface HubText {
  /** "/de/rechner/" */
  path: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  /** Optional: this language's cost guides, listed under the calculators (#195). */
  guides?: { heading: string; links: { label: string; path: string; summary: string }[] };
}

export interface ToolLocale {
  lang: ToolLang;
  ui: ToolUi;
  /** A language only needs the calculators its pages use; toolForm() throws at
   *  build time when a page asks for one that is missing. */
  forms: Partial<Record<Calc, FormText>>;
  page?: PageUi;
  hub?: HubText;
  pages?: LocalToolPage[];
}
