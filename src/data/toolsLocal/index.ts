/**
 * The calculators in every language (#194): forms for <ToolEmbed> and the
 * native calculator pages under /de/rechner/, /it/calcolatori/ and
 * /nl/rekenhulp/. The words live in one file per language (see types.ts);
 * this file lays them over the English forms in src/data/tools.ts, so field
 * names, units, steps and the maths stay the same in every language.
 */
import { tools, costForm, type Calc, type ToolForm, type ToolLang } from "../tools";
import type { FormText, LocalToolPage, ToolLocale, ToolUi } from "./types";
import { ui as enUi } from "./en";
import { da } from "./da";
import { de } from "./de";
import { it } from "./it";
import { nl } from "./nl";

export type { LocalToolPage, ToolUi, PageUi, HubText, ToolLocale } from "./types";

const SITE = "https://home-stories.12f.dk";

export const TOOL_LANGS: ToolLang[] = ["en", "da", "de", "it", "nl"];

const LOCALES: Record<Exclude<ToolLang, "en">, ToolLocale> = { da, de, it, nl };

/** Currency each language's pages show by default (an embed can override). */
export const DEFAULT_CURRENCY: Record<ToolLang, string | undefined> = {
  en: undefined,
  da: "DKK",
  de: "EUR",
  it: "EUR",
  nl: "EUR",
};

/** The English form of a calculator. */
export function englishForm(calc: Calc): ToolForm {
  if (calc === "cost") return costForm;
  const tool = tools.find((t) => t.calc === calc);
  if (!tool) throw new Error(`No calculator "${calc}"`);
  return tool;
}

export function toolUi(lang: ToolLang): ToolUi {
  return lang === "en" ? enUi : LOCALES[lang].ui;
}

/** Lay one language's words over the English form. Throws at build time when
 *  a language file misses a field, so a form never shows English by accident. */
function overlay(base: ToolForm, text: FormText, where: string): ToolForm {
  if (text.legends.length !== base.fieldsets.length) {
    throw new Error(`${where}: ${text.legends.length} legends for ${base.fieldsets.length} fieldsets`);
  }
  return {
    calc: base.calc,
    label: text.label,
    fieldsets: base.fieldsets.map((set, i) => ({
      legend: text.legends[i],
      fields: set.fields.map((f) => {
        const t = text.fields[f.name];
        if (!t) throw new Error(`${where}: no text for field "${f.name}"`);
        // English preset labels would show on a foreign page: require them.
        if (f.presets && !t.presets) throw new Error(`${where}: no presets for field "${f.name}"`);
        return {
          ...f,
          label: t.label,
          hint: t.hint,
          suffix: f.suffix === undefined ? undefined : (t.suffix ?? f.suffix),
          metric: t.metric ?? f.metric,
          // A local default replaces the imperial one too: it is converted.
          imperial: t.metric === undefined ? f.imperial : undefined,
          presets: t.presets,
        };
      }),
    })),
    outputs: base.outputs.map((o) => {
      const label = text.outputs[o.name];
      if (!label) throw new Error(`${where}: no text for result "${o.name}"`);
      return { ...o, label };
    }),
  };
}

/** A calculator form in a language: English from tools.ts, the others with
 *  their own words over the same fields. */
export function toolForm(calc: Calc, lang: ToolLang): ToolForm {
  const base = englishForm(calc);
  if (lang === "en") return base;
  const locale = LOCALES[lang];
  if (!locale) throw new Error(`No calculator words for "${lang}"`);
  return overlay(base, locale.forms[calc], `toolsLocal/${lang} ${calc}`);
}

/** Every native calculator page, in hub order. */
export const localToolPages: LocalToolPage[] = (["de", "it", "nl"] as const).flatMap((code) => LOCALES[code].pages ?? []);

/** The wave-2 cost guides (#195–#198) link to these: the build fails if one
 *  goes missing or moves. */
export const FIXED_TOOL_PATHS = [
  "/de/rechner/bodenbelag-rechner/",
  "/de/rechner/wandfarbe-rechner/",
  "/it/calcolatori/calcolo-pavimento/",
  "/it/calcolatori/calcolo-pittura-pareti/",
  "/nl/rekenhulp/vloer-berekenen/",
  "/nl/rekenhulp/verf-berekenen/",
];
for (const path of FIXED_TOOL_PATHS) {
  if (!localToolPages.some((p) => p.path === path)) throw new Error(`Calculator page ${path} is missing`);
}

/** Languages with a calculator hub and pages. */
export const localToolLocales: ToolLocale[] = (["de", "it", "nl"] as const).map((code) => LOCALES[code]);

export function localToolLocale(lang: ToolLang): ToolLocale | undefined {
  return lang === "en" ? undefined : LOCALES[lang];
}

/** The page's form: its language's form with the page's own starting values. */
export function localPageForm(page: LocalToolPage): ToolForm {
  const form = toolForm(page.calc, page.lang);
  const values = page.values ?? {};
  for (const name of Object.keys(values)) {
    if (!form.fieldsets.some((s) => s.fields.some((f) => f.name === name))) {
      throw new Error(`${page.path}: no field "${name}" for values`);
    }
  }
  return {
    ...form,
    fieldsets: form.fieldsets.map((set) => ({
      ...set,
      fields: set.fields.map((f) => (f.name in values ? { ...f, metric: values[f.name], imperial: undefined } : f)),
    })),
  };
}

type Alternate = { hreflang: string; href: string };

/** hreflang set for one calculator: the English page, every local page of it
 *  and x-default (English). */
export function toolAlternates(slug: string): Alternate[] {
  const local = localToolPages.filter((p) => p.tool === slug);
  if (local.length === 0) return [];
  const en = `${SITE}/tools/${slug}/`;
  return [
    { hreflang: "en", href: en },
    ...local.map((p) => ({ hreflang: p.lang, href: SITE + p.path })),
    { hreflang: "x-default", href: en },
  ];
}

/** hreflang set for the hubs: /tools/ and each local hub. */
export function toolHubAlternates(): Alternate[] {
  const hubs = localToolLocales.filter((l) => l.hub);
  return [
    { hreflang: "en", href: `${SITE}/tools/` },
    ...hubs.map((l) => ({ hreflang: l.lang, href: SITE + l.hub!.path })),
    { hreflang: "x-default", href: `${SITE}/tools/` },
  ];
}

/** Local hub path for a language, if it has one ("/de/rechner/"). */
export function toolHubHref(lang: string): string | undefined {
  return localToolLocales.find((l) => l.lang === lang)?.hub?.path;
}
