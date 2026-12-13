/**
 * The cost guides of #192 by topic: one bathroom guide and one kitchen guide
 * per market, each written for its own country (not translations). The guides
 * of one topic are hreflang alternates of each other, so this is the one place
 * that says which pages belong together. The pages' <head>, the sitemap
 * (astro.config.mjs) and llms.txt all read it.
 *
 * Every path is an exact URL with slashes: other pages link to them, so do not
 * change one without a redirect. There is no Danish kitchen guide.
 */

export const SITE = "https://home-stories.12f.dk";

export type CostGuideTopic = "bathroom" | "kitchen";
export type CostGuideLang = "en" | "da" | "de" | "it" | "nl";

export interface CostGuidePage {
  topic: CostGuideTopic;
  /** hreflang code. English is the US guide and the x-default. */
  lang: CostGuideLang;
  path: string;
}

export type Alternate = { hreflang: string; href: string };

export const costGuidePages: CostGuidePage[] = [
  { topic: "bathroom", lang: "en", path: "/guides/bathroom-remodel-cost/" },
  { topic: "bathroom", lang: "da", path: "/da/renovering-af-badevaerelse/" },
  { topic: "bathroom", lang: "de", path: "/de/badsanierung-kosten/" },
  { topic: "bathroom", lang: "it", path: "/it/ristrutturazione-bagno/" },
  { topic: "bathroom", lang: "nl", path: "/nl/badkamer-renoveren/" },
  { topic: "kitchen", lang: "en", path: "/guides/kitchen-remodel-cost/" },
  { topic: "kitchen", lang: "de", path: "/de/kueche-renovieren-kosten/" },
  { topic: "kitchen", lang: "it", path: "/it/ristrutturazione-cucina/" },
  { topic: "kitchen", lang: "nl", path: "/nl/keuken-renoveren/" },
];

/** One guide; throws at build time when it does not exist. */
export function costGuidePage(topic: CostGuideTopic, lang: CostGuideLang): CostGuidePage {
  const page = costGuidePages.find((p) => p.topic === topic && p.lang === lang);
  if (!page) throw new Error(`No ${topic} cost guide in "${lang}"`);
  return page;
}

/** The hreflang set of a topic: every guide of it, and x-default (English).
 *  Each page of the topic carries this same set, so the links are reciprocal. */
export function costGuideAlternates(topic: CostGuideTopic): Alternate[] {
  const pages = costGuidePages.filter((p) => p.topic === topic);
  return [
    ...pages.map((p) => ({ hreflang: p.lang, href: SITE + p.path })),
    { hreflang: "x-default", href: SITE + costGuidePage(topic, "en").path },
  ];
}
