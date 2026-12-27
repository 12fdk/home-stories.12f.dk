/**
 * Norwegian Bokmål calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { ToolLocale } from "./types";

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
        tinSize: { label: "Størrelse på spannet" },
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
};
