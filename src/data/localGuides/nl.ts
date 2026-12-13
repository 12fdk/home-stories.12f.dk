/**
 * The native Dutch cost guides (#196, part of #192): their URLs and titles, in
 * one place for the pages and llms.txt. Their hreflang sets are in
 * src/data/costGuideSets.ts.
 */

export interface LocalGuide {
  slug: string;
  /** Exact URL, with slashes. Other locales' hreflang points here: do not change it. */
  path: string;
  /** The local search phrase the page is written for, and how it was checked. */
  keyword: string;
  keywordNote: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** YYYY-MM-DD. */
  published: string;
}

export const nlGuides: LocalGuide[] = [
  {
    slug: "badkamer-renoveren",
    path: "/nl/badkamer-renoveren/",
    keyword: "badkamer renoveren kosten",
    keywordNote:
      "Google NL autocomplete (Dec 2026): badkamer renoveren kosten, badkamer renoveren prijs, nieuwe badkamer kosten, badkamer verbouwen kosten per m2. The results page is all price-per-m² guides.",
    h1: "Badkamer renoveren: kosten, stappenplan en planning",
    metaTitle: "Badkamer renoveren: kosten per m² en stappenplan (2026)",
    metaDescription:
      "Wat kost een badkamer renoveren in 2026? Prijzen per m² en per post uit drie prijsgidsen, een rekenhulp in euro's, de volgorde van de vakmensen en de regels.",
    published: "2026-12-13",
  },
  {
    slug: "keuken-renoveren",
    path: "/nl/keuken-renoveren/",
    keyword: "keuken renoveren kosten",
    keywordNote:
      "Google NL autocomplete (Dec 2026): keuken renoveren kosten, keuken renoveren of vernieuwen, keuken renoveren nieuwe deurtjes, nieuwe keuken kosten. In NL 'keuken renoveren' often means keeping the cabinets, so the page prices both.",
    h1: "Keuken renoveren of een nieuwe keuken: wat kost het?",
    metaTitle: "Keuken renoveren kosten: opknappen of nieuwe keuken (2026)",
    metaDescription:
      "Wat kost een keuken renoveren in 2026, en wat een nieuwe keuken? Prijzen voor fronten, werkblad, apparatuur en montage, een rekenhulp in euro's en het stappenplan.",
    published: "2026-12-13",
  },
];
