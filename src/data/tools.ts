/**
 * The free calculators under /tools/<slug>/ (#162). The maths lives in
 * src/utils/calculators.mjs (tested in tools/calculators.test.mjs); this file
 * holds the words and the form fields.
 *
 * Rules, as for the use-case pages: each page has its own intro, formula,
 * assumptions and FAQ. No figure is stated as a fact unless a source is listed
 * under `sources`; typical values are shown as editable starting points.
 * Post and use-case slugs must exist — the page throws at build time if one is
 * missing or not yet published.
 *
 * Field values are in the unit system named: `metric` for m / cm / m² / L,
 * `imperial` for ft / in / sq ft / US gal. Fields without a `dim` (money,
 * percentages, counts) are the same in both.
 */
export type Dim = "length" | "size" | "area" | "volume" | "coverage" | "price";

/** Key into CALCULATORS in src/utils/calculators.mjs. `cost` has no page of
 *  its own: it is the renovation cost estimate for <ToolEmbed> (#194). */
export type Calc = "budget" | "paint" | "tile" | "flooring" | "cost" | "renovation" | "wallpaper";

/** The languages a calculator form is written in (src/data/toolsLocal/). */
export type ToolLang = "en" | "da" | "de" | "es" | "fr" | "it" | "nb" | "nl" | "pl" | "pt" | "sv";

export interface ToolField {
  name: string;
  label: string;
  /** Unit kind; omit for money, percent and counts. `price` is money per
   *  area (€/m², $/sq ft). */
  dim?: Dim;
  /** An amount of money: the form shows the currency sign after it when it
   *  is given one. */
  money?: boolean;
  /** Shown after the input when there is no dim, e.g. "%" or "coats". */
  suffix?: string;
  metric: number;
  /** Starting value in imperial; defaults to the converted metric value. */
  imperial?: number;
  step?: string;
  hint?: string;
  checkbox?: boolean;
  /** Quick-pick values shown as buttons under the field. */
  presets?: { value: number; label: string }[];
}

export interface ToolOutput {
  name: string;
  label: string;
  dim?: Dim;
  /** Whole numbers (tiles, boxes, packs, tins). */
  count?: boolean;
  /** An amount of money, shown with the currency when the form has one. */
  money?: boolean;
  /** Second result key: the output shows "name – to" as a range (#194). */
  to?: string;
  /** The headline result. */
  main?: boolean;
}

/** What a calculator form needs: the fields and the results. A Tool page has
 *  one; src/data/toolsLocal/ has one per language (#194). */
export interface ToolForm {
  calc: Calc;
  label: string;
  fieldsets: { legend: string; fields: ToolField[] }[];
  outputs: ToolOutput[];
}

export interface Tool extends ToolForm {
  slug:
    | "renovation-cost-calculator"
    | "budget-contingency-calculator"
    | "paint-calculator"
    | "tile-calculator"
    | "flooring-calculator"
    | "wallpaper-calculator";
  calc: "renovation" | "budget" | "paint" | "tile" | "flooring" | "wallpaper";
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** One line for the hub and the footer of sibling pages. */
  summary: string;
  /** Hero photo, from /public/stock. */
  image: string;
  imageAlt: string;
  intro: string[];
  /** The formula, one step per line. */
  formula: string[];
  assumptions: { title: string; body: string }[];
  sources?: { label: string; url: string }[];
  /** Optional longer explanation under the formula: how to measure, a worked
   *  example, what to check before buying (#188). Same sourcing rules. */
  explainer?: { heading: string; body: string[] }[];
  faq: { q: string; a: string }[];
  posts: string[];
  useCases: string[];
  /** Short line above the app link. Only what the app does today. */
  appNote: string;
}

export const tools: Tool[] = [
  {
    slug: "renovation-cost-calculator",
    calc: "renovation",
    label: "Renovation cost calculator",
    h1: "Renovation cost calculator: kitchen, bathrooms and the rest of the house",
    metaTitle: "Home Renovation Cost Calculator: Whole House, per Sq Ft",
    metaDescription:
      "Estimate what a home renovation costs from floor area and price per square foot. Kitchen, bathrooms and other rooms are priced apart, plus a buffer. Free.",
    summary: "A first estimate for a whole home, with the kitchen, the bathrooms and the other rooms priced separately.",
    image: "/stock/uc-gut-renovation.webp",
    imageAlt: "A house interior stripped to brick and studs, ceiling joists exposed and floorboards lifted",
    intro: [
      "Renovation cost = floor area × price per square foot, worked out for each kind of room, plus a contingency. A 150 sq ft kitchen at $330, a 40 sq ft bathroom at $440 and 1,000 sq ft of other rooms at $40 come to $107,100. With a 15% contingency that is $123,165.",
      "The calculator keeps kitchens and bathrooms apart from bedrooms and living rooms, because they cost several times more per square foot. One average price for the whole house hides that. The starting prices are US figures in dollars; replace them with your own quotes as soon as you have some.",
    ],
    fieldsets: [
      {
        legend: "Kitchen",
        fields: [
          { name: "kitchenArea", label: "Kitchen floor area", dim: "area", metric: 14, imperial: 150, step: "any", hint: "Set it to zero if the kitchen stays as it is." },
          { name: "kitchenPrice", label: "Kitchen price per area", dim: "price", metric: 3550, imperial: 330, step: "any", hint: "Mid-range US remodel: about $230 to $430 per sq ft." },
        ],
      },
      {
        legend: "Bathrooms",
        fields: [
          { name: "bathArea", label: "Floor area of all bathrooms", dim: "area", metric: 3.7, imperial: 40, step: "any", hint: "Add the bathrooms you will renovate together." },
          { name: "bathPrice", label: "Bathroom price per area", dim: "price", metric: 4740, imperial: 440, step: "any", hint: "US remodel of a 40 sq ft bathroom: about $250 to $625 per sq ft." },
        ],
      },
      {
        legend: "Everything else",
        fields: [
          { name: "otherArea", label: "Floor area of the other rooms", dim: "area", metric: 93, imperial: 1000, step: "any", hint: "Bedrooms, living rooms and halls. Leave out rooms you will not touch." },
          { name: "otherPrice", label: "Price per area, other rooms", dim: "price", metric: 430, imperial: 40, step: "any", hint: "New surfaces only: about $15 to $60 per sq ft in the US." },
          {
            name: "contingencyPct",
            label: "Contingency",
            suffix: "%",
            metric: 15,
            step: "any",
            hint: "A buffer on the whole subtotal.",
            presets: [
              { value: 15, label: "15%: newer home" },
              { value: 20, label: "20%: older home, or opening walls" },
              { value: 25, label: "25%: pre-war, or structural unknowns" },
            ],
          },
        ],
      },
    ],
    outputs: [
      { name: "kitchen", label: "Kitchen", money: true },
      { name: "bath", label: "Bathrooms", money: true },
      { name: "other", label: "Other rooms", money: true },
      { name: "contingency", label: "Contingency", money: true },
      { name: "total", label: "Estimated renovation cost", money: true, main: true },
    ],
    formula: [
      "kitchen = kitchen area × kitchen price per area (bathrooms and other rooms the same way)",
      "subtotal = kitchen + bathrooms + other rooms",
      "contingency = subtotal × contingency % ÷ 100",
      "renovation cost = subtotal + contingency",
    ],
    assumptions: [
      {
        title: "The starting prices are US figures",
        body: "They come from Block Renovation, a US renovation company, and are in dollars. In another country, or in an expensive city, type a local price per square foot or square metre. The currency is whatever you type.",
      },
      {
        title: "Other rooms get new surfaces only",
        body: "$40 per sq ft sits inside Block's $15 to $60 range for a cosmetic refresh. If you also move walls or replace wiring and pipes, use a higher price. The ranges are further down this page.",
      },
      {
        title: "A price per area is a first estimate",
        body: "A small kitchen still needs an oven, a sink and an electrician, so it costs more per square foot than a large one. Use the result to decide what to ask quotes for, not to sign a contract.",
      },
    ],
    sources: [
      { label: "Block Renovation: How much does it cost to renovate the whole house?", url: "https://www.blockrenovation.com/guides/how-much-does-it-cost-to-renovate-the-whole-house" },
      { label: "Block Renovation: Kitchen remodel cost", url: "https://www.blockrenovation.com/guides/cost/kitchen-remodel-cost" },
      { label: "Block Renovation: Bathroom remodel cost", url: "https://www.blockrenovation.com/guides/cost/bathroom-remodel-cost" },
    ],
    explainer: [
      {
        heading: "How much does it cost to renovate a house per square foot?",
        body: [
          "Block Renovation gives three levels for a whole US home. A cosmetic refresh, with paint, flooring and fixtures but no moved walls, is $15 to $60 per square foot. A mid-range renovation is $60 to $130. A gut renovation, where the house is taken back to the studs and the systems are replaced, is $130 to $200 or more.",
          "For a 2,000 sq ft house that means $30,000 to $120,000 for a refresh and $120,000 to $260,000 for a mid-range renovation. Those are averages over the whole floor area, kitchen and bathrooms included. If you use them here, put the full area under the other rooms and set the kitchen and the bathrooms to zero, or you count them twice.",
        ],
      },
      {
        heading: "From an estimate to a budget",
        body: [
          "Start with the calculator, then replace one price at a time. When the first kitchen quote arrives, divide it by the floor area and type that in. After two or three quotes the estimate is about your house, not an average one.",
          "Then split the total into lines you can follow: materials, labour, permits and fees. The budget and contingency calculator does that sum, and the renovation tracker keeps the planned and paid amounts next to each other while the work runs.",
        ],
      },
    ],
    faq: [
      {
        q: "How accurate is a renovation cost calculator?",
        a: "It gives the order of size, not a price. The floor area is exact, but the price per square foot depends on your region, the state of the house and what you choose. Quotes for a defined scope of work are the only real prices.",
      },
      {
        q: "What does it cost to renovate a 2,000 sq ft house?",
        a: "Block Renovation puts a cosmetic refresh of a 2,000 sq ft US home at $30,000 to $120,000 and a mid-range renovation at $120,000 to $260,000. A gut renovation costs more, from about $130 per square foot.",
      },
      {
        q: "Which rooms cost the most to renovate?",
        a: "Per square foot, bathrooms and kitchens. They hold the plumbing, most of the electrical work, the cabinets and the tiling. With the starting values here, 190 sq ft of kitchen and bathroom cost more than 1,000 sq ft of other rooms.",
      },
      {
        q: "Can I use it in square metres and euros?",
        a: "Yes. Switch the units to metric and type a price per square metre. The calculator shows no currency sign and converts no money, so the starting prices stay US dollars until you replace them.",
      },
      {
        q: "Does the estimate include permits, design and furniture?",
        a: "Only if your price per area does. Add architect fees, permits and furniture in the budget and contingency calculator, or raise the price per area to cover them.",
      },
    ],
    posts: [
      "how-to-budget-a-home-renovation",
      "renovation-contingency-budget",
      "how-to-compare-contractor-quotes",
      "home-renovation-phases",
      "kitchen-renovation-timeline",
    ],
    useCases: ["gut-renovation", "kitchen-renovation", "bathroom-remodel", "renovation-budget-tracker"],
    appNote:
      "An estimate is the start of the budget. In Home Stories you set a budget for each project and add items with their prices as you choose them, so the project total grows from real numbers. The budget vs. actual chart is Pro.",
  },
  {
    slug: "budget-contingency-calculator",
    calc: "budget",
    label: "Budget and contingency calculator",
    h1: "Renovation budget and contingency calculator",
    metaTitle: "Renovation Contingency Calculator: Budget + Buffer",
    metaDescription:
      "Add up a renovation budget and put a contingency on top. Pick 15, 20 or 25% by the state of the house, or type your own. Any currency, no signup.",
    summary: "Add up the lines of a renovation budget and size the contingency on top of them.",
    image: "/stock/tool-budget.webp",
    imageAlt: "A kitchen under renovation with unfinished wooden cabinets, a tape measure and a clipboard of blank paper on the counter",
    intro: [
      "Add every cost you know about, then put the contingency on top of that subtotal: total = subtotal × (1 + contingency %). With a subtotal of 56,500 and a 20% contingency, the buffer is 11,300 and the total budget is 67,800.",
      "The percentage depends on the house, not on a fixed rule. A newer home where only surfaces change carries less risk than an older one where walls and floors come up. The buttons give three starting points; the number is yours to change.",
    ],
    fieldsets: [
      {
        legend: "What you already know it will cost",
        fields: [
          { name: "materials", money: true, label: "Materials and fixtures", metric: 30000, step: "any", hint: "Cabinets, tiles, sanitaryware, flooring, paint." },
          { name: "labour", money: true, label: "Labour", metric: 15000, step: "any", hint: "The contractor and each trade's quote." },
          { name: "fees", money: true, label: "Permits, design and fees", metric: 5000, step: "any", hint: "Architect, engineer, permit and inspection fees." },
          { name: "other", money: true, label: "Everything else", metric: 6500, step: "any", hint: "Skip hire, disposal, storage, a rental while the kitchen is out." },
        ],
      },
      {
        legend: "Contingency",
        fields: [
          {
            name: "contingencyPct",
            label: "Contingency",
            suffix: "%",
            metric: 20,
            step: "any",
            hint: "A percentage of the whole subtotal above.",
            presets: [
              { value: 15, label: "15%: newer home, surfaces only" },
              { value: 20, label: "20%: older home, or opening walls" },
              { value: 25, label: "25%: pre-war, or structural unknowns" },
            ],
          },
        ],
      },
    ],
    outputs: [
      { name: "subtotal", label: "Subtotal before contingency", money: true },
      { name: "contingency", label: "Contingency", money: true },
      { name: "total", label: "Total budget", money: true, main: true },
    ],
    formula: [
      "subtotal = materials + labour + fees + everything else",
      "contingency = subtotal × contingency % ÷ 100",
      "total budget = subtotal + contingency",
    ],
    assumptions: [
      {
        title: "The contingency is on the whole subtotal",
        body: "Not only on the contractor's quote. Overruns turn up in fees, disposal and fixtures as often as in the build, so the buffer covers every line.",
      },
      {
        title: "15, 20 and 25% are starting points",
        body: "They are the rule of thumb from our contingency guide, sized to the age and condition of the house. They are not a statistic about your project. If a surveyor has already found rot or old wiring, go higher.",
      },
      {
        title: "No currency, no tax",
        body: "Type amounts in the currency you think in. The calculator does not add VAT or sales tax; enter amounts the way your quotes state them, and keep that consistent.",
      },
    ],
    faq: [
      {
        q: "What percentage should a renovation contingency be?",
        a: "Our guide uses about 15% for a newer home where only surfaces change, 20% for an older home or any job that opens walls, floors or services, and 25% or more for a pre-war house or known structural problems. Pick the row that matches your house and adjust from there.",
      },
      {
        q: "Should the contingency be part of the budget or on top of it?",
        a: "On top of the costs you know, but inside the total you plan to spend. If you can afford 60,000 in total and want a 20% buffer, the known costs have to fit in 50,000. Divide the total you can afford by 1 + the percentage to find that figure.",
      },
      {
        q: "Can I use this calculator in euros, pounds or kroner?",
        a: "Yes. It only adds and multiplies numbers, so the result is in whatever currency you typed. It shows no currency sign, so nothing is converted or assumed.",
      },
      {
        q: "Is the contingency the same as money for upgrades?",
        a: "No. The contingency is for surprises you could not have priced, like water damage behind a wall. A nicer worktop is a change to the plan and should come from a new decision, not from the buffer.",
      },
      {
        q: "Does this page save what I type?",
        a: "No. The sums run in your browser and nothing is sent anywhere. Reload the page and the starting values come back.",
      },
    ],
    posts: [
      "renovation-contingency-budget",
      "how-to-budget-a-home-renovation",
      "renovation-budget-template",
      "renovation-cost-overrun-statistics",
      "hidden-costs-older-home",
    ],
    useCases: ["kitchen-renovation", "bathroom-remodel", "house-extension", "fixer-upper"],
    appNote:
      "Once the work starts, the plan meets real prices. In Home Stories every item you save adds its price to the project total, so you see how much of the budget is left. The budget vs. actual chart is Pro.",
  },
  {
    slug: "paint-calculator",
    calc: "paint",
    label: "Paint calculator",
    h1: "Paint calculator: how much paint for a room",
    metaTitle: "Paint Calculator: Litres or Gallons for a Room",
    metaDescription:
      "Work out how much paint a room needs from its size, doors and windows, coats and the coverage on your tin. Metric or imperial, with the formula shown.",
    summary: "Wall and ceiling area, coats and coverage turned into litres or gallons, and tins.",
    image: "/stock/tool-paint.webp",
    imageAlt: "An empty living room being painted, with paint tins, a roller tray and a dust sheet on the floor and one wall already pale green",
    intro: [
      "Paint needed = paint area × coats ÷ coverage per litre (or per gallon). For a 4 × 3 m room with 2.5 m walls, minus 3.5 m² of door and window, two coats at 9 m² per litre come to 7 litres.",
      "Coverage is the number that changes most. Paint makers state it per coat on the tin or the data sheet, and rough or fresh plaster takes more than a smooth painted wall. Put in the figure from your tin.",
    ],
    fieldsets: [
      {
        legend: "The room",
        fields: [
          { name: "length", label: "Room length", dim: "length", metric: 4, imperial: 13, step: "any" },
          { name: "width", label: "Room width", dim: "length", metric: 3, imperial: 10, step: "any" },
          { name: "height", label: "Wall height", dim: "length", metric: 2.5, imperial: 8, step: "any" },
          {
            name: "openings",
            label: "Doors and windows to leave out",
            dim: "area",
            metric: 3.5,
            imperial: 38,
            step: "any",
            hint: "Their total area. Measure them, or leave it at zero to be safe.",
          },
          { name: "includeCeiling", label: "Paint the ceiling too", checkbox: true, metric: 0 },
        ],
      },
      {
        legend: "The paint",
        fields: [
          { name: "coats", label: "Coats", suffix: "coats", metric: 2, step: "1" },
          {
            name: "coverage",
            label: "Coverage per coat",
            dim: "coverage",
            metric: 9,
            imperial: 350,
            step: "any",
            hint: "From the tin or data sheet. Wall paints often state about 8–10 m²/L (350–400 sq ft/gal).",
          },
          { name: "tinSize", label: "Tin size", dim: "volume", metric: 2.5, imperial: 1, step: "any" },
        ],
      },
    ],
    outputs: [
      { name: "walls", label: "Wall area to paint", dim: "area" },
      { name: "ceiling", label: "Ceiling area (when ticked)", dim: "area" },
      { name: "litres", label: "Paint needed", dim: "volume", main: true },
      { name: "tins", label: "Tins to buy", count: true },
    ],
    formula: [
      "wall area = 2 × (length + width) × height − doors and windows",
      "paint area = wall area + ceiling (length × width, if ticked)",
      "paint needed = paint area × coats ÷ coverage per coat",
      "tins = paint needed ÷ tin size, rounded up",
    ],
    assumptions: [
      {
        title: "Coverage is per coat, and it is a range",
        body: "Makers quote it for a smooth, sealed surface. The default here is 9 m²/L, or 350 sq ft per US gallon in imperial, inside the ranges the sources below give. Bare plaster, a strong colour change or a rough wall can need noticeably more paint.",
      },
      {
        title: "The room is a rectangle",
        body: "For an L-shaped room, work out each part as its own rectangle and add the results. Sloping ceilings and stairwells need their own measurements.",
      },
      {
        title: "Primer is not included",
        body: "New plaster usually gets a mist coat or a primer first, and primer often covers less per litre than the top coat. Run the calculator again with the primer's coverage and one coat.",
      },
      {
        title: "No allowance for spills or touch-ups",
        body: "Rounding up to whole tins usually leaves a little over. Keep it, with the colour code written on the lid.",
      },
    ],
    sources: [
      {
        label: "Sherwin-Williams paint calculator: a gallon of paint typically covers about 350–400 sq ft",
        url: "https://www.sherwin-williams.com/en-us/color/color-tools/paint-calculator",
      },
      {
        label: "Dulux EasyCare technical data sheet: approx. 8–10 m² per litre, depending on surface porosity, profile and application",
        url: "https://prdakzodecodocumentssa.blob.core.windows.net/public/tds/da/za/en/dulux%20easycare.pdf",
      },
    ],
    explainer: [
      {
        heading: "How to measure a room for paint",
        body: [
          "Measure the length and width of the floor, wall to wall, and the height from the floor to the ceiling. A tape measure along the skirting is accurate enough; you do not need to move furniture to the centimetre.",
          "Then measure each door and window: width × height. Add them up and enter the total in the doors-and-windows field. If you are not sure, leave the field at zero and you will buy a little more, not less.",
          "For a room that is not a rectangle, split it into rectangles and run the calculator once for each, or add the walls of the odd part by hand: width × height for each wall.",
        ],
      },
      {
        heading: "A worked example",
        body: [
          "A 4 × 3 m bedroom with 2.5 m walls has 2 × (4 + 3) × 2.5 = 35 m² of wall. Take off 3.5 m² for a door and a window and 31.5 m² is left to paint.",
          "Two coats at 9 m² per litre: 31.5 × 2 ÷ 9 = 7 litres, which is three 2.5 L tins. Tick the ceiling box and the paint area grows by 4 × 3 = 12 m² to 43.5 m²; at the same coverage that is about 9.7 litres, or four tins. Ceiling paint is often a different product, so in practice you would run the calculator once for the walls and once for the ceiling.",
        ],
      },
      {
        heading: "Why rooms take more paint than the sum says",
        body: [
          "The coverage on the tin is measured on a smooth, sealed surface. Fresh plaster, bare wood and filled patches soak up the first coat, which is why they get a mist coat or primer first.",
          "A big colour change, especially light over dark, can need a third coat. Rollers and trays also hold paint you never get onto the wall. Rounding up to whole tins covers most of this; for a strong colour change, enter three coats and compare.",
        ],
      },
      {
        heading: "Before you buy",
        body: [
          "Check the coverage and the drying time between coats on the product you choose, not the brand's other paints. Buy all the tins of a mixed colour at once, and write the colour code and the room on the lid of the spare tin for touch-ups later.",
        ],
      },
    ],
    faq: [
      {
        q: "How do I work out the area of the walls?",
        a: "Add the length and the width of the room, double it to get the distance round the walls, and multiply by the wall height. Then take off the doors and windows. A 4 × 3 m room with 2.5 m walls has 35 m² of wall before the openings.",
      },
      {
        q: "Do I need one coat or two?",
        a: "Two is the usual plan for walls, especially over a different colour. One coat can be enough when you repaint in the same colour on a sound surface. The calculator multiplies by the coats you enter, so you can compare both.",
      },
      {
        q: "Why does my tin say a different coverage?",
        a: "Each paint is different, and matt, silk, ceiling and trim paints do not spread the same. Use the figure printed on the tin you buy. The value in the calculator is only a starting point.",
      },
      {
        q: "Can I use it for the ceiling only?",
        a: "Yes. Set the wall height to zero and tick the ceiling box. The paint area is then the length times the width of the room.",
      },
      {
        q: "Does it work in gallons?",
        a: "Switch the units to imperial. Lengths become feet, areas square feet, coverage square feet per US gallon and the result US gallons. The values you typed are converted, not reset.",
      },
      {
        q: "How much does one litre or one gallon of paint cover?",
        a: "It depends on the paint and the surface. The technical data sheet in the sources below gives about 8–10 m² per litre for a wall paint, and Sherwin-Williams gives about 350–400 sq ft per gallon. Both are per coat on a prepared surface. Use the figure on your own tin.",
      },
      {
        q: "Should I paint the ceiling or the walls first?",
        a: "The ceiling first, then the walls, then woodwork such as skirting and door frames. Drips and splashes from above then land on surfaces you have not painted yet.",
      },
      {
        q: "How much paint do I need for a ceiling?",
        a: "Multiply the length of the room by its width for the ceiling area, then by the number of coats, and divide by the coverage per litre. A 4 × 3 m ceiling is 12 m²; two coats at 9 m² per litre need about 2.7 litres.",
      },
    ],
    posts: [
      "where-to-start-renovating-new-house",
      "kitchen-renovation-timeline",
      "diy-vs-hire-contractor",
      "renovation-checklist-printable",
    ],
    useCases: ["flooring-and-decorating", "nursery-and-bedroom", "home-office", "rental-property", "diy-projects"],
    appNote:
      "Home Stories keeps a note for the paint code and the colour of each room, and every tin you buy can go in as an item with its price, so the decorating cost adds up as you shop.",
  },
  {
    slug: "tile-calculator",
    calc: "tile",
    label: "Tile calculator",
    h1: "Tile calculator: how many tiles and boxes to buy",
    metaTitle: "Tile Calculator: Tiles and Boxes with Waste",
    metaDescription:
      "Count the tiles and boxes for a floor or wall from its area, the tile size, a waste allowance and tiles per box. Metric or imperial, formula shown.",
    summary: "Tiles and boxes for a floor or wall, from the area, tile size and a waste allowance.",
    image: "/stock/tool-tile.webp",
    imageAlt: "A newly tiled floor with boxes of spare tiles stacked in the corner",
    intro: [
      "Tiles needed = area × (1 + waste %) ÷ area of one tile, rounded up; boxes = tiles ÷ tiles per box, rounded up. A 2 × 1.5 m floor with 30 × 30 cm tiles and 10% waste needs 37 tiles, so 4 boxes of 11.",
      "The waste allowance covers cuts at the edges, breakages and a few spares. It is a choice, not a constant: a straight grid wastes less than a diagonal or herringbone lay, and large tiles waste more per cut.",
    ],
    fieldsets: [
      {
        legend: "The surface",
        fields: [
          { name: "length", label: "Length", dim: "length", metric: 2, imperial: 7, step: "any" },
          { name: "width", label: "Width (or height, for a wall)", dim: "length", metric: 1.5, imperial: 5, step: "any" },
          {
            name: "extraArea",
            label: "Extra area",
            dim: "area",
            metric: 0,
            step: "any",
            hint: "A niche, a splashback or the second leg of an L-shape. Take off a bath or shower tray by lowering length or width.",
          },
        ],
      },
      {
        legend: "The tiles",
        fields: [
          { name: "tileLength", label: "Tile length", dim: "size", metric: 30, imperial: 12, step: "any" },
          { name: "tileWidth", label: "Tile width", dim: "size", metric: 30, imperial: 12, step: "any" },
          {
            name: "wastePct",
            label: "Waste allowance",
            suffix: "%",
            metric: 10,
            step: "any",
            hint: "A planning choice. Raise it for diagonal or herringbone patterns and for large tiles.",
          },
          { name: "tilesPerBox", label: "Tiles per box", suffix: "tiles", metric: 11, imperial: 10, step: "1" },
        ],
      },
    ],
    outputs: [
      { name: "area", label: "Area to tile", dim: "area" },
      { name: "areaWithWaste", label: "Area with waste", dim: "area" },
      { name: "tiles", label: "Tiles needed", count: true, main: true },
      { name: "boxes", label: "Boxes to buy", count: true },
      { name: "tilesBought", label: "Tiles in those boxes", count: true },
    ],
    formula: [
      "area = length × width + extra area",
      "one tile = tile length × tile width",
      "tiles = area × (1 + waste % ÷ 100) ÷ one tile, rounded up",
      "boxes = tiles ÷ tiles per box, rounded up",
    ],
    assumptions: [
      {
        title: "Grout joints are ignored",
        body: "A joint makes each tile cover slightly more than its own size, so leaving it out over-counts by a little. That is the safe side.",
      },
      {
        title: "The waste figure is yours",
        body: "10% is a common starting point for a straight lay of standard tiles. It is not a rule. Patterns, many corners, large or fragile tiles and a narrow room all push it up.",
      },
      {
        title: "Tiles per box comes from the box",
        body: "Some boxes state a coverage instead of a count. Divide that coverage by the area of one tile to get the count, or use the flooring calculator, which works in coverage per pack.",
      },
      {
        title: "Buy from one batch",
        body: "Shade and size can vary between production batches. Buying every box at once, with a spare or two, avoids a mismatched patch later.",
      },
    ],
    faq: [
      {
        q: "How much extra tile should I buy?",
        a: "Most people plan with a waste allowance of about 10% for a simple straight lay and more for diagonal or herringbone layouts. Ask the tiler what they want for the pattern you have chosen, and put that figure in the waste field.",
      },
      {
        q: "How do I measure a wall for tiles?",
        a: "Measure the width and the height you want to tile, and enter them as length and width. Leave out a window or a bath by measuring around them as separate rectangles and adding them in the extra area field.",
      },
      {
        q: "What if my tiles are not square?",
        a: "Enter the two sides separately. A 60 × 30 cm tile covers 0.18 m², whichever way round it is laid.",
      },
      {
        q: "Why does it say more boxes than I expected?",
        a: "Both steps round up. You cannot buy part of a tile or part of a box, so a small change in area or waste can tip the count into another box. The last line shows how many tiles the boxes actually hold.",
      },
      {
        q: "Should I keep the spare tiles?",
        a: "Yes. A few spares from the same batch make a cracked tile easy to replace years later, when the line may no longer be made.",
      },
    ],
    posts: [
      "bathroom-renovation-sequence",
      "how-long-does-a-bathroom-renovation-take",
      "how-long-does-it-take-to-install-flooring",
      "how-to-compare-contractor-quotes",
    ],
    useCases: ["bathroom-remodel", "kitchen-renovation", "flooring-and-decorating", "diy-projects"],
    appNote:
      "In Home Stories a tile you pick can be an item with its price, the shop and a photo, and the tiler's quote goes in as a document beside it.",
  },
  {
    slug: "flooring-calculator",
    calc: "flooring",
    label: "Flooring calculator",
    h1: "Flooring calculator: how many packs of laminate, vinyl or wood",
    metaTitle: "Flooring Calculator: Packs of Laminate or Vinyl",
    metaDescription:
      "Find how many packs of laminate, vinyl plank or engineered wood a room needs from its area, a waste allowance and the coverage per pack. Metric or imperial.",
    summary: "Packs of laminate, vinyl plank or engineered wood from the floor area and pack coverage.",
    image: "/stock/tool-flooring.webp",
    imageAlt: "A room with light wood flooring going down, packs of boards stacked on the floor and a sheet of underlay rolled out",
    intro: [
      "Packs needed = floor area × (1 + waste %) ÷ coverage per pack, rounded up. A 5 × 4 m room plus 1.5 m² of hallway, with 8% waste and 2.22 m² packs, needs 11 packs.",
      "Use the coverage printed on the pack rather than counting boards, because board sizes vary between ranges. The waste allowance covers the offcuts at the end of each row and the cuts around door frames.",
    ],
    fieldsets: [
      {
        legend: "The floor",
        fields: [
          { name: "length", label: "Room length", dim: "length", metric: 5, imperial: 16, step: "any" },
          { name: "width", label: "Room width", dim: "length", metric: 4, imperial: 13, step: "any" },
          {
            name: "extraArea",
            label: "Extra area",
            dim: "area",
            metric: 1.5,
            imperial: 16,
            step: "any",
            hint: "A hallway, a bay window or a cupboard floor, measured separately.",
          },
        ],
      },
      {
        legend: "The flooring",
        fields: [
          {
            name: "wastePct",
            label: "Waste allowance",
            suffix: "%",
            metric: 8,
            step: "any",
            hint: "Raise it for diagonal or herringbone lays, or a room with many corners.",
          },
          {
            name: "packCoverage",
            label: "Coverage per pack",
            dim: "area",
            metric: 2.22,
            imperial: 24,
            step: "any",
            hint: "Printed on the pack or the product page.",
          },
        ],
      },
    ],
    outputs: [
      { name: "area", label: "Floor area", dim: "area" },
      { name: "areaWithWaste", label: "Area with waste", dim: "area" },
      { name: "packs", label: "Packs to buy", count: true, main: true },
      { name: "areaBought", label: "Area those packs cover", dim: "area" },
      { name: "spare", label: "Left over beyond the floor", dim: "area" },
    ],
    formula: [
      "floor area = length × width + extra area",
      "area with waste = floor area × (1 + waste % ÷ 100)",
      "packs = area with waste ÷ coverage per pack, rounded up",
    ],
    assumptions: [
      {
        title: "Coverage per pack is the maker's figure",
        body: "It is the face area of the boards in the pack. The values in the form are only examples; packs differ a lot between ranges.",
      },
      {
        title: "Waste depends on the lay",
        body: "A straight lay in a rectangular room wastes the least. Diagonal and herringbone patterns, and rooms with alcoves, pipes and several doors, need a bigger allowance.",
      },
      {
        title: "Underlay, trims and skirting are separate",
        body: "Underlay is usually sold by area too: run the calculator again with the underlay roll's coverage and no waste. Count thresholds and beading by length.",
      },
      {
        title: "Acclimatisation and expansion gaps are not counted",
        body: "Floating floors are laid with a gap at the walls, hidden by the skirting. It is too small to change the pack count, so the full floor area is used.",
      },
    ],
    explainer: [
      {
        heading: "How to measure a floor",
        body: [
          "Measure the room wall to wall at its longest and widest points, not along the skirting in the middle of a wall. Old walls are rarely straight, and the bigger figure keeps you on the safe side.",
          "Split any room that is not a rectangle into rectangles: an L-shaped room is two, a room with a bay window is a rectangle plus the bay. Enter the biggest as length and width and add the rest as extra area. Include cupboards and the doorway if the new floor runs into them.",
          "Measure in the units the packs are sold in. If the pack states square metres, measure in metres; if it states square feet, measure in feet. The calculator converts, but a mistake in a hand conversion is the most common reason for a short order.",
        ],
      },
      {
        heading: "A worked example",
        body: [
          "A 5 × 4 m living room is 20 m². The hallway the floor continues into adds 1.5 m², so the floor area is 21.5 m².",
          "With an 8% waste allowance that becomes 21.5 × 1.08 = 23.2 m². Packs that cover 2.22 m² each give 23.2 ÷ 2.22 = 10.5, so you buy 11 packs. They cover 24.4 m², which leaves about 2.9 m² beyond the floor: the offcuts, plus roughly one spare pack.",
        ],
      },
      {
        heading: "Choosing the waste allowance",
        body: [
          "Waste is the board you cut off and cannot use elsewhere. In a straight lay, the offcut at the end of one row often starts the next, so little is lost. Diagonal and herringbone patterns cut every board at the walls and lose far more, and so do rooms with many doors, pipes and corners.",
          "The fitting instructions for the product, or the fitter who will lay it, are the best source for the figure. When you have neither, start with the default and raise it for every complication the room has.",
        ],
      },
      {
        heading: "Before you order",
        body: [
          "Check the pack coverage of the exact range you want, because it differs between ranges. Order every pack at once, so they come from the same batch, and read the maker's instructions on acclimatising the boards in the room before laying.",
          "Underlay, door thresholds and skirting or beading are sold separately. Underlay is by area, so run the calculator again with the roll's coverage; thresholds and beading are by length.",
        ],
      },
    ],
    faq: [
      {
        q: "How much extra flooring should I order?",
        a: "Pick a waste allowance for the way the floor is laid and put it in the form. A plain straight lay needs the least. Your fitter or the product's installation guide may recommend a figure; use that when you have it.",
      },
      {
        q: "Do I measure up to the skirting or under it?",
        a: "Measure wall to wall. The expansion gap under the skirting is small, and measuring the full room keeps the count on the safe side.",
      },
      {
        q: "Can I use it for carpet or sheet vinyl?",
        a: "Not well. Carpet and sheet vinyl come off a roll of a fixed width, so the number of drops and the seams decide how much you buy. This calculator is for products sold in packs.",
      },
      {
        q: "What do I do with an L-shaped room?",
        a: "Split it into two rectangles. Enter the bigger one as length and width, and the area of the smaller one as extra area.",
      },
      {
        q: "Should I keep the leftover packs?",
        a: "Keep at least one unopened pack. Boards from the same batch make a repair match, and many ranges change after a few years.",
      },
      {
        q: "How do I convert square feet to square metres?",
        a: "One square metre is about 10.76 square feet, so divide square feet by 10.76 to get square metres, or multiply square metres by 10.76 for square feet. The calculator does this for you when you switch units.",
      },
      {
        q: "Do I count the area under radiators and inside cupboards?",
        a: "Count every part the new floor will cover. Under a radiator it usually runs through, so include it. A fitted cupboard counts only if you plan to floor inside it.",
      },
      {
        q: "Is the same calculator right for laminate, vinyl plank and engineered wood?",
        a: "Yes, as long as the product is sold in packs with a stated coverage. The method is the same; only the coverage per pack and the waste you allow for the lay change.",
      },
    ],
    posts: [
      "how-long-does-it-take-to-install-flooring",
      "how-to-plan-a-home-renovation-step-by-step",
      "hidden-costs-older-home",
      "how-to-budget-a-home-renovation",
    ],
    useCases: ["flooring-and-decorating", "basement-conversion", "loft-conversion", "home-gym", "rental-property"],
    appNote:
      "Home Stories keeps the flooring you choose as an item with its price and a photo, and a before-and-after photo comparison shows the room once the last board is down.",
  },
  {
    slug: "wallpaper-calculator",
    calc: "wallpaper",
    label: "Wallpaper calculator",
    h1: "Wallpaper calculator: how many rolls do I need?",
    metaTitle: "Wallpaper Calculator: Rolls With Pattern Repeat",
    metaDescription:
      "Work out how many rolls of wallpaper a wall or a room needs. Counts whole drops and the pattern repeat, in metric or imperial units, with the formula shown.",
    summary: "Whole drops per roll, with the pattern repeat, turned into the number of rolls to buy.",
    image: "/stock/uc-before-and-after-photo-app.webp",
    imageAlt: "A wall half covered in old floral wallpaper and half stripped to bare plaster, a paint roller on the dust sheet below",
    intro: [
      "Count drops, not square metres. A drop is one strip from ceiling to floor. Rolls = drops needed ÷ whole drops per roll, rounded up. A 4 m wall that is 2.4 m high needs 8 drops of 53 cm paper; a 10 m roll with a 53 cm repeat gives 3 drops, so you buy 3 rolls.",
      "The pattern repeat decides how much you lose. Each drop has to start at the same point of the pattern, so it is cut to a whole number of repeats. The same wall in a plain paper takes 2 rolls instead of 3.",
    ],
    fieldsets: [
      {
        legend: "The wall",
        fields: [
          { name: "wallWidth", label: "Total width of the walls", dim: "length", metric: 4, imperial: 13, step: "any", hint: "For a whole room, add the widths of all the walls you will paper." },
          { name: "height", label: "Wall height", dim: "length", metric: 2.4, imperial: 8, step: "any", hint: "From the skirting board to the ceiling, at the highest point." },
          { name: "trim", label: "Extra per drop for trimming", dim: "size", metric: 10, imperial: 4, step: "any", hint: "About 5 cm (2 in) at the top and at the bottom." },
        ],
      },
      {
        legend: "The wallpaper, from the label",
        fields: [
          { name: "rollWidth", label: "Roll width", dim: "size", metric: 53, imperial: 20.9, step: "any" },
          { name: "rollLength", label: "Roll length", dim: "length", metric: 10, imperial: 32.8, step: "any", hint: "Sold as a double roll? Enter the length of the double roll." },
          { name: "repeat", label: "Pattern repeat", dim: "size", metric: 53, imperial: 20.9, step: "any", hint: "Zero for a plain paper or one with free match." },
        ],
      },
    ],
    outputs: [
      { name: "drops", label: "Drops needed", count: true },
      { name: "cut", label: "Length to cut per drop", dim: "length" },
      { name: "dropsPerRoll", label: "Whole drops from one roll", count: true },
      { name: "rolls", label: "Rolls to buy", count: true, main: true },
    ],
    formula: [
      "drops = total wall width ÷ roll width, rounded up",
      "cut length = wall height + trimming, rounded up to a whole number of repeats",
      "drops per roll = roll length ÷ cut length, rounded down",
      "rolls = drops ÷ drops per roll, rounded up",
    ],
    assumptions: [
      {
        title: "Doors and windows are not taken off",
        body: "You need short pieces above a door and around a window, and they still have to match the pattern. If a wall is mostly glass, leave that part out of the width.",
      },
      {
        title: "A straight match",
        body: "The sum fits papers where every drop starts at the same point of the pattern. A half-drop match can need a different cut; follow the label or ask the shop before you order.",
      },
      {
        title: "No spare roll in the result",
        body: "The answer is what the wall takes when nothing goes wrong. Farrow & Ball advises one roll more. Rolls from a later batch can differ in colour, so buy the spare at the same time.",
      },
    ],
    sources: [
      { label: "Farrow & Ball: Calculating wallpaper quantities (10 m rolls, 53 cm wide)", url: "https://www.farrow-ball.com/us/calculating-wallpaper-quantities" },
    ],
    explainer: [
      {
        heading: "How to measure a room for wallpaper",
        body: [
          "Measure the width of each wall you will paper and add them up. For a whole room that is the distance around it. Measure the height in two or three places and use the largest number, because old ceilings are seldom level.",
          "Then read three numbers on the wallpaper label: the width, the length and the pattern repeat. Roll sizes differ between makers, so check them even if you have bought wallpaper before.",
        ],
      },
      {
        heading: "Worked example: a 4 × 3 m bedroom",
        body: [
          "The walls are 2 × (4 + 3) = 14 m around. With 53 cm paper that is 14 ÷ 0.53 = 26.4, so 27 drops. At 2.4 m high with 10 cm for trimming, a 53 cm repeat makes each drop 2.65 m long. A 10 m roll gives 3 drops, and 27 ÷ 3 = 9 rolls. Without a repeat a roll gives 4 drops and the room takes 7 rolls.",
        ],
      },
    ],
    faq: [
      {
        q: "How many drops do I get from a roll of wallpaper?",
        a: "Divide the roll length by the length of one drop and round down. A 10 m roll gives four drops of 2.5 m, or three when a pattern repeat makes each drop 2.65 m. What is left over is too short for a full drop.",
      },
      {
        q: "Why not divide the wall area by the roll area?",
        a: "Because the end of each roll is wasted. A 10 m roll that is 53 cm wide holds 5.3 m² of paper, but three drops of 2.4 m cover only about 3.8 m² of wall. Working by area makes you order too little.",
      },
      {
        q: "What is a pattern repeat?",
        a: "The distance before the same motif comes back down the roll. It is printed on the label. A larger repeat wastes more paper, because each drop is cut to line up with the one beside it.",
      },
      {
        q: "Should I buy an extra roll?",
        a: "Yes, one spare is common advice for mistakes and later repairs. Check that all rolls have the same batch number, and ask if the shop takes back an unopened roll.",
      },
      {
        q: "Can I use the leftover pieces?",
        a: "Often, above doors and under windows. Do not plan on it: with a large repeat the piece you have is seldom the piece of pattern you need.",
      },
    ],
    posts: [
      "how-to-budget-a-home-renovation",
      "how-to-track-home-improvement-expenses",
      "how-to-organize-renovation-receipts",
      "diy-vs-hire-contractor",
    ],
    useCases: ["paint-color-tracker", "living-room-makeover", "nursery-and-bedroom", "flooring-and-decorating"],
    appNote:
      "Write down the name, the colour code and the batch number before the label goes in the bin. In Home Stories you save the wallpaper as an item in the project, with its price, a photo of the label and the link to the shop.",
  },
];

/**
 * The renovation cost estimate (#194): area × a low and a high price per m²
 * (or per sq ft), plus a contingency. It has no page of its own; the bathroom
 * and kitchen cost guides embed it with <ToolEmbed calc="cost"> and pass the
 * prices their own sources give, so the 0 prices here are never shown
 * (ToolEmbed throws when a cost embed has no prices).
 */
export const costForm: ToolForm = {
  calc: "cost",
  label: "Renovation cost estimate",
  fieldsets: [
    {
      legend: "The room",
      fields: [
        {
          name: "area",
          label: "Floor area",
          dim: "area",
          metric: 6,
          imperial: 65,
          step: "any",
          hint: "The floor area of the room you are renovating.",
        },
      ],
    },
    {
      legend: "Price per area",
      fields: [
        { name: "priceLow", label: "Low price", dim: "price", money: true, metric: 0, step: "any", hint: "The cheaper end of the range." },
        { name: "priceHigh", label: "High price", dim: "price", money: true, metric: 0, step: "any", hint: "The more expensive end." },
      ],
    },
    {
      legend: "Contingency",
      fields: [
        {
          name: "contingencyPct",
          label: "Contingency",
          suffix: "%",
          metric: 15,
          step: "any",
          hint: "Added on top of both ends of the range.",
          presets: [
            { value: 15, label: "15%: newer home, surfaces only" },
            { value: 20, label: "20%: older home, or opening walls" },
            { value: 25, label: "25%: pre-war, or structural unknowns" },
          ],
        },
      ],
    },
  ],
  outputs: [
    { name: "baseLow", to: "baseHigh", label: "Cost before contingency", money: true },
    { name: "contingencyLow", to: "contingencyHigh", label: "Contingency", money: true },
    { name: "totalLow", to: "totalHigh", label: "Estimated total", money: true, main: true },
  ],
};
