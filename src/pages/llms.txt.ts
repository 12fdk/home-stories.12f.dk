import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { isPublished } from "../utils/posts";
import { useCases } from "../data/useCases";
import { features } from "../data/features";
import { tools } from "../data/tools";
import { tracker } from "../data/tracker";
import { localToolLocales, localToolPages } from "../data/toolsLocal";
import { templates, templateFiles } from "../data/templates";
import { comparisons } from "../data/comparisons";
import { localizedUseCases, useCaseHref, useCaseHubHref, useCaseLocaleCodes } from "../i18n/useCases";
import { COST_GUIDE_LANG_NAMES, costGuidePages, type CostGuideTopic } from "../data/costGuideSets";
import preamble from "../data/llms-preamble.md?raw";


const SITE = "https://home-stories.12f.dk";

// The cost guides of #192, listed once, by room (src/data/costGuideSets.ts).
const COST_GUIDE_TOPICS: { topic: CostGuideTopic; heading: string }[] = [
  { topic: "bathroom", heading: "Bathroom" },
  { topic: "kitchen", heading: "Kitchen" },
];

/**
 * llms.txt, generated rather than hand-maintained.
 *
 * The hand-written file described the product well but linked only the blog
 * index, so none of the individual articles — the site's most citable content —
 * appeared on the surface built specifically for AI crawlers. Generating the
 * article list from the collection means a new post is listed the moment it
 * ships, and the file can never drift from what is actually published.
 */
export const GET: APIRoute = async () => {
  const posts = (await getCollection("blog", ({ data }) => isPublished(data))).sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
  );

  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const lines = [
    preamble.trimEnd(),
    "",
    "## Blog",
    "",
    "Practical, evidence-based guides on planning, budgeting, sequencing and",
    "documenting home renovations. Every article below is a full page on this",
    "site and may be quoted or cited directly.",
    "",
    `- Blog index: ${SITE}/blog/`,
    `- Guides: ${SITE}/guides/`,
    `- Use cases: ${SITE}/use-cases/`,
    `- Features (free and Pro, with their limits): ${SITE}/features/`,
    `- Comparisons: ${SITE}/compare/`,
    `- Free downloads (budget template, phase checklist — no signup): ${SITE}/downloads/`,
    `- Free calculators (renovation cost, budget and contingency, paint, tile, flooring, wallpaper): ${SITE}/tools/`,
    `- Free renovation tracker in the browser (costs, budget, tasks; no signup): ${SITE}${tracker.path}`,
    `- Printable templates (PDF, A4 and US Letter, no signup): ${SITE}/templates/`,
    `- RSS feed: ${SITE}/rss.xml`,
    "",
    `### Cost guides (${costGuidePages.length})`,
    "",
    "What a bathroom or kitchen renovation costs, one guide per country with that",
    "country's prices, trades, rules and sources, and a cost calculator. The guides",
    "for one room are language versions of each other (hreflang), not translations.",
    ...COST_GUIDE_TOPICS.flatMap(({ topic, heading }) => [
      "",
      `#### ${heading}`,
      "",
      ...costGuidePages
        .filter((g) => g.topic === topic)
        .map((g) => `- [${g.title}](${SITE}${g.path}), in ${COST_GUIDE_LANG_NAMES[g.lang]}: ${g.description}`),
    ]),
    "",
    `### Calculators and tracker (${tools.length + 1})`,
    "",
    `- [${tracker.label}](${SITE}${tracker.path}): ${tracker.metaDescription}`,
    ...tools.map((t) => `- [${t.label}](${SITE}/tools/${t.slug}/): ${t.metaDescription}`),
    ...localToolLocales.flatMap((l) => [
      "",
      `#### Calculators in ${l.lang} (${SITE}${l.hub!.path})`,
      "",
      ...localToolPages.filter((p) => p.lang === l.lang).map((p) => `- [${p.label}](${SITE}${p.path}): ${p.metaDescription}`),
    ]),
    "",
    `### Printable templates (${templates.length})`,
    "",
    ...templates.map((t) => {
      const f = templateFiles(t);
      return `- [${t.label}](${SITE}/templates/${t.slug}/): ${t.metaDescription} PDFs: ${SITE}${f.a4.href} (A4), ${SITE}${f.letter.href} (Letter)`;
    }),
    "",
    `### Use cases (${useCases.length})`,
    "",
    ...useCases.map((u) => `- [${u.label}](${SITE}/use-cases/${u.slug}/): ${u.metaDescription}`),
    ...useCaseLocaleCodes().flatMap((code) => [
      "",
      `#### Use cases in ${code} (${SITE}${useCaseHubHref(code)})`,
      "",
      ...localizedUseCases(code).map((u) => `- [${u.label}](${SITE}${useCaseHref(code, u.slug)}): ${u.metaDescription}`),
    ]),
    "",
    `### Features (${features.length})`,
    "",
    ...features.map((f) => `- [${f.label}](${SITE}/features/${f.slug}/): ${f.metaDescription}`),
    "",
    `### Comparisons (${comparisons.length})`,
    "",
    "Home Stories next to other tools. Competitor facts are sourced and dated on each page.",
    "",
    ...comparisons.map((c) => `- [${c.label}](${SITE}/compare/${c.slug}/): ${c.metaDescription}`),
    "",
    `### All articles (${posts.length})`,
    "",
    ...posts.map((p) => {
      const updated = p.data.updatedDate ? `, updated ${iso(p.data.updatedDate)}` : "";
      return `- [${p.data.title}](${SITE}/blog/${p.slug}/) — ${p.data.description} (published ${iso(p.data.publishDate)}${updated})`;
    }),
    "",
    "## Links",
    "",
    `- Full content for AI: ${SITE}/llms-full.txt`,
    `- AI usage policy: ${SITE}/ai.txt`,
    `- Sitemap: ${SITE}/sitemap-index.xml`,
    `- Privacy Policy: ${SITE}/privacy-policy/`,
    `- Terms and Conditions: ${SITE}/terms-and-conditions/`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
