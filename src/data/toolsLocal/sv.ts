/**
 * Swedish calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { ToolLocale } from "./types";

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
        tinSize: { label: "Burkens storlek" },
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
};
