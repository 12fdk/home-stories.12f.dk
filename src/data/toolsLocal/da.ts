/**
 * Danish calculator forms, for embedding in Danish pages (#194). There are no
 * Danish calculator pages yet, so this file has no `pages` or `hub`.
 */
import type { ToolLocale } from "./types";

const contingencyPresets = [
  { value: 15, label: "15 %: nyere hus, kun overflader" },
  { value: 20, label: "20 %: ældre hus, eller vægge der åbnes" },
  { value: 25, label: "25 %: før 1940, eller usikker konstruktion" },
];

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
};
