/**
 * Dutch calculator forms and the native Dutch calculator pages under
 * /nl/rekenhulp/ (#194). Written for Dutch searches ("laminaat berekenen",
 * "verf berekenen"), not translated from the English pages. Every figure in
 * the copy comes from a source listed on the same page; the starting values in
 * the form sit inside those sourced ranges and can be changed.
 *
 * Worked examples match what the calculator computes with the page `values`:
 *   flooring: 5,5 × 4 + 1,2 = 23,2 m²; × 1,08 = 25,06 m²; ÷ 2,13 = 11,76 → 12 pakken (25,56 m², 2,36 m² over)
 *   paint:    2 × (4 + 3,5) × 2,6 = 39 m² − 3,5 = 35,5 m²; × 2 ÷ 8 = 8,88 l → 4 blikken van 2,5 l
 */
import type { ToolLocale } from "./types";

const contingencyPresets = [
  { value: 15, label: "15 %: nieuwer huis, alleen afwerking" },
  { value: 20, label: "20 %: ouder huis, of muren en vloeren open" },
  { value: 25, label: "25 %: van voor 1940, of onzekere constructie" },
];

export const nl: ToolLocale = {
  lang: "nl",
  ui: {
    numberLocale: "nl-NL",
    units: "Eenheden",
    metric: "Metrisch (m, cm, l)",
    imperial: "Imperiaal (ft, in, US gal)",
    result: "Uitkomst",
    reset: "Terug naar de startwaarden",
    invalid: "Vul in elk veld een getal in van nul of meer.",
    zero: "Rendement, tegelmaat, aantal per doos en inhoud per pak moeten groter zijn dan nul.",
    presets: "Snelkeuze voor {label}",
    rangeSep: " – ",
  },
  forms: {
    budget: {
      label: "Budget met buffer",
      legends: ["Wat je al weet dat het kost", "Buffer voor onvoorziene kosten"],
      fields: {
        materials: { label: "Materialen en inrichting", hint: "Keuken, tegels, sanitair, vloer, verf." },
        labour: { label: "Arbeidsloon", hint: "De offertes van de vakmensen." },
        fees: { label: "Vergunningen, advies en leges", hint: "Architect, constructeur, omgevingsvergunning." },
        other: { label: "Al het andere", hint: "Container, afvoer, opslag, tijdelijke keuken." },
        contingencyPct: { label: "Buffer", hint: "Als percentage van het hele subtotaal hierboven.", presets: contingencyPresets },
      },
      outputs: { subtotal: "Subtotaal zonder buffer", contingency: "Buffer", total: "Totaalbudget" },
    },
    paint: {
      label: "Verf voor een kamer",
      legends: ["De kamer", "De verf"],
      fields: {
        length: { label: "Lengte van de kamer" },
        width: { label: "Breedte van de kamer" },
        height: { label: "Hoogte van de muren" },
        openings: { label: "Deuren en ramen eraf", hint: "Hun oppervlakte bij elkaar. Laat het op nul staan als je ruim wilt rekenen." },
        includeCeiling: { label: "Ook het plafond verven" },
        coats: { label: "Aantal lagen", suffix: "lagen" },
        coverage: { label: "Rendement per laag", hint: "Staat op het blik of in het technisch blad, in m² per liter." },
        tinSize: { label: "Inhoud van het blik" },
      },
      outputs: { walls: "Muuroppervlak", ceiling: "Plafond (als aangevinkt)", litres: "Verf nodig", tins: "Blikken" },
    },
    tile: {
      label: "Tegels voor vloer of wand",
      legends: ["Het oppervlak", "De tegels"],
      fields: {
        length: { label: "Lengte" },
        width: { label: "Breedte (of hoogte bij een wand)" },
        extraArea: { label: "Extra oppervlak", hint: "Een nis of het tweede deel van een L-vorm." },
        tileLength: { label: "Lengte van de tegel" },
        tileWidth: { label: "Breedte van de tegel" },
        wastePct: { label: "Snijverlies", suffix: "%", hint: "Hoger bij diagonaal leggen en grote tegels." },
        tilesPerBox: { label: "Tegels per doos", suffix: "st." },
      },
      outputs: { area: "Oppervlakte", areaWithWaste: "Met snijverlies", tiles: "Tegels", boxes: "Dozen", tilesBought: "Tegels in de dozen" },
    },
    flooring: {
      label: "Vloer in pakken",
      legends: ["De vloer", "Het laminaat of pvc"],
      fields: {
        length: { label: "Lengte van de kamer" },
        width: { label: "Breedte van de kamer" },
        extraArea: { label: "Extra oppervlak", hint: "Een gang, erker of nis, apart opgemeten." },
        wastePct: { label: "Snijverlies", suffix: "%", hint: "Hoger bij visgraat, diagonaal leggen en veel hoeken." },
        packCoverage: { label: "m² per pak", hint: "Staat op het pak of op de productpagina." },
      },
      outputs: {
        area: "Vloeroppervlak",
        areaWithWaste: "Met snijverlies",
        packs: "Pakken",
        areaBought: "De pakken dekken",
        spare: "Over na het leggen",
      },
    },
    cost: {
      label: "Kostenraming",
      legends: ["De ruimte", "Prijs per m²", "Buffer voor onvoorziene kosten"],
      fields: {
        area: { label: "Vloeroppervlak", hint: "De vloer van de ruimte die je verbouwt." },
        priceLow: { label: "Lage prijs", hint: "De goedkope kant van de bandbreedte." },
        priceHigh: { label: "Hoge prijs", hint: "De dure kant." },
        contingencyPct: { label: "Buffer", hint: "Komt bovenop beide kanten van de bandbreedte.", presets: contingencyPresets },
      },
      outputs: { baseLow: "Kosten zonder buffer", contingencyLow: "Buffer", totalLow: "Totale raming" },
    },
  },
  page: {
    home: "Home",
    hub: "Rekenhulp",
    breadcrumb: "Kruimelpad",
    toCalculator: "Naar de rekenhulp",
    formula: "De formule",
    formulaNote: "De berekening gebeurt in je browser. Er wordt niets verstuurd of opgeslagen.",
    assumptions: "Aannames die je kunt aanpassen",
    sources: "Bronnen",
    faq: "Veelgestelde vragen",
    otherCalculators: "Andere rekenhulpen",
    moreInEnglish: "Meer rekenhulpen in het Engels",
    ctaHeading: "Houd je klus bij in Home Stories",
    ctaBody: "Home Stories is gratis op iPhone en iPad, zonder account. Pro is een optionele eenmalige aankoop.",
    ctaButton: "Bekijk Home Stories in de App Store",
  },
  hub: {
    path: "/nl/rekenhulp/",
    h1: "Rekenhulp voor je klus: vloer en verf",
    metaTitle: "Rekenhulp: laminaat en verf berekenen",
    metaDescription:
      "Bereken hoeveel pakken laminaat of pvc en hoeveel liter muurverf je nodig hebt. Gratis, in je browser, met de formule en de bronnen erbij.",
    intro: [
      "Voor je naar de bouwmarkt gaat, wil je weten hoeveel je moet kopen. Deze rekenhulpen rekenen het voor je uit: het aantal pakken laminaat of pvc voor een vloer, en het aantal liters en blikken muurverf voor een kamer.",
      "Je vult je eigen maten in, en de getallen van het pak of het blik dat je wilt kopen. Bij elke rekenhulp staan de formule, een rekenvoorbeeld en de bronnen van de getallen.",
    ],
  },
  pages: [
    {
      lang: "nl",
      tool: "flooring-calculator",
      calc: "flooring",
      path: "/nl/rekenhulp/vloer-berekenen/",
      keyword: "laminaat berekenen",
      keywordNote:
        "Checked 2026-12-13: 'laminaat berekenen' is the phrase the big Dutch retailers write for (Praxis 'Hoeveel laminaat heb je nodig? Bereken het eenvoudig!', Kwantum 'hoe-laminaat-berekenen', CanDo 'Laminaat berekenen met de CanDo laminaatcalculator') and many calculator sites use it as their title (berekenen-tool.nl, snellerekenen.nl 'Laminaat berekenen 2026', berekenen.online, onlinerekenmachine.com). Variants that show up: 'hoeveel laminaat heb ik nodig' (Floorlife, Ambiant, laminaat.nl), 'pvc vloer berekenen' (Van Donzel) and 'vloer berekenen' (Expertvloeren, Velorafloors); the copy uses those too, and the URL keeps the broader 'vloer berekenen'.",
      label: "Laminaat berekenen",
      h1: "Laminaat berekenen: hoeveel pakken heb je nodig?",
      metaTitle: "Laminaat berekenen: hoeveel pakken heb je nodig?",
      metaDescription:
        "Bereken hoeveel pakken laminaat of pvc je nodig hebt: vul de maten van je kamer, het snijverlies en de m² per pak in. Met rekenvoorbeeld en bronnen.",
      summary: "Het aantal pakken laminaat of pvc uit je vloeroppervlak, het snijverlies en de m² per pak.",
      imageAlt:
        "Een kamer waar een lichte houten vloer wordt gelegd, met gestapelde pakken planken op de vloer en een uitgerolde ondervloer",
      intro: [
        "Laminaat berekenen doe je in drie stappen: meet de vloer op in m², tel er snijverlies bij op en deel door het aantal m² per pak. Rond altijd naar boven af, want je koopt hele pakken. Een woonkamer van 5,5 bij 4 meter met een nis van 1,2 m² is 23,2 m². Met 8 % snijverlies wordt dat 25,06 m², en met pakken van 2,13 m² heb je 12 pakken nodig.",
        "Hoeveel m² er in een pak zit, verschilt per vloer: bij Praxis vind je bijvoorbeeld pakken van 2,13, 2,397 en 2,743 m². Reken dus met het getal op het pak dat je wilt kopen. Voor klik-pvc werkt het precies hetzelfde.",
      ],
      formula: [
        "vloeroppervlak = lengte × breedte + extra oppervlak",
        "met snijverlies = vloeroppervlak × (1 + snijverlies % ÷ 100)",
        "pakken = oppervlak met snijverlies ÷ m² per pak, naar boven afgerond",
      ],
      assumptions: [
        {
          title: "Snijverlies is een schatting",
          body: "De rekenhulp begint met 8 %. Kwantum rekent 5 % bij recht leggen in een rechthoekige kamer, Praxis standaard 10 %. Heeft je kamer veel hoeken, nissen of deuren, of leg je visgraat, zet het percentage dan hoger.",
        },
        {
          title: "De m² per pak komt van de fabrikant",
          body: "De startwaarde van 2,13 m² is het voorbeeld dat Praxis en Kwantum gebruiken. Pakken verschillen per collectie, dus vul het getal in van jouw vloer.",
        },
        {
          title: "De kamer bestaat uit rechthoeken",
          body: "Een L-vormige kamer of een kamer met een erker deel je op in rechthoeken. Vul de grootste in als lengte en breedte en tel de rest op bij het extra oppervlak.",
        },
        {
          title: "Ondervloer, plinten en profielen zijn apart",
          body: "Een ondervloer koop je ook per m²: reken die apart uit met de m² per rol. Plinten en dorpels koop je per strekkende meter.",
        },
      ],
      sources: [
        {
          label: "Praxis, Hoeveel laminaat heb je nodig?: reken standaard 10 % extra, 17 % bij visgraat, 5 % extra bij meer dan 4 binnenhoeken; voorbeeld met 2,13 m² per pak; ondervloer 5 tot 10 % extra; ongeopende pakken binnen 30 dagen terug (gelezen 13-12-2026)",
          url: "https://www.praxis.nl/klusadvies/klustip/hoeveel-laminaat-heb-je-nodig",
        },
        {
          label: "Kwantum, Hoe laminaat berekenen: gemiddeld 5 % snijverlies bij recht leggen in een rechthoekige ruimte, ongeveer 10 % bij veel hoeken of nissen, 8 % bij visgraat; voorbeeld met 2,13 m² per pak (gelezen 13-12-2026)",
          url: "https://www.kwantum.nl/alles-over-vloeren/laminaat/tips-en-informatie/hoe-laminaat-berekenen",
        },
        {
          label: "Expertvloeren, Vloer berekenen: rechte planken 5 tot 10 % snijverlies, visgraat 10 tot 15 %; klik-pvc met 2,13 m² per pak, pvc visgraat met 1,87 m² per pak (gelezen 13-12-2026)",
          url: "https://expertvloeren.nl/nl/vloer-berekenen",
        },
        {
          label: "Praxis, Baseline laminaat grijs eiken 6 mm: 2,743 m² per pak (11 planken van 129,2 × 19,3 cm), € 6,39 per m², € 17,53 per pak (gelezen 13-12-2026)",
          url: "https://www.praxis.nl/tegels-vloeren/laminaat/laminaat-planken/baseline-laminaat-grijs-eiken-6mm-2-743m2/10063743",
        },
        {
          label: "Praxis, laminaat lichtgrijs eiken 7 mm: 2,397 m² per pak (9 planken van 138 × 19,3 cm) (gelezen 13-12-2026)",
          url: "https://www.praxis.nl/tegels-vloeren/laminaat/laminaat-planken/laminaat-plank-lichtgrijs-eiken-2-zijdige-v-groef-7mm-2-397m2/10018445",
        },
        {
          label: "Praxis, laminaat: gemiddeld liggen de kosten tussen € 6 en € 25 per m² (gelezen 13-12-2026)",
          url: "https://www.praxis.nl/tegels-vloeren/laminaat/fl06/",
        },
      ],
      explainer: [
        {
          heading: "Zo meet je de vloer op",
          body: [
            "Meet de kamer van muur tot muur, op de langste en breedste plek. Muren zijn zelden helemaal recht, en met de grootste maat zit je aan de veilige kant. Je hoeft niet tot onder de plint te meten: de kier langs de muur is te klein om het aantal pakken te veranderen.",
            "Is de kamer geen rechthoek, deel hem dan op. Een L-vormige kamer zijn twee rechthoeken, een kamer met een erker is een rechthoek plus de erker. Loopt de nieuwe vloer door in een gang, een nis of onder de verwarming, meet dat stuk dan apart en vul het in als extra oppervlak.",
          ],
        },
        {
          heading: "Rekenvoorbeeld: een woonkamer van 23,2 m²",
          body: [
            "De kamer is 5,5 bij 4 meter, dat is 22 m². Bij de deur zit een nis van 1,2 m² waar de vloer doorloopt, dus het vloeroppervlak is 23,2 m².",
            "Met 8 % snijverlies wordt dat 23,2 × 1,08 = 25,06 m². Met pakken van 2,13 m² is dat 25,06 ÷ 2,13 = 11,76, dus koop je 12 pakken. Die dekken 25,56 m², zodat er na het leggen 2,36 m² over is: de zaagresten en ruim een pak als reserve.",
            "Kies je de Baseline grijs eiken van Praxis, met 2,743 m² per pak, dan is het 25,06 ÷ 2,743 = 9,13, dus 10 pakken. Tegen € 17,53 per pak kost dat € 175,30. Hetzelfde oppervlak, maar een ander aantal pakken: daarom vul je altijd de m² van je eigen vloer in.",
          ],
        },
        {
          heading: "Hoeveel snijverlies reken je?",
          body: [
            "Snijverlies is het stuk plank dat je afzaagt en nergens anders meer kwijt kunt. Leg je recht in een rechthoekige kamer, dan begint het restje van de ene rij vaak de volgende rij, en verlies je weinig. Kwantum rekent dan 5 %, Praxis houdt standaard 10 % aan, en Expertvloeren noemt 5 tot 10 % voor rechte planken.",
            "Bij visgraat zaag je veel meer. Praxis rekent dan 17 % (10 % standaard plus 7 % voor het patroon), Expertvloeren 10 tot 15 % en Kwantum 8 %. Heeft de kamer veel hoeken, deuren, leidingen of schuine wanden, tel er dan nog wat bij op. Praxis zegt 5 % extra bij meer dan vier binnenhoeken.",
          ],
        },
        {
          heading: "Voor je koopt",
          body: [
            "Controleer de m² per pak van precies de collectie die je wilt, want die verschilt per serie: bij Praxis zit er in een pak lichtgrijs eiken van 7 mm 2,397 m², in een pak Baseline van 6 mm 2,743 m². Koop alle pakken in één keer, zodat ze uit dezelfde productie komen.",
            "Vergeet de ondervloer niet. Praxis raadt aan om 5 tot 10 % extra ondervloer te rekenen voor snijverlies, en 5 % is meestal genoeg bij een rechte ruimte met weinig hoeken. Plinten en overgangsprofielen koop je per meter.",
          ],
        },
      ],
      faq: [
        {
          q: "Hoeveel pakken laminaat heb ik nodig voor 20 m²?",
          a: "Dat hangt af van de m² per pak en het snijverlies. Praxis rekent het voor met 10 % snijverlies en pakken van 2,13 m²: 20 m² wordt 22 m², en 22 ÷ 2,13 = 10,33, dus 11 pakken. Vul in de rekenhulp de m² van jouw pak in.",
        },
        {
          q: "Hoeveel procent snijverlies moet ik rekenen?",
          a: "Voor rechte planken in een rechthoekige kamer noemen de bronnen 5 tot 10 %: Kwantum rekent 5 %, Praxis 10 %. Heeft de kamer veel hoeken of nissen, kies dan de bovenkant of nog wat meer.",
        },
        {
          q: "Hoeveel extra laminaat heb ik nodig voor visgraat?",
          a: "Meer dan bij rechte planken, omdat je elke plank langs de muur zaagt. Praxis rekent 17 %, Expertvloeren 10 tot 15 % en Kwantum 8 %. Volg het advies van de fabrikant of de vloerlegger als je dat hebt.",
        },
        {
          q: "Hoeveel m² zit er in een pak laminaat?",
          a: "Dat verschilt per collectie en staat op het pak. Bij Praxis zitten er bijvoorbeeld 2,13 m², 2,397 m² of 2,743 m² in een pak, afhankelijk van de lengte, breedte en dikte van de planken.",
        },
        {
          q: "Kan ik hiermee ook een pvc-vloer berekenen?",
          a: "Ja, zolang de pvc per pak wordt verkocht met een opgegeven aantal m². Expertvloeren rekent met dezelfde methode, bijvoorbeeld klik-pvc met 2,13 m² per pak en pvc visgraat met 1,87 m² per pak. Voor pvc of vinyl van de rol werkt deze rekenhulp niet: daar bepalen de rolbreedte en de naden hoeveel je koopt.",
        },
        {
          q: "Hoeveel ondervloer heb ik nodig?",
          a: "Het vloeroppervlak plus snijverlies. Praxis raadt 5 tot 10 % extra aan, en 5 % is meestal genoeg in een rechte ruimte met weinig hoeken. Reken het uit met de m² per rol en zet het snijverlies op 5 of 10 %.",
        },
        {
          q: "Wat kost laminaat per m²?",
          a: "Volgens Praxis liggen de kosten gemiddeld tussen € 6 en € 25 per m². De Baseline grijs eiken kostte bij Praxis € 6,39 per m² toen we keken, op 13 december 2026. Prijzen veranderen, dus kijk naar de actuele prijs per pak.",
        },
        {
          q: "Kan ik pakken die overblijven terugbrengen?",
          a: "Bij Praxis kun je ongeopende pakken binnen 30 dagen terugbrengen. Andere winkels hebben hun eigen regels. Bewaar wel minstens één pak: dan heb je planken uit dezelfde productie als er later een kapot gaat.",
        },
      ],
      appNote:
        "Home Stories bewaart de vloer die je kiest als item met de prijs en een foto, en met de voor-en-na-vergelijking van foto's zie je de kamer terug als de laatste plank ligt.",
      values: { length: 5.5, width: 4, extraArea: 1.2, wastePct: 8, packCoverage: 2.13 },
      published: "2026-12-13",
    },
    {
      lang: "nl",
      tool: "paint-calculator",
      calc: "paint",
      path: "/nl/rekenhulp/verf-berekenen/",
      keyword: "verf berekenen",
      keywordNote:
        "Checked 2026-12-13: Praxis ranks with 'Hoeveel liter verf per m2 heb je nodig?' at /klusadvies/klustip/hoeveelheid-verf-berekenen, Wijzonol with 'Hoeveel verf heb ik nodig?' at /aantal-liter-verf-berekenen, and calculator sites title their pages 'Verf berekenen' (deonlinerekenmachine.nl 'Verf Berekenen 2026 — Gratis Verfcalculator', aannemersysteem.com 'Verf berekenen: liters verf en aantal blikken', huurstunt.nl, meterpaint.com). Variants: 'hoeveel verf heb ik nodig' (Wijzonol, thehomestyleclub, demuurverffabriek), 'muurverf berekenen' (rivocalc), 'verf calculator' / 'verfcalculator' (tipsvoorschilderen, m2berekenen) and 'hoeveel liter verf per m2'; Flexa's own tool is called 'rekenhulp' (via wonen.nl). The copy uses these variants too.",
      label: "Verf berekenen",
      h1: "Verf berekenen: hoeveel liter muurverf heb je nodig?",
      metaTitle: "Verf berekenen: hoeveel liter muurverf heb je nodig?",
      metaDescription:
        "Bereken hoeveel liter verf en hoeveel blikken je nodig hebt voor je muren en plafond, uit de maten van de kamer, het aantal lagen en het rendement op het blik.",
      summary: "Muren en plafond, het aantal lagen en het rendement omgerekend naar liters en blikken muurverf.",
      imageAlt:
        "Een lege woonkamer die geverfd wordt, met verfblikken, een verfbak met roller en een afdekkleed op de vloer, en één muur al lichtgroen",
      intro: [
        "Verf berekenen gaat zo: het oppervlak dat je verft × het aantal lagen ÷ het rendement in m² per liter. Een slaapkamer van 4 bij 3,5 meter met muren van 2,6 meter heeft 39 m² muur. Haal je 3,5 m² af voor een deur en een raam, dan verf je 35,5 m². In twee lagen bij 8 m² per liter is dat 8,88 liter, dus vier blikken van 2,5 liter.",
        "Het rendement maakt het grootste verschil. Flexa geeft voor Strak op de Muur ca. 10 m² per liter op, Praxis rekent voor muurverf gemiddeld met 6 tot 8 m². Vul het getal in van het blik dat je koopt, en reken wat lager als de muur zuigt of ruw is.",
      ],
      formula: [
        "muuroppervlak = 2 × (lengte + breedte) × hoogte − deuren en ramen",
        "te verven oppervlak = muuroppervlak + plafond (lengte × breedte, als aangevinkt)",
        "liters verf = te verven oppervlak × aantal lagen ÷ rendement per laag",
        "blikken = liters verf ÷ inhoud per blik, naar boven afgerond",
      ],
      assumptions: [
        {
          title: "Het rendement is per laag, en het is een schatting",
          body: "De rekenhulp begint met 8 m² per liter. Dat ligt binnen de 6 tot 10 m² die Praxis voor een liter verf noemt, en onder de ca. 10 m² op het technisch blad van Flexa. Volgens Flexa hangt het rendement af van hoe je verft en van de ruwheid, structuur en zuiging van de muur.",
        },
        {
          title: "De kamer is een rechthoek",
          body: "Heeft je kamer een L-vorm, een schuine wand of een trapgat, reken dan elk deel apart uit of tel de muren met de hand op: breedte × hoogte per muur.",
        },
        {
          title: "Voorstrijk zit er niet in",
          body: "Zuigende muren en nieuw stucwerk krijgen eerst een voorstrijk, en die heeft een eigen rendement. Reken die apart uit met één laag en het rendement van de voorstrijk.",
        },
        {
          title: "Verlies in roller en blik is niet meegeteld",
          body: "Flexa wijst erop dat er verf in de roller gaat zitten en dat er altijd wat in het blik achterblijft, vooral bij kleine blikken. Door af te ronden op hele blikken houd je meestal wat over.",
        },
      ],
      sources: [
        {
          label: "Flexa, technisch blad Strak op de Muur Binnen (versie 01-2024): rendement ca. 10 m² per liter, afhankelijk van applicatiemethode en de ruwheid, structuur en porositeit van de ondergrond; één à twee lagen afhankelijk van de kleurovergang; zuigende ondergronden eerst voorstrijken; mengbaar in 1, 2,5 en 5 liter (lichte kleuren ook 10 liter)",
          url: "https://www.verf-plaza.nl/app/themes/verfplaza/assets/uploads/2022/01/Flexa-strak-op-de-muur-technisch-blad.pdf",
        },
        {
          label: "Praxis, Hoeveel liter verf per m² heb je nodig?: muurverf gemiddeld 6 tot 8 m² per liter, met 1 liter verf ongeveer 6 tot 10 m²; voorstrijk dekkend 6 tot 9 m² per liter; bij een lichte kleur soms twee tot drie lagen (gelezen 13-12-2026)",
          url: "https://www.praxis.nl/klusadvies/klustip/hoeveelheid-verf-berekenen",
        },
        {
          label: "Praxis, Flexa Strak op de Muur muurverf mat 2,5 liter: rendement 10 m² per liter, 25 m² per verpakking; € 53,99 per blik, in de actie met Praxis Plus € 32,39 (€ 12,96 per liter) (gelezen 13-12-2026)",
          url: "https://www.praxis.nl/verf-behang-wandbekleding/verf/binnenverf/muurverf/flexa-strak-op-de-muur-muurverf-mat-saliegroen-2-5l/5685495",
        },
      ],
      explainer: [
        {
          heading: "Zo meet je de kamer op",
          body: [
            "Meet de lengte en breedte van de vloer, van muur tot muur, en de hoogte van de vloer tot het plafond. Een rolmaat langs de plint is nauwkeurig genoeg; je hoeft de kast er niet voor te verschuiven.",
            "Meet daarna elke deur en elk raam: breedte × hoogte. Tel ze op en vul het totaal in bij deuren en ramen. Twijfel je, laat het veld dan op nul staan. Dan koop je iets te veel in plaats van te weinig.",
          ],
        },
        {
          heading: "Rekenvoorbeeld: een slaapkamer van 4 bij 3,5 meter",
          body: [
            "De muren zijn 2,6 meter hoog. Rondom is dat 2 × (4 + 3,5) = 15 meter muur, en 15 × 2,6 = 39 m². Een deur en een raam zijn samen 3,5 m², dus je verft 35,5 m².",
            "Twee lagen bij 8 m² per liter: 35,5 × 2 ÷ 8 = 8,88 liter. Dat zijn vier blikken van 2,5 liter. Haalt je verf de 10 m² per liter die Flexa voor Strak op de Muur opgeeft, dan is het 7,1 liter en heb je genoeg aan drie blikken. Tegen € 53,99 per blik, de prijs bij Praxis zonder actie, scheelt dat één blik.",
            "Vink je het plafond aan, dan komt er 4 × 3,5 = 14 m² bij en verf je 49,5 m². Bij 8 m² per liter is dat 12,38 liter, of vijf blikken van 2,5 liter. Plafondverf is vaak een ander product, dus reken de muren en het plafond in de praktijk apart uit.",
          ],
        },
        {
          heading: "Waarom het rendement op het blik niet altijd klopt",
          body: [
            "Het rendement op het blik geldt voor een gladde, niet zuigende muur. Flexa zegt in het technisch blad dat het afhangt van de ruwheid, de structuur en de zuiging van de ondergrond, en dat er verf in de roller en het blik achterblijft. Daarom begint deze rekenhulp met 8 in plaats van 10 m² per liter.",
            "Ook de kleur telt. Volgens Flexa is één à twee lagen nodig, afhankelijk van de kleurovergang, en Praxis schrijft dat een lichte kleur soms twee tot drie lagen nodig heeft. Ga je van donker naar licht, vul dan drie lagen in en vergelijk.",
          ],
        },
        {
          heading: "Voor je koopt",
          body: [
            "Kijk naar het rendement en de droogtijd van precies de verf die je kiest, niet van een andere verf van hetzelfde merk. Een blik van 2,5 liter is niet altijd de handigste maat: Flexa Strak op de Muur is in een mengkleur ook te koop in 1 en 5 liter, en in lichte kleuren in 10 liter. Vul de maat die je wilt in bij de inhoud van het blik.",
            "Laat alle blikken van een mengkleur in één keer mengen, en schrijf de kleurcode en de kamer op het deksel van het blik dat overblijft. Dan kun je later bijwerken in precies dezelfde kleur.",
          ],
        },
      ],
      faq: [
        {
          q: "Hoeveel liter verf heb ik nodig per m²?",
          a: "Deel 1 door het rendement en vermenigvuldig met het aantal lagen. Bij 10 m² per liter, wat Flexa voor Strak op de Muur opgeeft, is dat 0,1 liter per m² per laag, dus 0,2 liter voor twee lagen. Bij 8 m² per liter is het 0,125 liter per laag.",
        },
        {
          q: "Hoeveel m² verf je met 1 liter muurverf?",
          a: "Praxis noemt 6 tot 10 m² per liter, en voor muurverf gemiddeld 6 tot 8 m². Flexa geeft voor Strak op de Muur ca. 10 m² per liter op. Op een ruwe of zuigende muur haal je minder. Het rendement van jouw verf staat op het blik.",
        },
        {
          q: "Hoe bereken ik het oppervlak van mijn muren?",
          a: "Tel de lengte en de breedte van de kamer op, doe dat keer twee en vermenigvuldig met de hoogte. Haal er de deuren en ramen af. Een kamer van 4 bij 3,5 meter met muren van 2,6 meter heeft 39 m² muur voor je de deuren en ramen eraf haalt.",
        },
        {
          q: "Heb ik één of twee lagen nodig?",
          a: "Flexa adviseert voor Strak op de Muur één à twee lagen, afhankelijk van de kleurovergang. Praxis schrijft dat een donkere kleur vaak in één laag dekt en een lichte kleur soms twee tot drie lagen nodig heeft. Reken met twee en vergelijk met de uitkomst voor één of drie.",
        },
        {
          q: "Hoeveel verf heb ik nodig voor het plafond?",
          a: "Het plafond is de lengte × de breedte van de kamer. Een plafond van 4 bij 3,5 meter is 14 m²; in twee lagen bij 8 m² per liter is dat 3,5 liter. Wil je alleen het plafond uitrekenen, zet de hoogte van de muren dan op nul en vink het plafond aan.",
        },
        {
          q: "Moet ik eerst voorstrijken?",
          a: "Flexa schrijft voor Strak op de Muur dat je zuigende en poederende ondergronden eerst voorbehandelt met voorstrijk. Praxis rekent voor dekkende voorstrijk met 6 tot 9 m² per liter. Reken de voorstrijk apart uit met één laag.",
        },
        {
          q: "In welke maten koop je muurverf?",
          a: "Dat verschilt per verf. Flexa Strak op de Muur is kant-en-klaar te koop in 2,5 liter en als mengkleur in 1, 2,5 en 5 liter, en in lichte kleuren ook in 10 liter. Vul de maat die je wilt in de rekenhulp in; die rekent het aantal blikken uit.",
        },
        {
          q: "Wat kost muurverf per liter?",
          a: "Toen we keken, op 13 december 2026, kostte een blik Flexa Strak op de Muur mat van 2,5 liter bij Praxis € 53,99, dat is € 21,60 per liter. In de actie met Praxis Plus was het € 32,39, ofwel € 12,96 per liter. Prijzen en acties veranderen vaak.",
        },
      ],
      appNote:
        "In Home Stories houd je per kamer een notitie bij met de verfkleur en de kleurcode, en elk blik dat je koopt zet je erin als item met de prijs, zodat je ziet wat het schilderwerk kost.",
      values: { length: 4, width: 3.5, height: 2.6, openings: 3.5, coats: 2, coverage: 8, tinSize: 2.5 },
      published: "2026-12-13",
    },
  ],
};
