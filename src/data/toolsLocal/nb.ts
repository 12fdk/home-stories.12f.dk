/**
 * Norwegian Bokmål calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const flooringPage: LocalToolPage = {
  lang: "nb",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/nb/kalkulatorer/gulvkalkulator/",
  keyword: "gulvkalkulator",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Gulvkalkulator",
  h1: "Gulvkalkulator: hvor mange pakker gulv trenger du?",
  metaTitle: "Gulvkalkulator: antall pakker laminat og svinn",
  metaDescription: "Regn ut hvor mange pakker gulv du trenger: mål rommet, legg til svinn og del på m² per pakke. For laminat, klikkvinyl og parkett.",
  summary: "Antall pakker laminat, klikkvinyl eller parkett ut fra gulvareal, svinn og m² per pakke.",
  imageAlt: "Et rom der det legges lyst tregulv, med stablede pakker gulvbord og utrullet underlag",
  intro: [
    "Gulv selges i hele pakker: antall pakker = gulvareal × (1 + svinn) ÷ m² per pakke, rundet opp. En stue på 5,1 × 4,2 m med en nisje på 1,6 m² er 23,02 m². Med 10 % svinn trenger du 25,32 m², og med 1,835 m² per pakke blir det 14 pakker.",
    "Hvor mange m² det er i en pakke, står på etiketten og på produktsiden. Det varierer fra gulv til gulv, så bruk tallet for det gulvet du skal kjøpe.",
  ],
  formula: [
    "Gulvareal = lengde × bredde + ekstra areal",
    "Areal med svinn = gulvareal × (1 + svinn i % ÷ 100)",
    "Pakker = areal med svinn ÷ m² per pakke, rundet opp",
  ],
  assumptions: [
    { title: "m² per pakke er produsentens tall", body: "Det er arealet bordene i én pakke dekker. Startverdien 1,835 m² gjelder et laminatgulv fra Pergo med 7 bord på 1380 × 190 mm. Skriv inn tallet for ditt eget gulv." },
    { title: "Svinnet avhenger av rommet og mønsteret", body: "Kalkulatoren starter med 10 %, som Montér oppgir for de fleste vanlige gulv. For fiskebein og diagonal legging oppgir de ofte rundt 15 %." },
    { title: "Underlag og lister er ikke med", body: "Underlag kjøpes også etter areal, så regn med m² per rull. Gulvlister og overgangslister kjøpes etter lengde." },
    { title: "Fugen langs veggen trekkes ikke fra", body: "Et flytende gulv trenger en smal fuge mot veggen, som gulvlisten dekker. Den endrer sjelden antall pakker, så kalkulatoren bruker hele arealet." },
  ],
  sources: [
    { label: "Montér: ca. 10 % svinn for de fleste vanlige gulv, ofte ca. 15 % ved mønster som fiskebein; rund alltid opp til hele pakker", url: "https://www.monter.no/tips-og-inspirasjon/gulv/slik-regner-du-ut-hvor-mye-gulv-du-trenger" },
    { label: "Gausdal Landhandleri, Pergo laminatgulv New England eik: 1,835 m² per pakke, 7 bord på 1380 × 190 mm", url: "https://www.gaus.no/produkter/gulv-vegg-og-tak/gulv/laminat/49716501-laminatg-l0231-new-england-eik-pl" },
  ],
  explainer: [
    {
      heading: "Slik måler du rommet",
      body: [
        "Mål lengde og bredde fra vegg til vegg, der rommet er bredest. Vegger i eldre hus er sjelden helt rette, så bruk det største målet.",
        "Er rommet ikke rektangulært, deler du det opp i rektangler. Et L-formet rom blir to. Skriv inn det største som lengde og bredde, og legg sammen resten som ekstra areal. Gjør det samme med døråpninger og gangen hvis gulvet fortsetter dit.",
        "Under radiatorer fortsetter gulvet som regel, så ta med det arealet. Under kjøkkenskap og i innebygde skap teller det bare med hvis du skal legge gulv der.",
      ],
    },
    {
      heading: "Regneeksempel: en stue med nisje",
      body: [
        "Stuen er 5,1 m lang og 4,2 m bred, altså 21,42 m². Nisjen legger til 1,6 m², så gulvarealet er 23,02 m².",
        "Med 10 % svinn blir det 25,32 m². Med 1,835 m² per pakke er det 25,32 ÷ 1,835 = 13,8, så du kjøper 14 pakker. De dekker 25,69 m², rundt 2,7 m² mer enn gulvet.",
        "Legger du gulvet diagonalt og regner med 15 % svinn, trenger du 26,47 m². Da blir det 15 pakker.",
      ],
    },
    {
      heading: "Hvor mye svinn skal du regne med?",
      body: [
        "Svinn er det du kapper av og ikke kan bruke et annet sted. Legger du gulvet rett, kan neste rad ofte starte med biten som ble til overs.",
        "Legger du diagonalt eller i fiskebein, må nesten hvert bord kappes mot veggen, og da går det med mer. Følg leggeanvisningen fra produsenten, eller spør gulvleggeren hvilket tall de bruker.",
      ],
    },
    {
      heading: "Før du bestiller",
      body: [
        "Sjekk m² per pakke for akkurat det gulvet du velger, for det kan variere innenfor samme merke. Kjøp alle pakkene samtidig, så de kommer fra samme parti.",
        "Spør om butikken tar uåpnede pakker i retur. Husk også underlag, gulvlister og overgangslister i budsjettet.",
      ],
    },
  ],
  faq: [
    { q: "Hvor mye svinn må jeg regne med på laminat?", a: "Montér oppgir rundt 10 % for de fleste vanlige gulv og ofte rundt 15 % når gulvet legges i mønster, som fiskebein." },
    { q: "Hvor mange pakker gulv trenger jeg til 20 m²?", a: "Med 10 % svinn trenger du 22 m². Med 1,835 m² per pakke er det 11,99, altså 12 pakker. Skriv inn m² per pakke for ditt eget gulv i kalkulatoren." },
    { q: "Hvordan regner jeg ut gulvarealet?", a: "Gang lengden med bredden, målt fra vegg til vegg. Er rommet ikke rektangulært, regner du ut hver del for seg og legger dem sammen. Legg til svinnet til slutt." },
    { q: "Hvordan finner jeg m² per pakke?", a: "Det står på pakken. Ellers ganger du lengden og bredden på et bord i meter med antall bord: 1,38 × 0,19 × 7 = 1,835 m²." },
    { q: "Skal jeg trekke fra fugen langs veggen?", a: "Nei. Fugen er smal og endrer sjelden antall pakker. Bruk hele målet fra vegg til vegg." },
    { q: "Fungerer kalkulatoren for klikkvinyl og parkett?", a: "Ja, for alle gulv som selges i pakker med oppgitt m². Den passer ikke for teppe og vinyl på rull, der bredden på rullen og skjøtene avgjør." },
    { q: "Bør jeg ta vare på en ekstra pakke?", a: "Gjerne. Hvis et bord blir skadet senere, er det ikke sikkert at gulvet fortsatt er i salg." },
  ],
  appNote: "I Home Stories lagrer du gulvet du har valgt, som en gjenstand med pris og bilde i prosjektet. Prisen regnes med i prosjektets totalsum, og du kan sammenligne bilder fra før og etter.",
  values: { length: 5.1, width: 4.2, extraArea: 1.6, wastePct: 10, packCoverage: 1.835 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "nb",
  tool: "paint-calculator",
  calc: "paint",
  path: "/nb/kalkulatorer/malingskalkulator/",
  keyword: "malingskalkulator",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Malingskalkulator",
  h1: "Malingskalkulator: hvor mye maling trenger jeg?",
  metaTitle: "Malingskalkulator: hvor mye maling trenger jeg?",
  metaDescription: "Regn ut hvor mye maling du trenger ut fra rommets mål, dører og vinduer, antall strøk og malingens dekkevne. Med formel og regneeksempel.",
  summary: "Vegger og tak, antall strøk og dekkevne regnet om til liter og spann.",
  imageAlt: "En tom stue som males, med malingsspann, en rull og dekkpapir på gulvet og en vegg som allerede er lysegrønn",
  intro: [
    "Antall liter maling = areal × antall strøk ÷ dekkevne i m² per liter. Et soverom på 4,3 × 3,2 m med 2,4 m takhøyde har 32,5 m² vegg når dør og vindu er trukket fra. To strøk med 9 m² per liter krever 7,2 liter, altså tre spann på 3 liter.",
    "Dekkevnen er tallet som varierer mest. Den står på spannet eller i databladet. En ru eller porøs vegg trenger mer maling enn en glatt vegg som er malt før.",
  ],
  formula: [
    "Veggareal = 2 × (lengde + bredde) × høyde − dører og vinduer",
    "Areal som skal males = veggareal + tak (lengde × bredde, hvis det skal med)",
    "Liter = areal × antall strøk ÷ dekkevne",
    "Spann = liter ÷ størrelsen på spannet, rundet opp",
  ],
  assumptions: [
    { title: "Dekkevnen gjelder for ett strøk", body: "Montér oppgir at 1 liter maling dekker rundt 8–10 m² på en overflate som er behandlet før. Kalkulatoren starter midt i intervallet, med 9. Bytt til tallet på ditt spann." },
    { title: "Rommet er rektangulært", body: "Er rommet L-formet, regner du ut hver del for seg og legger sammen literne. Skråtak og trappeganger måler du for seg." },
    { title: "Grunning er ikke med", body: "Porøst underlag bør grunnes først, og grunningen har sin egen dekkevne. Regn den ut for seg, med ett strøk." },
    { title: "Det er ikke lagt til noe ekstra", body: "Når du runder opp til hele spann, blir det som regel litt til overs. Ta vare på det, og skriv farge og rom på lokket." },
  ],
  sources: [
    { label: "Montér: 1 liter maling dekker ca. 8–10 m² på en allerede behandlet overflate; regn med to strøk; grunning på porøst underlag", url: "https://www.monter.no/tips-og-inspirasjon/interiormaling/hvor-mye-maling-trenger-jeg" },
  ],
  explainer: [
    {
      heading: "Slik måler du veggene",
      body: [
        "Mål lengden og bredden på rommet og høyden fra gulv til tak. Du trenger ikke å måle på millimeteren.",
        "Mål så hver dør og hvert vindu: bredde × høyde. Legg sammen arealene og skriv summen i feltet. Er du i tvil, lar du feltet stå på null. Da får du heller litt for mye enn for lite.",
        "Har rommet en nisje eller skråtak, deler du veggene i rektangler og regner ut hver del for seg.",
      ],
    },
    {
      heading: "Regneeksempel: et soverom på 14 m²",
      body: [
        "Et rom på 4,3 × 3,2 m med 2,4 m takhøyde har 2 × (4,3 + 3,2) × 2,4 = 36 m² vegg. Dør og vindu er til sammen 3,5 m², så det er 32,5 m² å male.",
        "To strøk med 9 m² per liter: 32,5 × 2 ÷ 9 = 7,2 liter. Det blir tre spann på 3 liter.",
        "Maler du taket også, kommer 4,3 × 3,2 = 13,76 m² i tillegg. Da er arealet 46,26 m², og du trenger 10,3 liter, altså fire spann. Bruker du egen takmaling, regner du ut tak og vegger hver for seg.",
      ],
    },
    {
      heading: "Slik leser du dekkevnen",
      body: [
        "Dekkevnen står som regel i m² per liter: jo høyere tall, jo lenger rekker malingen. Står det et forbruk i ml per m², deler du 1000 på tallet. 125 ml per m² er altså 8 m² per liter.",
        "Er veggen ru, porøs eller mørk, regner du med et lavere tall eller et ekstra strøk. Prøv begge deler i kalkulatoren og sammenlign.",
      ],
    },
    {
      heading: "Før du kjøper",
      body: [
        "Les dekkevnen på akkurat den malingen du skal kjøpe, ikke på en annen fra samme merke. Sammenlign literprisen på store og små spann før du velger.",
        "Får du malingen blandet i en farge, kjøper du alle spannene samtidig. Skriv farge, fargekode og rom på lokket, så finner du den igjen når veggen skal flekkes.",
      ],
    },
  ],
  faq: [
    { q: "Hvor mye maling trenger jeg til 20 m²?", a: "Til 20 m² vegg og to strøk med 9 m² per liter trenger du 20 × 2 ÷ 9 = 4,4 liter. Mener du et rom med 20 m² gulv, må du regne ut veggene først. De er som regel en god del større enn gulvet." },
    { q: "Hvor mange m² dekker 1 liter maling?", a: "Montér oppgir rundt 8–10 m² på en overflate som er behandlet før. Det gir 0,1 til 0,125 liter per m² for hvert strøk. Tallet for din maling står på spannet." },
    { q: "Hvordan regner jeg ut veggarealet?", a: "Legg sammen lengde og bredde, gang med to og gang med høyden. Trekk fra dører og vinduer. Et rom på 4,3 × 3,2 m med 2,4 m takhøyde har 36 m² vegg før dør og vindu er trukket fra." },
    { q: "Holder det med ett strøk?", a: "Montér anbefaler å regne med to strøk. Maler du samme farge på en hel vegg, kan ett være nok. Prøv begge deler i kalkulatoren." },
    { q: "Hvor mye maling trenger jeg til taket?", a: "Sett høyden til null og kryss av for taket. 4,3 × 3,2 m er 13,76 m², og to strøk med 9 m² per liter krever 3,1 liter." },
    { q: "Trenger en ru vegg mer maling?", a: "Ja. En ru eller porøs vegg tar mer maling. Bruk et lavere tall enn det på spannet, eller mal én kvadratmeter som prøve og regn ut fra den." },
    { q: "Skal jeg male tak eller vegger først?", a: "Taket først, så veggene og til slutt listene. Da havner sprutet på flater du likevel skal male." },
  ],
  appNote: "I Home Stories lagrer du farge og fargekode for hvert rom i et notat. Hvert spann kan bli en gjenstand med pris og bilde, så det regnes med i prosjektets totalsum.",
  values: { length: 4.3, width: 3.2, height: 2.4, openings: 3.5, coats: 2, coverage: 9, tinSize: 3 },
  published: "2026-12-27",
};

export const nb: ToolLocale = {
  lang: "nb",
  ui: {
    numberLocale: "nb-NO",
    units: "Enheter",
    metric: "Metrisk (m, cm, L)",
    imperial: "Imperial (ft, in, US gal)",
    result: "Resultat",
    reset: "Tilbakestill til startverdiene",
    invalid: "Skriv et tall på null eller mer i hvert felt.",
    zero: "Dekkevne, flisstørrelse, antall per pakke og m² per pakke må være større enn null.",
    presets: "Hurtigvalg for {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Maling til et rom",
      legends: ["Rommet", "Malingen"],
      fields: {
        length: { label: "Rommets lengde" },
        width: { label: "Rommets bredde" },
        height: { label: "Vegghøyde" },
        openings: { label: "Dører og vinduer som trekkes fra", hint: "Samlet areal. La feltet stå på null for å være på den sikre siden." },
        includeCeiling: { label: "Mal taket også" },
        coats: { label: "Antall strøk", suffix: "strøk" },
        coverage: { label: "Dekkevne per strøk", hint: "Står på spannet eller i databladet, i m² per liter." },
        tinSize: {
          label: "Størrelse på spannet",
          presets: [{ value: 1, label: "1 L" }, { value: 3, label: "3 L" }, { value: 10, label: "10 L" }],
        },
      },
      outputs: { walls: "Veggareal", ceiling: "Takareal (hvis valgt)", litres: "Maling i alt", tins: "Spann" },
    },
    flooring: {
      label: "Gulv i pakker",
      legends: ["Gulvet", "Gulvbelegget"],
      fields: {
        length: { label: "Rommets lengde" },
        width: { label: "Rommets bredde" },
        extraArea: { label: "Ekstra areal", hint: "En gang, et karnapp eller et skap, målt for seg." },
        wastePct: { label: "Svinn", suffix: "%", hint: "Sett det opp ved fiskebein, diagonal legging og mange hjørner." },
        packCoverage: { label: "m² per pakke", hint: "Står på pakken eller på produktsiden." },
      },
      outputs: {
        area: "Gulvareal",
        areaWithWaste: "Areal med svinn",
        packs: "Pakker",
        areaBought: "Pakkene dekker",
        spare: "Til overs",
      },
    },
  },
  page: {
    home: "Hjem",
    hub: "Kalkulatorer",
    breadcrumb: "Brødsmulesti",
    toCalculator: "Til kalkulatoren",
    formula: "Formelen",
    formulaNote: "Kalkulatoren regner i nettleseren din. Ingenting sendes eller lagres.",
    assumptions: "Antakelser du kan endre",
    sources: "Kilder",
    faq: "Ofte stilte spørsmål",
    otherCalculators: "Flere kalkulatorer",
    moreInEnglish: "Flere kalkulatorer på engelsk",
    ctaHeading: "Hold oversikt over oppussingen",
    ctaBody: "Home Stories er gratis for iPhone og iPad og krever ingen konto. Pro er et valgfritt engangskjøp.",
    ctaButton: "Se Home Stories",
  },
  hub: {
    path: "/nb/kalkulatorer/",
    h1: "Kalkulatorer for oppussing",
    metaTitle: "Kalkulatorer for gulv og maling | Home Stories",
    metaDescription: "Gratis kalkulatorer for oppussing: pakker laminatgulv med svinn, og liter og spann veggmaling til et rom. Med formel, regneeksempel og kilder.",
    intro: [
      "To kalkulatorer for spørsmålene før du drar til byggevarehuset: hvor mange pakker gulv trenger du, og hvor mye maling? Begge viser formelen, et regneeksempel og kildene.",
      "Startverdiene er eksempler. Skriv inn tallene fra din egen pakke eller ditt eget spann, så gjelder resultatet for ditt produkt.",
    ],
  },
  pages: [flooringPage, paintPage],
};
