/**
 * German (Germany) calculator forms and the native pages under /de/rechner/
 * (#194). Written for German searches, not translated from the English
 * pages: du-form, as on the toom, OBI and Hornbach DIY guides and on the rest
 * of the German site. Metric, decimal comma, € prices.
 *
 * Same rules as tools.ts: no figure is stated as a fact unless its source is
 * listed under `sources`. Prices were read on 13.12.2026 and are dated in the
 * copy. Every worked example matches what the calculator computes with the
 * page's `values` (checked against src/utils/calculators.mjs).
 */
import type { LocalToolPage, ToolLocale } from "./types";

const contingencyPresets = [
  { value: 15, label: "15 %: neueres Haus, nur Oberflächen" },
  { value: 20, label: "20 %: älteres Haus, oder Wände werden geöffnet" },
  { value: 25, label: "25 %: Altbau vor 1940, oder unklare Bausubstanz" },
];

const flooringPage: LocalToolPage = {
  lang: "de",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/de/rechner/bodenbelag-rechner/",
  keyword: "Laminat berechnen",
  keywordNote:
    "Google-Autovervollständigung (de, 13.12.2026) für „laminat berechnen“: laminat menge berechnen, quadratmeter laminat berechnen, laminat verbrauch berechnen; für „laminat rechner“: laminat rechner qm, laminat rechner obi, laminat rechner hornbach, laminat rechner bauhaus, laminat rechner verschnitt. „bodenbelag berechnen“ hat weniger Varianten (bodenbelag verschnitt berechnen, menge bodenbelag berechnen). Es ranken deutschland-rechner.de, rechner-portal.de, rechenfix.de, materialrechner.de und die Verlegeanleitungen von toom, Bauhaus und hagebau. Titel und H1 nehmen „Laminat berechnen“, der Text deckt Vinyl und Parkett in Paketen mit ab.",
  label: "Bodenbelag-Rechner",
  h1: "Laminat berechnen: Wie viele Pakete brauchst du?",
  metaTitle: "Laminat berechnen: Pakete und Verschnitt | Rechner",
  metaDescription:
    "Laminat berechnen in drei Schritten: Fläche messen, Verschnitt aufschlagen, durch die m² pro Paket teilen. Auch für Klickvinyl und Parkett. Mit Rechenbeispiel.",
  summary: "Pakete Laminat, Klickvinyl oder Parkett aus Raumfläche, Verschnitt und m² pro Paket.",
  imageAlt:
    "Ein Raum, in dem heller Holzboden verlegt wird, mit gestapelten Dielenpaketen auf dem Boden und einer ausgerollten Bahn Trittschalldämmung",
  intro: [
    "Laminat wird in ganzen Paketen verkauft, also rechnest du rückwärts: Bodenfläche × (1 + Verschnitt) ÷ m² pro Paket, und das Ergebnis wird immer aufgerundet. Ein Wohnzimmer von 5,2 × 3,9 m mit 1,2 m² Flurnische hat 21,48 m². Mit 8 % Verschnitt sind das rund 23,2 m², und bei 2,742 m² pro Paket kaufst du 9 Pakete.",
    "Die m² pro Paket stehen auf dem Etikett und auf der Produktseite. Sie sind von Kollektion zu Kollektion verschieden, deshalb rechnest du mit dem Wert des Bodens, den du wirklich kaufst, und nicht mit der Zahl der Dielen.",
  ],
  formula: [
    "Bodenfläche = Länge × Breite + Zusatzfläche",
    "Fläche mit Verschnitt = Bodenfläche × (1 + Verschnitt % ÷ 100)",
    "Pakete = Fläche mit Verschnitt ÷ m² pro Paket, aufgerundet",
  ],
  assumptions: [
    {
      title: "Die m² pro Paket sind die Herstellerangabe",
      body: "Gemeint ist die Fläche, die die Dielen eines Pakets verlegt bedecken. Der Startwert von 2,742 m² stammt von einem Laminat aus den Quellen unten. Klickvinyl kommt oft in kleineren Paketen, darum trägst du den Wert deines Produkts ein.",
    },
    {
      title: "Der Verschnitt hängt von Raum und Verlegeart ab",
      body: "Die 8 % im Rechner liegen am oberen Ende dessen, was toom für einen rechteckigen Raum ohne viele Aussparungen nennt. Für Erker, Rundungen, diagonale Verlegung oder Fischgrät setzt du den Wert höher.",
    },
    {
      title: "Dämmung, Sockelleisten und Übergangsprofile zählen extra",
      body: "Trittschalldämmung wird meist auch nach Fläche verkauft: Rechne sie noch einmal mit den m² pro Rolle und ohne Verschnitt. Sockelleisten und Profile kaufst du nach Länge.",
    },
    {
      title: "Die Dehnungsfuge wird nicht abgezogen",
      body: "Schwimmend verlegter Boden braucht rundum etwas Abstand zur Wand, den später die Sockelleiste verdeckt. Er ist so schmal, dass er die Zahl der Pakete nicht ändert, deshalb rechnet der Rechner mit der vollen Fläche.",
    },
  ],
  sources: [
    {
      label:
        "toom, Laminat verlegen: bei einem rechtwinkligen Raum ohne viele Aussparungen 5 bis 8 % mehr Laminat, bei Rundungen, Erkern oder anderen Aussparungen 10 bis 15 %; die Pakete mindestens 48 Stunden im Raum lagern; Abstand zur Wand etwa 1 bis 1,5 cm",
      url: "https://toom.de/selbermachen/bauen-renovieren/bodenbelaege/bodenverlegung/laminat-verlegen/",
    },
    {
      label:
        "Parador, Laminat Basic 200 Eiche geschliffen: 2,742 m² pro Paket, 11 Dielen von 1.285 × 194 × 7 mm, 17,49 € pro m² bzw. 47,96 € pro Paket; im Mengenrechner sind bereits 5 % Verschnitt enthalten (gelesen am 13.12.2026)",
      url: "https://parador.de/laminat/laminatboden-eiche-geschliffen-1593997",
    },
    {
      label:
        "HORNBACH, Laminat: Normalpreise von 4,95 € bis 18,95 € pro m² in der Kategorieübersicht, mit Mengenrabatt ab einer bestimmten Zahl Pakete (gelesen am 13.12.2026)",
      url: "https://www.hornbach.de/c/bodenbelaege-fliesen/laminat/S87/",
    },
    {
      label:
        "HORNBACH, Parador Vinylboden Eiche natur Landhausdiele mit Klickverbindung: 7 Dielen von 1.207 × 216 mm pro Pack, 26,95 € pro m² bzw. 49,18 € pro Pack (gelesen am 13.12.2026)",
      url: "https://www.hornbach.de/p/vinylboden-eiche-natur-landhausdiele-klickverbindung-1207-x-216-x-9-4-mm/8687823/",
    },
  ],
  explainer: [
    {
      heading: "So misst du den Raum aus",
      body: [
        "Miss Länge und Breite am Boden, von Wand zu Wand und an der breitesten Stelle. Altbauwände sind selten ganz gerade, und mit dem größeren Maß bleibst du auf der sicheren Seite.",
        "Ist der Raum kein Rechteck, teilst du ihn in Rechtecke: Ein L-förmiges Zimmer sind zwei, ein Raum mit Erker ist ein Rechteck plus der Erker. Das größte Rechteck kommt in Länge und Breite, alles andere rechnest du aus und trägst es als Zusatzfläche ein. Das gilt auch für den Türdurchgang und den Flur, wenn der Boden dort weiterläuft.",
        "Unter Heizkörpern läuft der Boden meist durch, also zählt die Fläche mit. Eine Einbauküche oder ein Einbauschrank zählt nur, wenn du darunter oder darin wirklich verlegst.",
      ],
    },
    {
      heading: "Rechenbeispiel: Wohnzimmer mit Flurnische",
      body: [
        "Das Wohnzimmer ist 5,2 m lang und 3,9 m breit, also 20,28 m². Dazu kommt eine Nische zum Flur mit 1,2 m², in die der Boden weiterläuft. Die Bodenfläche ist 21,48 m².",
        "Mit 8 % Verschnitt werden daraus 21,48 × 1,08 = 23,2 m². Das Laminat aus den Quellen hat 2,742 m² pro Paket: 23,2 ÷ 2,742 = 8,46, also kaufst du 9 Pakete. Sie decken 24,68 m², rund 3,2 m² mehr als der Boden. Das sind die Reststücke plus etwa ein Paket Reserve. Zum Preis vom 13.12.2026 (47,96 € pro Paket) kosten 9 Pakete 431,64 €.",
        "Verlegst du im selben Raum diagonal und rechnest deshalb mit 15 % Verschnitt, brauchst du 24,7 m² und damit 10 Pakete. Und mit dem Klickvinyl aus den Quellen, 7 Dielen von 1.207 × 216 mm oder rund 1,825 m² pro Pack, wären es bei 8 % Verschnitt 13 Pakete: Kleinere Pakete heißen mehr Pakete, nicht mehr Boden.",
      ],
    },
    {
      heading: "Wie viel Verschnitt solltest du einplanen?",
      body: [
        "Verschnitt ist das, was du absägst und nirgends mehr verwenden kannst. Bei gerader Verlegung beginnt die nächste Reihe oft mit dem Reststück der vorigen, deshalb geht wenig verloren. toom nennt für einen rechtwinkligen Raum ohne viele Aussparungen 5 bis 8 % und für Räume mit Rundungen oder Erkern 10 bis 15 %.",
        "Der Mengenrechner von Parador schlägt pauschal 5 % auf. Diagonal und im Fischgrätmuster wird fast jede Diele an der Wand geschnitten, dort reicht das nicht. Hast du eine Verlegeanleitung des Herstellers oder einen Bodenleger, nimm deren Wert, sonst erhöhst du den Startwert für jede Schwierigkeit, die der Raum hat.",
      ],
    },
    {
      heading: "Bevor du bestellst",
      body: [
        "Prüfe die m² pro Paket genau für das Dekor, das du nimmst, auch innerhalb einer Marke. Kauf alle Pakete auf einmal, damit sie aus derselben Charge kommen, und lass sie vor dem Verlegen im Raum liegen: toom nennt mindestens 48 Stunden.",
        "Schau auch auf den Preis pro m² bei größeren Mengen. HORNBACH zeigt bei vielen Böden einen niedrigeren m²-Preis ab einer bestimmten Zahl Pakete an. Trittschalldämmung, Sockelleisten und Übergangsprofile kommen noch dazu.",
      ],
    },
  ],
  faq: [
    {
      q: "Wie viel Verschnitt rechnet man bei Laminat?",
      a: "Das hängt vom Raum und von der Verlegeart ab. toom nennt 5 bis 8 % für einen rechteckigen Raum ohne viele Aussparungen und 10 bis 15 % bei Rundungen, Erkern oder anderen Aussparungen. Für diagonale Verlegung und Fischgrät setzt du den Wert noch höher an.",
    },
    {
      q: "Wie viele Pakete Laminat brauche ich für 20 m²?",
      a: "Mit 8 % Verschnitt werden aus 20 m² genau 21,6 m². Bei 2,742 m² pro Paket sind das 7,88, also 8 Pakete. Bei kleineren Paketen werden es mehr: Trag die m² pro Paket deines Bodens in den Rechner ein.",
    },
    {
      q: "Wie berechne ich die Quadratmeter für Laminat?",
      a: "Länge mal Breite des Raums, von Wand zu Wand gemessen. Für einen Raum, der kein Rechteck ist, rechnest du jedes Teilrechteck einzeln aus und zählst die Flächen zusammen. Erst danach kommt der Verschnitt drauf.",
    },
    {
      q: "Ziehe ich die Dehnungsfuge unter der Sockelleiste ab?",
      a: "Nein. Die Fuge zur Wand ist laut toom nur etwa 1 bis 1,5 cm breit. Rechne mit dem vollen Maß von Wand zu Wand, dann bleibst du auf der sicheren Seite.",
    },
    {
      q: "Was kostet Laminat pro m²?",
      a: "Am 13.12.2026 lagen die Normalpreise in der Laminat-Übersicht von HORNBACH zwischen 4,95 € und 18,95 € pro m². Das Parador-Laminat aus dem Rechenbeispiel kostete 17,49 € pro m². Für die Gesamtkosten multiplizierst du die Zahl der Pakete mit dem Paketpreis, denn du zahlst die ganzen Pakete.",
    },
    {
      q: "Funktioniert der Rechner auch für Klickvinyl und Parkett?",
      a: "Ja, für alles, was in Paketen mit einer m²-Angabe verkauft wird. Nur die m² pro Paket und der Verschnitt ändern sich. Für Teppich und PVC von der Rolle passt er nicht, weil dort die Rollenbreite und die Nähte entscheiden.",
    },
    {
      q: "Wie lange muss Laminat vor dem Verlegen liegen?",
      a: "toom empfiehlt, die Pakete ungeöffnet mindestens 48 Stunden in dem Raum zu lagern, in dem verlegt wird. Halte dich an die Verlegeanleitung deines Produkts, wenn sie etwas anderes sagt.",
    },
    {
      q: "Soll ich ein Paket übrig behalten?",
      a: "Ja, heb mindestens ein ungeöffnetes Paket auf. Dielen aus derselben Charge passen bei einer späteren Reparatur am besten, und viele Dekore gibt es nach ein paar Jahren nicht mehr.",
    },
  ],
  appNote:
    "In Home Stories legst du den Boden, den du aussuchst, als Element mit Preis und Foto im Projekt ab, und der Vorher-nachher-Fotovergleich zeigt den Raum, wenn die letzte Diele liegt.",
  values: { length: 5.2, width: 3.9, extraArea: 1.2, wastePct: 8, packCoverage: 2.742 },
  published: "2026-12-13",
};

const paintPage: LocalToolPage = {
  lang: "de",
  tool: "paint-calculator",
  calc: "paint",
  path: "/de/rechner/wandfarbe-rechner/",
  keyword: "Wandfarbe berechnen",
  keywordNote:
    "Google-Autovervollständigung (de, 13.12.2026) für „wandfarbe berechnen“: wandfarbe berechnen rechner, online, obi, formel, wohnfläche, liter, qm; „farbbedarf berechnen“ hat nur zwei Varianten. „wie viel farbe brauche ich“ ergänzt vor allem Flächen (für 20, 30, 25 quadratmeter) und „rechner“: diese Fragen beantworten die FAQ. Es ranken rechner-portal.de, deutschland-rechner.de, materialrechner.de, wandstyle.com, farbenfritze.de und handwerkpapierlos.de mit Rechnern unter genau diesem Begriff.",
  label: "Wandfarbe-Rechner",
  h1: "Wandfarbe berechnen: Wie viel Farbe brauchst du?",
  metaTitle: "Wandfarbe berechnen: Liter und Eimer | Rechner",
  metaDescription:
    "Wandfarbe berechnen aus Raummaßen, Türen und Fenstern, Anstrichen und der Ergiebigkeit vom Eimer. Mit Formel, Rechenbeispiel und den Angaben echter Farben.",
  summary: "Wand- und Deckenfläche, Anstriche und Ergiebigkeit, umgerechnet in Liter und Eimer.",
  imageAlt:
    "Ein leeres Wohnzimmer wird gestrichen, mit Farbeimern, einer Farbwanne und einer Abdeckfolie auf dem Boden und einer Wand, die schon zartgrün ist",
  intro: [
    "Farbbedarf in Litern = Fläche × Anstriche ÷ Ergiebigkeit in m² pro Liter. Ein Schlafzimmer von 4 × 3,5 m mit 2,5 m hohen Wänden hat 37,5 m² Wand. Ohne 3,5 m² für Tür und Fenster bleiben 34 m², und zwei Anstriche bei 7 m² pro Liter brauchen rund 9,7 Liter: ein 10-Liter-Eimer.",
    "Die Ergiebigkeit ist die Zahl, die am meisten schwankt. Sie steht auf dem Eimer oder im Technischen Merkblatt, manchmal als m² pro Liter, manchmal als Verbrauch in ml pro m². Raufaser und saugender Putz brauchen mehr als eine glatte, gestrichene Wand.",
  ],
  formula: [
    "Wandfläche = 2 × (Länge + Breite) × Höhe − Türen und Fenster",
    "Streichfläche = Wandfläche + Decke (Länge × Breite, wenn angehakt)",
    "Liter = Streichfläche × Anstriche ÷ Ergiebigkeit pro Anstrich",
    "Eimer = Liter ÷ Eimergröße, aufgerundet",
  ],
  assumptions: [
    {
      title: "Die Ergiebigkeit gilt pro Anstrich",
      body: "Der Startwert von 7 m² pro Liter ist die Reichweite, die HORNBACH für seine Meister Polarweiß angibt, und liegt am sparsamen Ende der Quellen unten. Steht auf deinem Eimer ein Verbrauch in ml/m², rechnest du 1.000 ÷ ml/m²: 125 ml/m² sind 8 m² pro Liter.",
    },
    {
      title: "Der Raum ist ein Rechteck",
      body: "Für ein L-förmiges Zimmer rechnest du jeden Teil als eigenes Rechteck und zählst die Liter zusammen. Dachschrägen und Treppenhäuser misst du einzeln aus.",
    },
    {
      title: "Grundierung ist nicht enthalten",
      body: "Stark saugende Untergründe wie frischer Putz oder Gipskarton bekommen oft zuerst eine Grundierung, und die hat ihre eigene Ergiebigkeit. Rechne sie getrennt, mit einem Anstrich.",
    },
    {
      title: "Keine Reserve eingerechnet",
      body: "Durch das Aufrunden auf ganze Eimer bleibt meist etwas übrig. Heb den Rest auf und schreib Farbton und Raum auf den Deckel.",
    },
  ],
  sources: [
    {
      label:
        "SCHÖNER WOHNEN-Farbe, Polarweiss: Verbrauch ca. 110–140 ml/m² je Anstrich; Deckvermögen Klasse 1 bei einer Reichweite von 8,5 m² pro Liter; Gebinde 50 ml, 1, 2,5, 5, 10, 15 und 25 Liter",
      url: "https://www.schoener-wohnen-farbe.com/de/produkte/katalog/3872_polarweiss/",
    },
    {
      label:
        "SCHÖNER WOHNEN-Farbe, Technisches Merkblatt Polarweiss (Stand März 2020): Verbrauch ca. 110–140 ml/m² je Anstrich, genaue Verbrauchsmengen durch einen Probeauftrag am Objekt ermitteln",
      url: "https://www.schoener-wohnen-farbe.com/fileadmin/redaktion/tm_sd-sprachen/tm_2469_polarweiss_de.pdf",
    },
    {
      label:
        "HORNBACH, Wandfarbe Meister Polarweiß 10 l: Reichweite ca. 7 m²/l bei einmaligem Anstrich; je dunkler, rauer und saugfähiger der Untergrund, desto höher der Farbverbrauch; Gebinde 1, 2,5, 5, 10, 12, 15 und 25 l; 42,95 € für 10 l, entspricht 4,30 € pro Liter (gelesen am 13.12.2026)",
      url: "https://www.hornbach.de/p/hornbach-wandfarbe-meister-polarweiss-weiss-spritzfrei-konservierungsmittelfrei-10-l/10360381/",
    },
  ],
  explainer: [
    {
      heading: "So misst du die Wandfläche aus",
      body: [
        "Miss Länge und Breite des Raums am Boden und die Höhe vom Boden bis zur Decke. Ein Zollstock an der Sockelleiste entlang reicht völlig, auf den Zentimeter kommt es nicht an.",
        "Dann misst du jede Tür und jedes Fenster: Breite × Höhe. Zähl die Flächen zusammen und trag die Summe ins Feld für Türen und Fenster ein. Bist du unsicher, lass das Feld auf null. Dann kaufst du eher etwas zu viel als zu wenig.",
        "Ein Raum mit Nische oder Dachschräge wird in Rechtecke geteilt: Rechne jeden Teil einzeln, oder rechne die zusätzlichen Wände von Hand dazu, jeweils Breite × Höhe.",
      ],
    },
    {
      heading: "Rechenbeispiel: Schlafzimmer mit 14 m²",
      body: [
        "Ein Schlafzimmer von 4 × 3,5 m mit 2,5 m Wandhöhe hat 2 × (4 + 3,5) × 2,5 = 37,5 m² Wand. Tür und Fenster haben zusammen 3,5 m², es bleiben 34 m² zum Streichen.",
        "Zwei Anstriche bei 7 m² pro Liter: 34 × 2 ÷ 7 = 9,7 Liter. Das ist ein 10-Liter-Eimer, zum Preis vom 13.12.2026 bei HORNBACH für 42,95 €. Mit der Reichweite von 8,5 m² pro Liter, die SCHÖNER WOHNEN für Polarweiss angibt, wären es genau 8 Liter.",
        "Streichst du die Decke mit, kommen 4 × 3,5 = 14 m² dazu. Die Streichfläche wächst auf 48 m², und bei gleicher Ergiebigkeit brauchst du rund 13,7 Liter, also zwei 10-Liter-Eimer. Oft nimmt man für die Decke eine eigene Farbe; dann rechnest du Wände und Decke getrennt.",
      ],
    },
    {
      heading: "Ergiebigkeit und Verbrauch richtig lesen",
      body: [
        "Hersteller geben die Menge auf zwei Arten an. Die Reichweite oder Ergiebigkeit steht in m² pro Liter: Je höher, desto weiter reicht die Farbe. Der Verbrauch steht in ml pro m²: Je niedriger, desto sparsamer. Umrechnen geht mit 1.000 ÷ Wert, aus 110–140 ml/m² werden so rund 7,1 bis 9,1 m² pro Liter.",
        "Die Angaben gelten für einen glatten, vorbereiteten Untergrund. HORNBACH schreibt dazu: je dunkler, rauer und saugfähiger der Untergrund, desto höher der Verbrauch, und SCHÖNER WOHNEN rät zu einem Probeauftrag. Auf Raufaser oder über einer kräftigen Farbe nimmst du darum eine niedrigere Ergiebigkeit oder einen dritten Anstrich und vergleichst.",
      ],
    },
    {
      heading: "Bevor du kaufst",
      body: [
        "Lies die Ergiebigkeit genau auf der Farbe ab, die du nimmst, nicht auf einer anderen Farbe derselben Marke. Wandfarbe gibt es meist in 2,5, 5 und 10 Litern. Der große Eimer ist pro Liter oft günstiger, also vergleiche den Literpreis, bevor du zwei kleine nimmst.",
        "Lässt du einen Farbton mischen, kauf alle Eimer auf einmal. Schreib Farbton, Farbcode und Raum auf den Deckel des Rests, dann findest du ihn für spätere Ausbesserungen wieder.",
      ],
    },
  ],
  faq: [
    {
      q: "Wie viel Farbe brauche ich für 20 Quadratmeter?",
      a: "Für 20 m² Wandfläche und zwei Anstriche bei 7 m² pro Liter sind es 20 × 2 ÷ 7 = rund 5,7 Liter. Bei 8,5 m² pro Liter wären es rund 4,7 Liter. Meinst du 20 m² Grundfläche, musst du erst die Wandfläche ausrechnen: Die ist meist deutlich größer als der Boden.",
    },
    {
      q: "Wie viel Liter Wandfarbe pro m²?",
      a: "Das steht im Technischen Merkblatt deiner Farbe. SCHÖNER WOHNEN gibt für Polarweiss 110 bis 140 ml pro m² und Anstrich an, HORNBACH für Meister Polarweiß eine Reichweite von ca. 7 m² pro Liter, also rund 0,14 Liter pro m². Bei zwei Anstrichen verdoppelt sich die Menge.",
    },
    {
      q: "Wie berechne ich die Wandfläche eines Zimmers?",
      a: "Länge plus Breite, mal zwei, mal Wandhöhe. Davon ziehst du Türen und Fenster ab. Ein Zimmer von 4 × 3,5 m mit 2,5 m Höhe hat 37,5 m² Wand, bevor Tür und Fenster abgezogen sind.",
    },
    {
      q: "Kann ich die Farbe aus der Wohnfläche berechnen?",
      a: "Nur grob, denn Farbe kommt auf Wände und nicht auf den Boden. Im Rechenbeispiel hat ein Zimmer mit 14 m² Grundfläche 34 m² Wand zum Streichen. Gib lieber Länge, Breite und Höhe ein, dann rechnet der Rechner die Wandfläche selbst aus.",
    },
    {
      q: "Reicht ein Anstrich?",
      a: "Wenn du im gleichen Farbton auf einer intakten Wand nachstreichst, oft ja. Bei einem Farbwechsel oder auf neuem Untergrund plant man meist zwei. Trag beide Varianten in den Rechner ein und vergleiche.",
    },
    {
      q: "Wie viel Farbe brauche ich für die Decke?",
      a: "Länge mal Breite des Raums ergibt die Deckenfläche. Setz die Wandhöhe auf null und hake die Decke an: Bei 4 × 3,5 m sind das 14 m², und zwei Anstriche bei 7 m² pro Liter brauchen 4 Liter.",
    },
    {
      q: "Brauche ich auf Raufaser mehr Farbe?",
      a: "Ja. HORNBACH schreibt, dass der Verbrauch steigt, je rauer und saugfähiger der Untergrund ist. Nimm für Raufaser eine niedrigere Ergiebigkeit als auf dem Eimer, oder mach einen Probeanstrich auf einem Quadratmeter und rechne von dort hoch.",
    },
    {
      q: "Erst die Decke oder erst die Wände streichen?",
      a: "Erst die Decke, dann die Wände, zum Schluss Türrahmen und Leisten. So landen Spritzer von oben auf Flächen, die du noch streichst.",
    },
  ],
  appNote:
    "In Home Stories hältst du Farbton und Farbcode jedes Raums in einer Notiz fest, und jeder Eimer kann als Element mit Preis und Foto ins Projekt, damit sich die Kosten fürs Streichen beim Einkaufen addieren.",
  values: { length: 4, width: 3.5, height: 2.5, openings: 3.5, coats: 2, coverage: 7, tinSize: 10 },
  published: "2026-12-13",
};

export const de: ToolLocale = {
  lang: "de",
  ui: {
    numberLocale: "de-DE",
    units: "Einheiten",
    metric: "Metrisch (m, cm, L)",
    imperial: "Imperial (ft, in, US gal)",
    result: "Ergebnis",
    reset: "Auf die Startwerte zurücksetzen",
    invalid: "Gib in jedes Feld eine Zahl von null oder mehr ein.",
    zero: "Ergiebigkeit, Fliesengröße, Fliesen pro Karton und m² pro Paket müssen größer als null sein.",
    presets: "Schnellauswahl für {label}",
    rangeSep: " – ",
  },
  forms: {
    budget: {
      label: "Budget mit Puffer",
      legends: ["Was du schon an Kosten kennst", "Puffer für Unvorhergesehenes"],
      fields: {
        materials: { label: "Material und Ausstattung", hint: "Küche, Fliesen, Sanitär, Boden, Farbe." },
        labour: { label: "Arbeitslohn", hint: "Die Angebote der Handwerker." },
        fees: { label: "Genehmigungen, Planung und Gebühren", hint: "Architekt, Statiker, Baugenehmigung." },
        other: { label: "Alles andere", hint: "Container, Entsorgung, Einlagerung, Übergangsküche." },
        contingencyPct: { label: "Puffer", hint: "In Prozent der gesamten Zwischensumme oben.", presets: contingencyPresets },
      },
      outputs: { subtotal: "Zwischensumme ohne Puffer", contingency: "Puffer", total: "Gesamtbudget" },
    },
    paint: {
      label: "Wandfarbe für einen Raum",
      legends: ["Der Raum", "Die Farbe"],
      fields: {
        length: { label: "Raumlänge" },
        width: { label: "Raumbreite" },
        height: { label: "Wandhöhe" },
        openings: {
          label: "Türen und Fenster abziehen",
          hint: "Ihre Fläche zusammen. Lass das Feld auf null, um auf der sicheren Seite zu sein.",
        },
        includeCeiling: { label: "Decke auch streichen" },
        coats: { label: "Anstriche", suffix: "Anstriche" },
        coverage: {
          label: "Ergiebigkeit pro Anstrich",
          hint: "Steht auf dem Eimer oder im Technischen Merkblatt. Steht dort ml/m², rechne 1.000 ÷ ml/m².",
        },
        tinSize: {
          label: "Eimergröße",
          presets: [
            { value: 2.5, label: "2,5 L" },
            { value: 5, label: "5 L" },
            { value: 10, label: "10 L" },
          ],
        },
      },
      outputs: { walls: "Wandfläche zum Streichen", ceiling: "Deckenfläche (wenn angehakt)", litres: "Farbbedarf", tins: "Eimer" },
    },
    tile: {
      label: "Fliesen für Boden oder Wand",
      legends: ["Die Fläche", "Die Fliesen"],
      fields: {
        length: { label: "Länge" },
        width: { label: "Breite (bei einer Wand: Höhe)" },
        extraArea: { label: "Zusatzfläche", hint: "Eine Nische oder der zweite Schenkel eines L." },
        tileLength: { label: "Fliesenlänge" },
        tileWidth: { label: "Fliesenbreite" },
        wastePct: { label: "Verschnitt", suffix: "%", hint: "Bei diagonaler Verlegung und großen Fliesen höher ansetzen." },
        tilesPerBox: { label: "Fliesen pro Karton", suffix: "Stk." },
      },
      outputs: { area: "Fläche", areaWithWaste: "Fläche mit Verschnitt", tiles: "Fliesen", boxes: "Kartons", tilesBought: "Fliesen in den Kartons" },
    },
    flooring: {
      label: "Bodenbelag in Paketen",
      legends: ["Der Boden", "Der Bodenbelag"],
      fields: {
        length: { label: "Raumlänge" },
        width: { label: "Raumbreite" },
        extraArea: { label: "Zusatzfläche", hint: "Ein Flur, ein Erker oder eine Nische, für sich gemessen." },
        wastePct: { label: "Verschnitt", suffix: "%", hint: "Höher bei Fischgrät, diagonaler Verlegung und vielen Ecken." },
        packCoverage: { label: "m² pro Paket", hint: "Steht auf dem Paket oder auf der Produktseite." },
      },
      outputs: {
        area: "Bodenfläche",
        areaWithWaste: "Fläche mit Verschnitt",
        packs: "Pakete",
        areaBought: "Die Pakete decken",
        spare: "Übrig",
      },
    },
    cost: {
      label: "Kostenschätzung",
      legends: ["Der Raum", "Preis pro m²", "Puffer für Unvorhergesehenes"],
      fields: {
        area: { label: "Bodenfläche", hint: "Die Grundfläche des Raums, der renoviert wird." },
        priceLow: { label: "Niedriger Preis", hint: "Das günstige Ende der Spanne." },
        priceHigh: { label: "Hoher Preis", hint: "Das teure Ende." },
        contingencyPct: { label: "Puffer", hint: "Kommt auf beide Enden der Spanne.", presets: contingencyPresets },
      },
      outputs: { baseLow: "Kosten ohne Puffer", contingencyLow: "Puffer", totalLow: "Geschätzte Gesamtkosten" },
    },
  },
  page: {
    home: "Startseite",
    hub: "Rechner",
    breadcrumb: "Brotkrümelnavigation",
    toCalculator: "Zum Rechner",
    formula: "Die Formel",
    formulaNote: "Die Rechnung läuft in deinem Browser. Nichts wird gesendet oder gespeichert.",
    assumptions: "Annahmen, die du ändern kannst",
    sources: "Quellen",
    faq: "Häufige Fragen",
    otherCalculators: "Weitere Rechner",
    moreInEnglish: "Weitere Rechner auf Englisch",
    ctaHeading: "Behalte die Renovierung im Blick",
    ctaBody: "Home Stories ist kostenlos für iPhone und iPad und braucht kein Konto. Pro ist ein optionaler Einmalkauf.",
    ctaButton: "Home Stories ansehen",
  },
  hub: {
    path: "/de/rechner/",
    h1: "Rechner für die Renovierung",
    metaTitle: "Rechner für Laminat und Wandfarbe | Home Stories",
    metaDescription:
      "Kostenlose Rechner für die Renovierung: Pakete Laminat oder Klickvinyl mit Verschnitt, und Liter und Eimer Wandfarbe für einen Raum. Mit Formel und Quellen.",
    intro: [
      "Zwei Rechner für die Fragen, die vor jedem Baumarktbesuch kommen: Wie viele Pakete Laminat brauche ich, und wie viel Wandfarbe? Jeder zeigt die Formel, ein durchgerechnetes Beispiel und die Quellen für die Startwerte.",
      "Die Startwerte sind nur Beispiele. Trag die Angaben von deinem Paket oder Eimer ein, dann stimmt das Ergebnis für dein Produkt.",
    ],
  },
  pages: [flooringPage, paintPage],
};
