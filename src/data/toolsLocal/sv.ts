/**
 * Swedish calculator forms, and the native pages under /sv/kalkylatorer/ (#206).
 * Written for Swedish searches: du-form, metric, decimal comma. Same rules as
 * de.ts: no figure is stated as a fact unless its source is under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const flooringPage: LocalToolPage = {
  lang: "sv",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/sv/kalkylatorer/golvkalkylator/",
  keyword: "räkna ut laminatgolv",
  keywordNote:
    "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Golvkalkylator",
  h1: "Räkna ut laminatgolv: hur många paket behöver du?",
  metaTitle: "Räkna ut laminatgolv: hur mycket golv och spill?",
  metaDescription:
    "Räkna ut laminatgolv: mät rummet, lägg till spill och dividera med m² per paket. Fungerar för klickvinyl och parkett. Med räkneexempel och källor.",
  summary: "Antal paket laminat, klickvinyl eller parkett, från golvyta, spill och m² per paket.",
  imageAlt:
    "Ett rum där ljust golv läggs, med staplade paket golvbrädor och utrullat underlag",
  intro: [
    "Laminatgolv säljs i hela paket: antal paket = golvyta × (1 + spill) ÷ m² per paket, avrundat uppåt. Ett vardagsrum på 5,6 × 3,7 m med en nisch på 1,4 m² är 22,12 m². Med 5 % spill blir det 23,23 m², och vid 1,596 m² per paket köper du 15 paket.",
    "Hur många kvm ett paket räcker till står på etiketten och på produktsidan. Det skiljer mellan golv, så använd siffran för det golv du tänker köpa.",
  ],
  formula: [
    "Golvyta = längd × bredd + extra yta",
    "Yta med spill = golvyta × (1 + spill % ÷ 100)",
    "Paket = yta med spill ÷ m² per paket, avrundat uppåt",
  ],
  assumptions: [
    {
      title: "M² per paket är tillverkarens uppgift",
      body: "Det är ytan som brädorna i ett paket täcker när de är lagda. Startvärdet 1,596 m² är ett exempel: 7 brädor på 1200 × 190 mm. Skriv in värdet för ditt eget golv.",
    },
    {
      title: "Spillet beror på rummet",
      body: "Kalkylatorn börjar med 5 %, som Pergo anger för ett vanligt rum. Har rummet många hörn, pelare eller sneda väggar, eller lägger du golvet diagonalt, så höj värdet.",
    },
    {
      title: "Underlag, golvlister och övergångsprofiler räknas separat",
      body: "Underlag säljs också per kvadratmeter: räkna med m² per rulle. Golvlister och profiler köper du efter längd.",
    },
    {
      title: "Rörelsefogen räknas inte bort",
      body: "Ett flytande golv behöver en springa mot väggen, som golvlisten täcker. Den är så smal att den sällan ändrar antalet paket, så kalkylatorn räknar med hela ytan.",
    },
  ],
  sources: [
    {
      label:
        "Pergo: räkna med 5 % extra golv i ett vanligt rum, och 10 % i ett litet rum med många svåra ytor",
      url: "https://www.pergogolv.se/sv-se/vanliga-fragor/laminatgolv/lagga/hur-mycket-golv-behover-jag-till-mitt-rum",
    },
  ],
  explainer: [
    {
      heading: "Så mäter du rummet",
      body: [
        "Mät längd och bredd på golvet, från vägg till vägg vid den bredaste punkten. Äldre hus har sällan helt raka väggar, så räkna med det största måttet.",
        "Är rummet inte rektangulärt delar du upp det i rektanglar. Ett L-format rum blir två. Skriv in den största som längd och bredd och lägg ihop resten som extra yta. Det gäller också dörröppningar och hallen, om golvet fortsätter dit.",
        "Golvet fortsätter oftast under elementen, så räkna med den ytan. Ytan under köksskåp och garderober räknar du bara med om du ska lägga golv där.",
      ],
    },
    {
      heading: "Räkneexempel: ett vardagsrum med nisch",
      body: [
        "Vardagsrummet är 5,6 m långt och 3,7 m brett, alltså 20,72 m². Till det kommer en nisch mot hallen på 1,4 m². Golvytan är 22,12 m².",
        "Med 5 % spill blir det 22,12 × 1,05 = 23,23 m². Med 1,596 m² per paket blir det 23,23 ÷ 1,596 = 14,55, så du köper 15 paket. De räcker till 23,94 m², drygt 1,8 m² mer än golvet. Det är marginalen för kapade bitar.",
        "Räknar du med 10 % spill, som Pergo anger för ett litet rum med många svåra ytor, behöver du 24,33 m² och alltså 16 paket.",
      ],
    },
    {
      heading: "Hur mycket spill bör du räkna med?",
      body: [
        "Spill är det du sågar av och inte kan använda någon annanstans. När du lägger rakt börjar nästa rad ofta med den bit som blev över, så det mesta går åt. Pergo anger 5 % för ett vanligt rum och 10 % för ett litet rum med många svåra ytor.",
        "Diagonal läggning och fiskbensmönster kräver mer, eftersom nästan varje bräda sågas snett mot väggen. Följ tillverkarens läggningsanvisning, eller fråga golvläggaren vilket spill de räknar med.",
      ],
    },
    {
      heading: "Innan du beställer",
      body: [
        "Kontrollera m² per paket för just det golv du väljer, för det kan skilja även inom samma märke. Köp alla paket på en gång, så att de kommer från samma parti. I läggningsanvisningen står hur länge paketen ska ligga i rummet innan du börjar.",
        "Fråga om butiken tar tillbaka oöppnade paket. Glöm inte underlag, golvlister och övergångsprofiler i budgeten.",
      ],
    },
  ],
  faq: [
    {
      q: "Hur mycket spill räknar man med vid laminatgolv?",
      a: "Pergo anger 5 % för ett vanligt rum och 10 % för ett litet rum med många svåra ytor. Lägger du diagonalt eller i fiskben går det åt mer.",
    },
    {
      q: "Hur många paket laminat behöver jag för 20 m²?",
      a: "Med 5 % spill behöver du 21 m² för ett rum på 20 m². Med 1,596 m² per paket blir det 13,16, alltså 14 paket. Skriv in m² per paket för ditt golv, så får du rätt antal.",
    },
    {
      q: "Hur räknar jag ut kvadratmeter laminat?",
      a: "Längd gånger bredd på rummet, mätt från vägg till vägg. Är rummet inte rektangulärt räknar du varje del för sig och lägger ihop dem. Lägg till spillet sist.",
    },
    {
      q: "Ska jag räkna bort rörelsefogen vid väggen?",
      a: "Nej. Springan är smal och påverkar sällan antalet paket. Räkna med hela måttet från vägg till vägg.",
    },
    {
      q: "Hur räknar jag ut kvm per paket?",
      a: "Det står på paketet. Annars tar du en brädas längd gånger bredd i meter, gånger antalet brädor: 1,2 × 0,19 × 7 = 1,596 m².",
    },
    {
      q: "Fungerar kalkylatorn också för klickvinyl och parkett?",
      a: "Ja, för allt som säljs i paket med en m²-angivelse. Byt bara m² per paket och spill. Den passar inte för heltäckningsmatta och vinyl på rulle, där rullens bredd och skarvarna avgör.",
    },
    {
      q: "Ska jag spara ett paket över?",
      a: "Gärna. Om en bräda skadas senare är det inte säkert att golvet finns kvar i butiken.",
    },
  ],
  appNote:
    "I Home Stories sparar du golvet du väljer som ett objekt med pris och foto i projektet. Priset räknas in i projektets summa, och du kan jämföra bilder före och efter.",
  values: { length: 5.6, width: 3.7, extraArea: 1.4, wastePct: 5, packCoverage: 1.596 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "sv",
  tool: "paint-calculator",
  calc: "paint",
  path: "/sv/kalkylatorer/fargkalkylator/",
  keyword: "färgkalkylator",
  keywordNote:
    "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Färgkalkylator",
  h1: "Färgkalkylator: hur mycket färg går det åt?",
  metaTitle: "Färgkalkylator: hur mycket färg går det åt?",
  metaDescription:
    "Räkna ut hur mycket färg som går åt, från rummets mått, dörrar och fönster, antal strykningar och färgens åtgång. Med formel och räkneexempel.",
  summary: "Väggar och tak, strykningar och åtgång omräknat till liter och burkar.",
  imageAlt:
    "Ett tomt vardagsrum målas, med färgburkar, ett rolltråg och skyddspapp på golvet och en vägg som redan är ljusgrön",
  intro: [
    "Antal liter färg = yta × strykningar ÷ åtgång i m² per liter. Ett sovrum på 4,1 × 3,3 m med 2,4 m takhöjd har 32,12 m² vägg när dörr och fönster är borträknade. Två strykningar med 8 m² per liter kräver 8 liter, alltså tre burkar på 3 liter.",
    "Åtgången är den siffra som varierar mest. Den står på burken eller i produktbladet. En grov eller sugande vägg tar mer färg än en slät vägg som redan är målad.",
  ],
  formula: [
    "Väggyta = 2 × (längd + bredd) × höjd − dörrar och fönster",
    "Målyta = väggyta + tak (längd × bredd, om ikryssat)",
    "Liter = målyta × strykningar ÷ täckförmåga per strykning",
    "Burkar = liter ÷ burkstorlek, avrundat uppåt",
  ],
  assumptions: [
    {
      title: "Åtgången gäller per strykning",
      body: "Beckers anger 8–10 m² per liter för Interio Väggfärg 7. Kalkylatorn börjar med 8, det försiktiga värdet, så att färgen räcker. Byt till siffran på din burk.",
    },
    {
      title: "Rummet är en rektangel",
      body: "För ett L-format rum räknar du varje del som egen rektangel och lägger ihop litrarna. Snedtak och trapphus mäter du för sig.",
    },
    {
      title: "Grundfärg ingår inte",
      body: "Ny puts och nya gipsskivor behöver ofta grundfärg först, och den har sin egen åtgång. Räkna den separat, med en strykning.",
    },
    {
      title: "Ingen marginal inräknad",
      body: "När du avrundar till hela burkar blir det oftast lite över. Spara det och skriv kulör och rum på locket.",
    },
  ],
  sources: [
    {
      label:
        "Beckers, Interio Väggfärg 7: åtgång 8–10 m²/l",
      url: "https://beckers.se/produkter/interio-vaggfarg-7-0",
    },
  ],
  explainer: [
    {
      heading: "Så mäter du väggytan",
      body: [
        "Mät längd och bredd på rummet på golvet och höjden från golv till tak. Du behöver inte mäta på millimetern.",
        "Mät sedan varje dörr och fönster: bredd × höjd. Lägg ihop ytorna och skriv summan i fältet för dörrar och fönster. Är du osäker, låt fältet stå på noll. Då blir det hellre lite över än för lite.",
        "Har rummet en nisch eller snedtak delar du upp väggarna i rektanglar och räknar varje del för sig: bredd × höjd.",
      ],
    },
    {
      heading: "Räkneexempel: ett sovrum på 13,5 m²",
      body: [
        "Ett sovrum på 4,1 × 3,3 m med 2,4 m takhöjd har 2 × (4,1 + 3,3) × 2,4 = 35,52 m² vägg. Dörr och fönster är tillsammans 3,4 m², så det blir 32,12 m² att måla.",
        "Två strykningar med 8 m² per liter: 32,12 × 2 ÷ 8 = 8,03 liter. Det blir tre burkar på 3 liter. Räcker färgen till 10 m² per liter går det åt 6,42 liter, och det är fortfarande tre burkar.",
        "Målar du taket också tillkommer 4,1 × 3,3 = 13,53 m². Då är ytan 45,65 m² och du behöver 11,41 liter, alltså fyra burkar. Använder du särskild takfärg räknar du tak och väggar var för sig.",
      ],
    },
    {
      heading: "Så läser du åtgången på burken",
      body: [
        "Åtgången står oftast i m² per liter: ju högre siffra, desto längre räcker färgen. Står den i ml per m² räknar du 1 000 ÷ värdet. 125 ml per m² är alltså 8 m² per liter.",
        "Är väggen grov, porös eller mörk räknar du med ett lägre värde eller en tredje strykning. Prova båda i kalkylatorn och jämför.",
      ],
    },
    {
      heading: "Innan du köper",
      body: [
        "Läs åtgången på just den färg du ska köpa, inte på en annan från samma märke. Jämför literpriset på stora och små burkar innan du bestämmer dig.",
        "Låter du bryta en kulör, köp alla burkar på en gång. Skriv kulör, färgkod och rum på locket, så hittar du rätt när du ska bättra på.",
      ],
    },
  ],
  faq: [
    {
      q: "Hur mycket färg behöver jag för 20 kvadratmeter?",
      a: "För 20 m² vägg och två strykningar med 8 m² per liter går det åt 20 × 2 ÷ 8 = 5 liter. Menar du ett rum med 20 m² golv måste du räkna ut väggytan först. Den är oftast betydligt större.",
    },
    {
      q: "Hur många liter väggfärg går det åt per m²?",
      a: "Det står på burken. Beckers anger för Interio Väggfärg 7 8–10 m² per liter, alltså 0,1 till 0,125 liter per m² och strykning. Med två strykningar går det åt dubbelt så mycket.",
    },
    {
      q: "Hur räknar jag ut väggytan i ett rum?",
      a: "Längd plus bredd, gånger två, gånger vägghöjd. Därefter drar du av dörrar och fönster. Ett rum på 4,1 × 3,3 m med 2,4 m höjd har 35,52 m² vägg innan dörr och fönster dras av.",
    },
    {
      q: "Kan jag räkna ut färgen från golvytan?",
      a: "Bara ungefär. I räkneexemplet har ett rum med 13,53 m² golv 32,12 m² vägg att måla. Skriv hellre in längd, bredd och höjd, så räknar kalkylatorn ut väggytan.",
    },
    {
      q: "Räcker en strykning?",
      a: "Ofta, om du målar i samma kulör på en hel vägg. Byter du kulör eller målar på nytt underlag räknar du med två.",
    },
    {
      q: "Hur mycket färg behöver jag för taket?",
      a: "Längd gånger bredd på rummet ger takytan. Sätt takhöjden till noll och kryssa i taket: 4,1 × 3,3 m är 13,53 m², och två strykningar med 8 m² per liter tar 3,4 liter.",
    },
    {
      q: "Går det åt mer färg på en grov vägg?",
      a: "Ja. En grov eller porös yta tar mer än en slät. Räkna med ett lägre värde än det på burken, eller måla en kvadratmeter på prov och räkna därifrån.",
    },
  ],
  appNote:
    "I Home Stories sparar du kulör och färgkod för varje rum i en anteckning. Varje burk kan bli ett objekt med pris och foto, så att den räknas in i projektets summa.",
  values: { length: 4.1, width: 3.3, height: 2.4, openings: 3.4, coats: 2, coverage: 8, tinSize: 3 },
  published: "2026-12-27",
};

export const sv: ToolLocale = {
  lang: "sv",
  ui: {
    numberLocale: "sv-SE",
    units: "Enheter",
    metric: "Metriska (m, cm, L)",
    imperial: "Imperial (ft, in, US gal)",
    result: "Resultat",
    reset: "Återställ startvärdena",
    invalid: "Skriv ett tal som är noll eller större i varje fält.",
    zero: "Täckförmåga, plattstorlek, antal per paket och m² per paket måste vara större än noll.",
    presets: "Snabbval för {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Färg till ett rum",
      legends: ["Rummet", "Färgen"],
      fields: {
        length: { label: "Rummets längd" },
        width: { label: "Rummets bredd" },
        height: { label: "Vägghöjd" },
        openings: { label: "Dörrar och fönster att dra av", hint: "Den sammanlagda ytan. Låt fältet stå på noll för att vara på den säkra sidan." },
        includeCeiling: { label: "Måla taket också" },
        coats: { label: "Antal strykningar", suffix: "strykningar" },
        coverage: { label: "Åtgång per strykning", hint: "Står på burken eller i databladet, i m² per liter." },
        tinSize: {
          label: "Burkens storlek",
          presets: [
            { value: 1, label: "1 L" },
            { value: 3, label: "3 L" },
            { value: 10, label: "10 L" },
          ],
        },
      },
      outputs: { walls: "Väggyta att måla", ceiling: "Takyta (om du kryssat i)", litres: "Färg totalt", tins: "Burkar" },
    },
    flooring: {
      label: "Golv i paket",
      legends: ["Golvet", "Golvmaterialet"],
      fields: {
        length: { label: "Rummets längd" },
        width: { label: "Rummets bredd" },
        extraArea: { label: "Extra yta", hint: "En hall, ett burspråk eller en garderob, mätt för sig." },
        wastePct: { label: "Spill", suffix: "%", hint: "Räkna högre för fiskben, diagonal läggning och många hörn." },
        packCoverage: { label: "m² per paket", hint: "Står på paketet eller på produktsidan." },
      },
      outputs: {
        area: "Golvyta",
        areaWithWaste: "Yta med spill",
        packs: "Paket",
        areaBought: "Paketen täcker",
        spare: "Över",
      },
    },
  },
  page: {
    home: "Hem",
    hub: "Kalkylatorer",
    breadcrumb: "Brödsmulor",
    toCalculator: "Till kalkylatorn",
    formula: "Formeln",
    formulaNote: "Kalkylatorn räknar i din webbläsare. Inget skickas eller sparas.",
    assumptions: "Antaganden du kan ändra",
    sources: "Källor",
    faq: "Vanliga frågor",
    otherCalculators: "Fler kalkylatorer",
    moreInEnglish: "Fler kalkylatorer på engelska",
    ctaHeading: "Håll koll på renoveringen",
    ctaBody: "Home Stories är gratis för iPhone och iPad och kräver inget konto. Pro är ett valfritt engångsköp.",
    ctaButton: "Se Home Stories",
  },
  hub: {
    path: "/sv/kalkylatorer/",
    h1: "Kalkylatorer för renovering",
    metaTitle: "Kalkylatorer för golv och färg | Home Stories",
    metaDescription:
      "Kostnadsfria kalkylatorer för renovering: paket laminat med spill, och liter och burkar väggfärg för ett rum. Med formel och källor.",
    intro: [
      "Två kalkylatorer för frågorna innan du åker till byggvaruhuset: hur många paket laminat behövs, och hur mycket väggfärg går det åt? Båda visar formeln, ett räkneexempel och källorna.",
      "Startvärdena är exempel. Skriv in siffrorna från ditt paket eller din burk, så gäller resultatet din produkt.",
    ],
  },
  pages: [flooringPage, paintPage],
};
