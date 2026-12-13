/**
 * The native Dutch cost guides (#196, part of #192): their URLs, titles and
 * hreflang sets, in one place for the pages and llms.txt.
 *
 * hreflang: the bathroom guides in da, it, nl, de and en are alternates of each
 * other, and so are the kitchen guides (there is no Danish kitchen guide). The
 * it, de and en pages are built in parallel PRs; these are their agreed URLs.
 */

const SITE = "https://home-stories.12f.dk";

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
  alternates: { hreflang: string; href: string }[];
}

function alternates(paths: Record<string, string>) {
  return [
    ...Object.entries(paths).map(([hreflang, p]) => ({ hreflang, href: SITE + p })),
    { hreflang: "x-default", href: SITE + paths.en },
  ];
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
    alternates: alternates({
      da: "/da/renovering-af-badevaerelse/",
      it: "/it/ristrutturazione-bagno/",
      nl: "/nl/badkamer-renoveren/",
      de: "/de/badsanierung-kosten/",
      en: "/guides/bathroom-remodel-cost/",
    }),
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
    alternates: alternates({
      it: "/it/ristrutturazione-cucina/",
      nl: "/nl/keuken-renoveren/",
      de: "/de/kueche-renovieren-kosten/",
      en: "/guides/kitchen-remodel-cost/",
    }),
  },
];
