/**
 * Danish calculator forms (#194), and the native pages (#206). Same rules as
 * de.ts: written for local searches, metric, decimal comma, and no figure
 * stated as a fact unless its source is listed under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const contingencyPresets = [
  { value: 15, label: "15 %: nyere hus, kun overflader" },
  { value: 20, label: "20 %: ældre hus, eller vægge der åbnes" },
  { value: 25, label: "25 %: før 1940, eller usikker konstruktion" },
];

const flooringPage: LocalToolPage = {
  lang: "da",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/da/beregnere/gulvberegner/",
  keyword: "laminatgulv beregner",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Gulvberegner",
  h1: "Laminatgulv beregner: hvor meget gulv skal jeg bruge?",
  metaTitle: "Laminatgulv beregner: antal pakker og spild",
  metaDescription: "Beregn hvor meget gulv du skal bruge: mål rummet, læg spild til, og divider med m² pr. pakke. Virker til laminat, klikvinyl og parket.",
  summary: "Antal pakker laminat, klikvinyl eller parket ud fra gulvareal, spild og m² pr. pakke.",
  imageAlt: "Et rum hvor der bliver lagt lyst trægulv, med stablede pakker gulvbrædder og udrullet underlag",
  intro: [
    "Laminatgulv sælges i hele pakker: antal pakker = gulvareal × (1 + spild) ÷ m² pr. pakke, rundet op. En stue på 5,4 × 3,8 m med en niche på 1,5 m² er 22,02 m². Med 10 % spild skal du bruge 24,22 m², og med 1,6 m² pr. pakke bliver det 16 pakker.",
    "Hvor mange m² der er i en pakke, står på etiketten og på produktsiden. Det er forskelligt fra gulv til gulv, så brug tallet for det gulv, du vil købe.",
  ],
  formula: [
    "Gulvareal = længde × bredde + ekstra areal",
    "Areal med spild = gulvareal × (1 + spild i % ÷ 100)",
    "Pakker = areal med spild ÷ m² pr. pakke, rundet op",
  ],
  assumptions: [
    { title: "m² pr. pakke er producentens tal", body: "Det er det areal, brædderne i én pakke dækker. Startværdien på 1,6 m² er kun et eksempel, ikke et bestemt produkt." },
    { title: "Spildet afhænger af rummet", body: "Beregneren starter med 10 %, som Floorshop anbefaler. Gulvlageret siger 5–10 %. Sæt tallet op ved diagonal lægning, sildeben og mange hjørner." },
    { title: "Underlag og lister er ikke med", body: "Underlag købes også efter areal, så regn med m² pr. rulle. Fodlister og overgangslister købes efter længde." },
    { title: "Ekspansionsfugen trækkes ikke fra", body: "Et svømmende gulv skal have en smal fuge ved væggen, som fodlisten dækker. Den ændrer sjældent antallet af pakker, så beregneren bruger hele arealet." },
  ],
  sources: [
    { label: "Floorshop: regn med mindst 8–10 % spild, de anbefaler 10 %, og læg gerne ekstra pakker til side til reparationer", url: "https://floorshop.dk/beregn-gulvareal/" },
    { label: "Gulvlageret: læg 5–10 % til gulvarealet for spild", url: "https://gulvlageret.dk/information/beregn-gulvareal/" },
  ],
  explainer: [
    {
      heading: "Sådan måler du rummet",
      body: [
        "Mål længde og bredde fra væg til væg, der hvor rummet er bredest. Vægge i ældre huse er sjældent helt lige, så brug det største mål.",
        "Er rummet ikke firkantet, så del det op i rektangler. Et L-formet rum bliver til to. Skriv det største som længde og bredde, og læg resten sammen som ekstra areal. Gør det samme med døråbninger og gangen, hvis gulvet fortsætter derud.",
        "Under radiatorer fortsætter gulvet som regel, så det areal skal med. Under køkkenskabe og i indbyggede skabe tæller det kun med, hvis du vil lægge gulv der.",
      ],
    },
    {
      heading: "Regneeksempel: en stue med niche",
      body: [
        "Stuen er 5,4 m lang og 3,8 m bred, altså 20,52 m². Nichen lægger 1,5 m² til, så gulvarealet er 22,02 m².",
        "Med 10 % spild bliver det 24,22 m². Med 1,6 m² pr. pakke er det 24,22 ÷ 1,6 = 15,14, så du køber 16 pakker. De dækker 25,6 m², cirka 3,6 m² mere end gulvet.",
        "Regner du med 15 %, fordi gulvet skal lægges diagonalt, skal du bruge 25,32 m². Det er stadig 16 pakker.",
      ],
    },
    {
      heading: "Hvor meget spild skal du regne med?",
      body: [
        "Spild er det, du saver af og ikke kan bruge et andet sted. Lægger du gulvet lige, kan næste række ofte starte med det stykke, der blev til overs.",
        "Lægger du diagonalt eller i sildeben, skal næsten hvert bræt skæres til ved væggen, og så går der mere til spilde. Følg producentens læggevejledning, eller spørg gulvlæggeren, hvilket tal de regner med.",
      ],
    },
    {
      heading: "Før du bestiller",
      body: [
        "Tjek m² pr. pakke for præcis det gulv, du vælger, for det kan være forskelligt inden for samme mærke. Køb alle pakker på én gang, så de kommer fra samme parti.",
        "Spørg, om butikken tager uåbnede pakker retur. Husk også underlag, fodlister og overgangslister i budgettet.",
      ],
    },
  ],
  faq: [
    { q: "Hvor meget spild skal man regne med ved laminatgulv?", a: "Floorshop siger mindst 8–10 % og anbefaler 10 %. Gulvlageret siger 5–10 %. Lægger du diagonalt eller i sildeben, går der mere til spilde." },
    { q: "Hvor mange pakker laminat skal jeg bruge til 20 m²?", a: "Med 10 % spild skal du bruge 22 m². Med 1,6 m² pr. pakke er det 13,75, altså 14 pakker. Skriv m² pr. pakke for dit eget gulv i beregneren." },
    { q: "Hvordan beregner jeg gulvarealet?", a: "Gang længden med bredden, målt fra væg til væg. Er rummet ikke firkantet, regner du hver del for sig og lægger dem sammen. Læg spildet til til sidst." },
    { q: "Hvordan finder jeg m² pr. pakke?", a: "Det står på pakken. Ellers ganger du et bræts længde med bredden i meter og med antallet af brædder i pakken." },
    { q: "Skal jeg trække fugen ved væggen fra?", a: "Nej. Fugen er smal og ændrer sjældent antallet af pakker. Brug hele målet fra væg til væg." },
    { q: "Kan beregneren også bruges til klikvinyl og parket?", a: "Ja, til alt gulv, der sælges i pakker med et m²-tal. Den kan ikke bruges til gulvtæppe og vinyl på rulle, hvor rullens bredde og samlingerne afgør mængden." },
    { q: "Skal jeg gemme en ekstra pakke?", a: "Gerne. Floorshop foreslår at lægge ekstra pakker til side til reparationer. Det er ikke sikkert, at gulvet stadig sælges, hvis et bræt bliver skadet senere." },
  ],
  appNote: "I Home Stories gemmer du det gulv, du har valgt, som en vare med pris og foto i projektet. Prisen tælles med i projektets samlede sum, og du kan sammenligne billeder fra før og efter.",
  values: { length: 5.4, width: 3.8, extraArea: 1.5, wastePct: 10, packCoverage: 1.6 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "da",
  tool: "paint-calculator",
  calc: "paint",
  path: "/da/beregnere/malingsberegner/",
  keyword: "malingsberegner",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Malingsberegner",
  h1: "Malingsberegner: hvor meget maling skal jeg bruge?",
  metaTitle: "Malingsberegner: hvor meget maling skal jeg bruge?",
  metaDescription: "Beregn hvor meget maling du skal bruge ud fra rummets mål, døre og vinduer, antal lag og malingens rækkeevne. Med formel og regneeksempel.",
  summary: "Vægge og loft, antal lag og rækkeevne omregnet til liter og spande.",
  imageAlt: "En tom stue der bliver malet, med malerspande, en rulle og afdækning på gulvet og en væg der allerede er lysegrøn",
  intro: [
    "Antal liter maling = areal × antal lag ÷ rækkeevne i m² pr. liter. Et soveværelse på 4,2 × 3,4 m med 2,5 m til loftet har 34,4 m² væg, når dør og vindue er trukket fra. To lag med 8 m² pr. liter kræver 8,6 liter, altså to spande på 4,5 liter.",
    "Rækkeevnen er det tal, der svinger mest. Den står på spanden eller i databladet. En ru eller sugende væg bruger mere maling end en glat væg, der er malet før.",
  ],
  formula: [
    "Vægareal = 2 × (længde + bredde) × højde − døre og vinduer",
    "Areal der skal males = vægareal + loft (længde × bredde, hvis det skal med)",
    "Liter = areal × antal lag ÷ rækkeevne",
    "Spande = liter ÷ spandens størrelse, rundet op",
  ],
  assumptions: [
    { title: "Rækkeevnen gælder for ét lag", body: "Silvan angiver 8–10 m² pr. liter for Dyrup Vægmaling Ekstra Dækkende 10. Beregneren starter med 8, det forsigtige tal. Skift det til tallet på din spand." },
    { title: "Rummet er firkantet", body: "Er rummet L-formet, regner du hver del for sig og lægger literne sammen. Skråvægge og trappeopgange måler du for sig." },
    { title: "Grunder er ikke med", body: "Ny puds og nye gipsplader skal ofte grundes først, og grunderen har sin egen rækkeevne. Regn den for sig, med ét lag." },
    { title: "Der er ikke lagt ekstra til", body: "Når du runder op til hele spande, bliver der som regel lidt til overs. Gem det, og skriv farve og rum på låget." },
  ],
  sources: [
    { label: "Silvan, Dyrup Vægmaling Ekstra Dækkende 10: rækkeevne 8–10 m² pr. liter; fås i 0,75, 2,25, 4,5 og 9 liter", url: "https://www.silvan.dk/produkt/dyrup-vaegmaling-ekstra-daekkende-10-hvid-225-l-2860-1835371" },
  ],
  explainer: [
    {
      heading: "Sådan måler du væggene",
      body: [
        "Mål rummets længde og bredde og højden fra gulv til loft. Du behøver ikke måle på millimeteren.",
        "Mål så hver dør og hvert vindue: bredde × højde. Læg arealerne sammen, og skriv summen i feltet. Er du i tvivl, så lad feltet stå på nul. Så får du hellere lidt for meget end for lidt.",
        "Har rummet en niche eller skråvægge, deler du væggene op i rektangler og regner hver del for sig.",
      ],
    },
    {
      heading: "Regneeksempel: et soveværelse på 14 m²",
      body: [
        "Et værelse på 4,2 × 3,4 m med 2,5 m til loftet har 2 × (4,2 + 3,4) × 2,5 = 38 m² væg. Dør og vindue er tilsammen 3,6 m², så der er 34,4 m² at male.",
        "To lag med 8 m² pr. liter: 34,4 × 2 ÷ 8 = 8,6 liter. Det er to spande på 4,5 liter.",
        "Maler du også loftet, kommer der 4,2 × 3,4 = 14,28 m² til. Så er arealet 48,68 m², og du skal bruge 12,2 liter, altså tre spande. Bruger du en særlig loftmaling, regner du loft og vægge hver for sig.",
      ],
    },
    {
      heading: "Sådan læser du rækkeevnen",
      body: [
        "Rækkeevnen står som regel i m² pr. liter: jo højere tal, jo længere rækker malingen. Står den som forbrug i ml pr. m², dividerer du 1.000 med tallet. 125 ml pr. m² er altså 8 m² pr. liter.",
        "Er væggen ru, sugende eller mørk, så regn med et lavere tal eller et ekstra lag. Prøv begge dele i beregneren, og sammenlign.",
      ],
    },
    {
      heading: "Før du køber",
      body: [
        "Læs rækkeevnen på præcis den maling, du vil købe, ikke på en anden fra samme mærke. Sammenlign literprisen på store og små spande, før du vælger.",
        "Får du malingen tonet, så køb alle spande på én gang. Skriv farve, farvekode og rum på låget, så du kan finde den igen, når væggen skal pletmales.",
      ],
    },
  ],
  faq: [
    { q: "Hvor meget maling skal jeg bruge til 20 m²?", a: "Til 20 m² væg og to lag med 8 m² pr. liter skal du bruge 20 × 2 ÷ 8 = 5 liter. Mener du et rum med 20 m² gulv, skal du først regne væggene ud. De fylder som regel en del mere end gulvet." },
    { q: "Hvor mange liter vægmaling går der til pr. m²?", a: "Det står på spanden. Med 8–10 m² pr. liter bruger du 0,1 til 0,125 liter pr. m² for hvert lag. Med to lag går der dobbelt så meget til." },
    { q: "Hvordan beregner jeg vægarealet?", a: "Læg længde og bredde sammen, gang med to, og gang med højden. Træk døre og vinduer fra. Et rum på 4,2 × 3,4 m med 2,5 m til loftet har 38 m² væg, før dør og vindue er trukket fra." },
    { q: "Er ét lag maling nok?", a: "Ofte, hvis du maler med samme farve på en hel væg. Skifter du farve, eller er væggen ny, så regn med to." },
    { q: "Hvor meget maling skal jeg bruge til loftet?", a: "Sæt højden til nul, og sæt kryds ved loftet. 4,2 × 3,4 m er 14,28 m², og to lag med 8 m² pr. liter kræver 3,6 liter." },
    { q: "Skal jeg bruge mere maling til en ru væg?", a: "Ja. En ru eller sugende væg tager mere maling. Brug et lavere tal end det på spanden, eller mal én kvadratmeter som prøve, og regn ud fra den." },
    { q: "Skal jeg male loft eller vægge først?", a: "Loftet først, så væggene og til sidst træværket. Så lander stænkene på flader, du alligevel skal male." },
  ],
  appNote: "I Home Stories gemmer du farve og farvekode for hvert rum i en note. Hver spand kan blive en vare med pris og foto, så den tælles med i projektets samlede sum.",
  values: { length: 4.2, width: 3.4, height: 2.5, openings: 3.6, coats: 2, coverage: 8, tinSize: 4.5 },
  published: "2026-12-27",
};

export const da: ToolLocale = {
  lang: "da",
  ui: {
    numberLocale: "da-DK",
    units: "Enheder",
    metric: "Metrisk (m, cm, L)",
    imperial: "Imperial (ft, in, US gal)",
    result: "Resultat",
    reset: "Nulstil til startværdierne",
    invalid: "Skriv et tal på nul eller mere i hvert felt.",
    zero: "Dækkeevne, flisestørrelse, antal pr. kasse og pakkestørrelse skal være mere end nul.",
    presets: "Hurtigvalg for {label}",
    rangeSep: " – ",
  },
  forms: {
    budget: {
      label: "Budget med buffer",
      legends: ["Det, du ved, det koster", "Buffer til uforudsete udgifter"],
      fields: {
        materials: { label: "Materialer og inventar", hint: "Køkken, fliser, sanitet, gulv, maling." },
        labour: { label: "Arbejdsløn", hint: "Håndværkernes tilbud." },
        fees: { label: "Tilladelser, rådgivning og gebyrer", hint: "Arkitekt, ingeniør, byggetilladelse." },
        other: { label: "Alt det andet", hint: "Container, bortskaffelse, opbevaring, midlertidigt køkken." },
        contingencyPct: { label: "Buffer", hint: "I procent af hele subtotalen ovenfor.", presets: contingencyPresets },
      },
      outputs: { subtotal: "Subtotal før buffer", contingency: "Buffer", total: "Samlet budget" },
    },
    paint: {
      label: "Maling til et rum",
      legends: ["Rummet", "Malingen"],
      fields: {
        length: { label: "Rummets længde" },
        width: { label: "Rummets bredde" },
        height: { label: "Væghøjde" },
        openings: { label: "Døre og vinduer, der trækkes fra", hint: "Deres samlede areal. Lad feltet stå på nul for at være på den sikre side." },
        includeCeiling: { label: "Mal også loftet" },
        coats: { label: "Antal lag", suffix: "lag" },
        coverage: { label: "Dækkeevne pr. lag", hint: "Står på spanden eller i databladet." },
        tinSize: { label: "Spandens størrelse" },
      },
      outputs: { walls: "Vægareal", ceiling: "Loftsareal (hvis valgt)", litres: "Maling i alt", tins: "Spande" },
    },
    tile: {
      label: "Fliser til gulv eller væg",
      legends: ["Fladen", "Fliserne"],
      fields: {
        length: { label: "Længde" },
        width: { label: "Bredde (eller højde på en væg)" },
        extraArea: { label: "Ekstra areal", hint: "En niche eller det andet ben af et L." },
        tileLength: { label: "Flisens længde" },
        tileWidth: { label: "Flisens bredde" },
        wastePct: { label: "Spild", suffix: "%", hint: "Sæt det op ved diagonal lægning og store fliser." },
        tilesPerBox: { label: "Fliser pr. kasse", suffix: "stk." },
      },
      outputs: { area: "Areal", areaWithWaste: "Areal med spild", tiles: "Fliser", boxes: "Kasser", tilesBought: "Fliser i kasserne" },
    },
    flooring: {
      label: "Gulv i pakker",
      legends: ["Gulvet", "Gulvbelægningen"],
      fields: {
        length: { label: "Rummets længde" },
        width: { label: "Rummets bredde" },
        extraArea: { label: "Ekstra areal", hint: "En gang, en karnap eller et skab, målt for sig." },
        wastePct: { label: "Spild", suffix: "%", hint: "Sæt det op ved sildeben, diagonal lægning og mange hjørner." },
        packCoverage: { label: "m² pr. pakke", hint: "Står på pakken eller produktsiden." },
      },
      outputs: {
        area: "Gulvareal",
        areaWithWaste: "Areal med spild",
        packs: "Pakker",
        areaBought: "Pakkerne dækker",
        spare: "Til overs",
      },
    },
    cost: {
      label: "Prisoverslag",
      legends: ["Rummet", "Pris pr. m²", "Buffer til uforudsete udgifter"],
      fields: {
        area: { label: "Gulvareal", hint: "Gulvarealet i det rum, der skal renoveres." },
        priceLow: { label: "Lav pris", hint: "Den billige ende af intervallet." },
        priceHigh: { label: "Høj pris", hint: "Den dyre ende." },
        contingencyPct: { label: "Buffer", hint: "Lægges oven i begge ender af intervallet.", presets: contingencyPresets },
      },
      outputs: { baseLow: "Pris før buffer", contingencyLow: "Buffer", totalLow: "Samlet overslag" },
    },
  },
  page: {
    home: "Forside",
    hub: "Beregnere",
    breadcrumb: "Brødkrummer",
    toCalculator: "Gå til beregneren",
    formula: "Formlen",
    formulaNote: "Beregneren regner i din browser. Intet bliver sendt eller gemt.",
    assumptions: "Antagelser, du kan ændre",
    sources: "Kilder",
    faq: "Ofte stillede spørgsmål",
    otherCalculators: "Flere beregnere",
    moreInEnglish: "Flere beregnere på engelsk",
    ctaHeading: "Hold styr på renoveringen",
    ctaBody: "Home Stories er gratis til iPhone og iPad og kræver ingen konto. Pro er et valgfrit engangskøb.",
    ctaButton: "Se Home Stories",
  },
  hub: {
    path: "/da/beregnere/",
    h1: "Beregnere til renovering",
    metaTitle: "Beregnere til gulv og maling | Home Stories",
    metaDescription: "Gratis beregnere til renovering: pakker laminatgulv med spild, og liter og spande vægmaling til et rum. Med formel, regneeksempel og kilder.",
    intro: [
      "To beregnere til spørgsmålene, før du kører i byggemarkedet: hvor mange pakker laminat skal du bruge, og hvor meget maling? Begge viser formlen, et regneeksempel og kilderne.",
      "Startværdierne er eksempler. Skriv tallene fra din pakke eller spand, så passer resultatet til dit produkt.",
    ],
    guides: {
      heading: "Guider til priser",
      links: [
        { label: "Renovering af badeværelse: priser, faser og regler", path: "/da/renovering-af-badevaerelse/", summary: "Hvad et nyt badeværelse koster, hvad der driver prisen, og en prisberegner til dit eget rum." },
        { label: "Renovering af køkken: priser og faser", path: "/da/renovering-af-koekken/", summary: "Hvad et nyt køkken koster, hvad der indgår i prisen, og hvilken rækkefølge arbejdet skal ske i." },
      ],
    },
  },
  pages: [flooringPage, paintPage],
};
