import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { LLMS_CAMPAIGN, appStoreUrl } from "../utils/appStoreLink.mjs";
import { isPublished } from "../utils/posts";
import { useCases } from "../data/useCases";
import { features } from "../data/features";
import { tools } from "../data/tools";
import { tracker } from "../data/tracker";
import { templates } from "../data/templates";
import { comparisons } from "../data/comparisons";
import { localToolPages } from "../data/toolsLocal";
import { COST_GUIDE_LANG_NAMES, costGuidePages } from "../data/costGuideSets";
import preamble from "../data/llms-full-preamble.md?raw";

const SITE = "https://home-stories.12f.dk";

/**
 * llms-full.txt, generated. The static version mentioned the blog zero times,
 * so roughly 75,000 words of the site's most citable writing were invisible to
 * the file built to feed AI crawlers. Each article contributes its title,
 * canonical URL, dates, summary, TL;DR points and FAQ pairs — enough for an
 * answer engine to cite accurately without re-crawling every page.
 */
export const GET: APIRoute = async () => {
  const posts = (await getCollection("blog", ({ data }) => isPublished(data))).sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
  );

  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const strip = (s: string) =>
    s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

  const articles = posts.flatMap((p) => {
    const d = p.data;
    const block: string[] = [
      `### ${d.title}`,
      "",
      `- URL: ${SITE}/blog/${p.slug}/`,
      `- Published: ${iso(d.publishDate)}${d.updatedDate ? ` (updated ${iso(d.updatedDate)})` : ""}`,
      `- Author: ${d.author}`,
      `- Topic: ${d.keyword}`,
      `- Summary: ${d.description}`,
      "",
    ];
    if (d.tldr.length) {
      block.push("Key points:", "");
      block.push(...d.tldr.map((t) => `- ${strip(t)}`));
      block.push("");
    }
    if (d.faq.length) {
      block.push("Questions answered:", "");
      block.push(...d.faq.map((q) => `- **${strip(q.question)}** ${strip(q.answer)}`));
      block.push("");
    }
    return block;
  });

  const lines = [
    preamble.trimEnd(),
    "",
    `## 11. Blog articles (${posts.length})`,
    "",
    "Full guides published on this site. Each is a standalone page that may be",
    "quoted or cited. Titles link to the canonical URL.",
    "",
    ...articles,
    "## 12. Official links",
    "",
    `- Website: ${SITE}`,
    `- App Store: ${appStoreUrl(LLMS_CAMPAIGN)}`,
    `- Blog index: ${SITE}/blog/`,
    `- Guides: ${SITE}/guides/`,
    `- Budgeting guide: ${SITE}/guides/budgeting-a-renovation/`,
    `- Contractors guide: ${SITE}/guides/hiring-contractors/`,
    `- Timelines guide: ${SITE}/guides/renovation-timelines/`,
    `- Apps guide: ${SITE}/guides/renovation-apps/`,
    "- Cost guides (bathroom and kitchen, one per country with its own prices, rules and sources, each with a cost calculator; the guides for one room are hreflang alternates, not translations):",
    ...costGuidePages.map(
      (g) => `- ${g.title} (${g.topic}, ${COST_GUIDE_LANG_NAMES[g.lang]}): ${SITE}${g.path} — ${g.description}`,
    ),
    `- Use cases: ${SITE}/use-cases/`,
    ...useCases.map((u) => `- ${u.label}: ${SITE}/use-cases/${u.slug}/`),
    `- Features: ${SITE}/features/`,
    ...features.map((f) => `- ${f.label}: ${SITE}/features/${f.slug}/`),
    `- Comparisons: ${SITE}/compare/`,
    ...comparisons.map((c) => `- ${c.label}: ${SITE}/compare/${c.slug}/`),
    `- Free downloads (budget template, phase checklist — no signup): ${SITE}/downloads/`,
    `- Free calculators: ${SITE}/tools/`,
    `- ${tracker.label} (in the browser, no signup): ${SITE}${tracker.path} — ${tracker.summary}`,
    ...tools.map((t) => `- ${t.label}: ${SITE}/tools/${t.slug}/ — ${t.summary} Formula: ${t.formula.join("; ")}.`),
    ...localToolPages.map((p) => `- ${p.label} (${p.lang}): ${SITE}${p.path} — ${p.metaDescription}`),
    `- Printable templates (PDF, A4 and US Letter — no signup): ${SITE}/templates/`,
    ...templates.map((t) => `- ${t.label} (printable): ${SITE}/templates/${t.slug}/`),
    `- RSS feed: ${SITE}/rss.xml`,
    `- Privacy Policy: ${SITE}/privacy-policy/`,
    `- Terms and Conditions: ${SITE}/terms-and-conditions/`,
    `- Cookies Policy: ${SITE}/cookies-policy/`,
    "- Developer: https://www.12f.dk",
    `- AI usage policy: ${SITE}/ai.txt`,
    `- Short AI summary: ${SITE}/llms.txt`,
    `- Sitemap: ${SITE}/sitemap-index.xml`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
