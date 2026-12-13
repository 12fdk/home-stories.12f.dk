/**
 * The US cost guides (#198): standalone articles under /guides/, not topic
 * hubs, so they are not in guides.ts. The guides hub lists them from here.
 * The pages themselves are src/pages/guides/<slug>.astro.
 */
export interface CostGuide {
  slug: string;
  /** The page's H1. */
  h1: string;
  /** One line for the hub. */
  summary: string;
}

export const costGuides: CostGuide[] = [
  {
    slug: "bathroom-remodel-cost",
    h1: "How much does a bathroom remodel cost in 2026?",
    summary: "National medians, the price per square foot by bathroom size, labor, permits, and a calculator in USD.",
  },
  {
    slug: "kitchen-remodel-cost",
    h1: "How much does a kitchen remodel cost in 2026?",
    summary: "National medians, cost by kitchen size, cabinets per linear foot, where the money goes, and a calculator in USD.",
  },
];
