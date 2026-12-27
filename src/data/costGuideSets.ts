/**
 * The cost guides of #192 by topic: one bathroom guide and one kitchen guide
 * per market, each written for its own country (not translations). The guides
 * of one topic are hreflang alternates of each other, so this is the one place
 * that says which pages belong together, and the one home of each guide's
 * URL, <title> and meta description. The pages, the sitemap (astro.config.mjs)
 * and llms.txt all read it.
 *
 * Every path is an exact URL with slashes: other pages link to them, so do not
 * change one without a redirect.
 */

export const SITE = "https://home-stories.12f.dk";

export type CostGuideTopic = "bathroom" | "kitchen";
export type CostGuideLang = "en" | "da" | "de" | "it" | "nl";

export interface CostGuidePage {
  topic: CostGuideTopic;
  /** hreflang code. English is the US guide and the x-default. */
  lang: CostGuideLang;
  path: string;
  /** The page's <title>; llms.txt lists the guide under it. */
  title: string;
  /** The page's meta description. */
  description: string;
}

export type Alternate = { hreflang: string; href: string };

export const costGuidePages: CostGuidePage[] = [
  {
    topic: "bathroom",
    lang: "en",
    path: "/guides/bathroom-remodel-cost/",
    title: "Bathroom Remodel Cost in 2026: Price per Sq Ft + Calculator",
    description:
      "What a bathroom remodel costs in 2026: national medians, price per square foot by bathroom size, labor vs. materials, permits, and a calculator for your own bathroom.",
  },
  {
    topic: "bathroom",
    lang: "da",
    path: "/da/renovering-af-badevaerelse/",
    title: "Renovering af badeværelse: pris, prisberegner og trin (2026)",
    description:
      "Hvad koster et nyt badeværelse i 2026? Se prisen pr. m², beregn prisen på dit eget, og få rækkefølgen for håndværkerne, tidsplanen og reglerne for vådrum.",
  },
  {
    topic: "bathroom",
    lang: "de",
    path: "/de/badsanierung-kosten/",
    title: "Badsanierung Kosten 2026: Preise pro m², Rechner und Ablauf",
    description:
      "Was kostet eine Badsanierung 2026? Preise pro m² und für 4 bis 10 m², ein Kostenrechner mit Puffer, die Reihenfolge der Gewerke, Dauer, Regeln und Zuschüsse.",
  },
  {
    topic: "bathroom",
    lang: "it",
    path: "/it/ristrutturazione-bagno/",
    title: "Ristrutturazione bagno: costi 2026 al m², fasi e bonus",
    description:
      "Quanto costa rifare un bagno nel 2026: prezzi al metro quadro e per dimensione, le voci del preventivo, l'ordine dei lavori, CILA, impianti a norma e detrazione del 50%.",
  },
  {
    topic: "bathroom",
    lang: "nl",
    path: "/nl/badkamer-renoveren/",
    title: "Badkamer renoveren: kosten per m² en stappenplan (2026)",
    description:
      "Wat kost een badkamer renoveren in 2026? Prijzen per m² en per post uit drie prijsgidsen, een rekenhulp in euro's, de volgorde van de vakmensen en de regels.",
  },
  {
    topic: "kitchen",
    lang: "en",
    path: "/guides/kitchen-remodel-cost/",
    title: "Kitchen Remodel Cost in 2026: Price per Sq Ft + Calculator",
    description:
      "What a kitchen remodel costs in 2026: national medians, cost by kitchen size, cabinets per linear foot, where the money goes, permits, and a calculator.",
  },
  {
    topic: "kitchen",
    lang: "da",
    path: "/da/renovering-af-koekken/",
    title: "Hvad koster et nyt køkken? Pris, prisberegner og plan (2026)",
    description:
      "Hvad koster et nyt køkken i 2026, og hvad koster en makeover? Beregn prisen, se rækkefølgen for håndværkerne, og hvad du selv må lave. Med danske kilder.",
  },
  {
    topic: "kitchen",
    lang: "de",
    path: "/de/kueche-renovieren-kosten/",
    title: "Küche renovieren: Kosten 2026, Rechner und Ablauf",
    description:
      "Was kostet es, die Küche zu renovieren? Preise 2026 für Fronten, Arbeitsplatte und neue Einbauküche, ein Kostenrechner pro m², die Reihenfolge der Gewerke und Regeln.",
  },
  {
    topic: "kitchen",
    lang: "it",
    path: "/it/ristrutturazione-cucina/",
    title: "Ristrutturazione cucina: costi 2026, fasi e bonus mobili",
    description:
      "Quanto costa rifare la cucina nel 2026: prezzi al metro quadro, voci del preventivo da impianti a mobili, l'ordine dei lavori, CILA, gas a norma, detrazione del 50% e bonus mobili.",
  },
  {
    topic: "kitchen",
    lang: "nl",
    path: "/nl/keuken-renoveren/",
    title: "Keuken renoveren kosten: opknappen of nieuwe keuken (2026)",
    description:
      "Wat kost een keuken renoveren in 2026, en wat een nieuwe keuken? Prijzen voor fronten, werkblad, apparatuur en montage, een rekenhulp in euro's en het stappenplan.",
  },
];

/** One guide; throws at build time when it does not exist. */
export function costGuidePage(topic: CostGuideTopic, lang: CostGuideLang): CostGuidePage {
  const page = costGuidePages.find((p) => p.topic === topic && p.lang === lang);
  if (!page) throw new Error(`No ${topic} cost guide in "${lang}"`);
  return page;
}

/** Names of the guide languages, for llms.txt. */
export const COST_GUIDE_LANG_NAMES: Record<CostGuideLang, string> = {
  en: "English (US)",
  da: "Danish (Denmark)",
  de: "German (Germany)",
  it: "Italian (Italy)",
  nl: "Dutch (Netherlands)",
};

/** The hreflang set of a topic: every guide of it, and x-default (English).
 *  Each page of the topic carries this same set, so the links are reciprocal. */
export function costGuideAlternates(topic: CostGuideTopic): Alternate[] {
  const pages = costGuidePages.filter((p) => p.topic === topic);
  return [
    ...pages.map((p) => ({ hreflang: p.lang, href: SITE + p.path })),
    { hreflang: "x-default", href: SITE + costGuidePage(topic, "en").path },
  ];
}
