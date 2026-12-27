/**
 * The in-browser renovation tracker (#206). It is not a calculator, so it is
 * not in tools.ts; the tools hub, the use-case pages and llms.txt read its
 * words and links from here.
 */
export const tracker = {
  slug: "home-renovation-tracker",
  path: "/tools/home-renovation-tracker/",
  label: "Home renovation tracker",
  h1: "Home renovation tracker: costs, budget and tasks on one page",
  metaTitle: "Free Home Renovation Tracker: Costs, Budget, Tasks",
  metaDescription:
    "Track a home improvement project in your browser: planned and paid costs, what is left of the budget, and tasks with due dates. Free, no signup, CSV export.",
  summary: "A page that adds up planned and paid costs, shows what is left of the budget and keeps the task list.",
  image: "/stock/uc-renovation-budget-tracker.webp",
  imageAlt:
    "A tape measure, a notebook, a pencil and a coffee mug on a wooden table in a room under renovation, a stepladder by the window",
  /** Use-case pages that link to it. */
  useCases: [
    "renovation-budget-tracker",
    "renovation-expense-tracker",
    "punch-list-app",
    "kitchen-renovation",
    "bathroom-remodel",
    "gut-renovation",
    "fixer-upper",
    "first-time-homeowner",
    "diy-projects",
    "home-repairs-and-maintenance",
    "renovating-with-a-partner",
  ],
};
