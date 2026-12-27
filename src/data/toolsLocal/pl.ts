/**
 * Polish calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { ToolLocale } from "./types";

export const pl: ToolLocale = {
  lang: "pl",
  ui: {
    numberLocale: "pl-PL",
    units: "Jednostki",
    metric: "Metryczne (m, cm, L)",
    imperial: "Imperialne (ft, in, US gal)",
    result: "Wynik",
    reset: "Przywróć wartości początkowe",
    invalid: "Wpisz w każde pole liczbę równą zero lub większą.",
    zero: "Wydajność, rozmiar płytki, liczba sztuk w opakowaniu i m² w paczce muszą być większe od zera.",
    presets: "Szybki wybór: {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Farba do pokoju",
      legends: ["Pokój", "Farba"],
      fields: {
        length: { label: "Długość pokoju" },
        width: { label: "Szerokość pokoju" },
        height: { label: "Wysokość ścian" },
        openings: { label: "Drzwi i okna do odjęcia", hint: "Ich łączna powierzchnia. Zostaw zero, żeby mieć zapas." },
        includeCeiling: { label: "Maluj też sufit" },
        coats: { label: "Liczba warstw", suffix: "warstwy" },
        coverage: { label: "Wydajność na jedną warstwę", hint: "Podana na puszce lub w karcie technicznej, w m² z litra." },
        tinSize: { label: "Pojemność opakowania" },
      },
      outputs: { walls: "Powierzchnia ścian", ceiling: "Powierzchnia sufitu (jeśli zaznaczona)", litres: "Potrzebna farba", tins: "Opakowania" },
    },
    flooring: {
      label: "Podłoga w paczkach",
      legends: ["Pokój", "Podłoga"],
      fields: {
        length: { label: "Długość pokoju" },
        width: { label: "Szerokość pokoju" },
        extraArea: { label: "Dodatkowa powierzchnia", hint: "Korytarz, wnęka lub szafa, zmierzone osobno." },
        wastePct: { label: "Zapas na docinki", suffix: "%", hint: "Większy przy jodełce, układaniu po skosie i wielu narożnikach." },
        packCoverage: { label: "m² w paczce", hint: "Podane na paczce lub na stronie produktu." },
      },
      outputs: {
        area: "Powierzchnia podłogi",
        areaWithWaste: "Powierzchnia z zapasem",
        packs: "Paczki",
        areaBought: "Paczki pokrywają",
        spare: "Zostaje",
      },
    },
  },
};
