/**
 * Spanish calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { ToolLocale } from "./types";

export const es: ToolLocale = {
  lang: "es",
  ui: {
    numberLocale: "es-ES",
    units: "Unidades",
    metric: "Métrico (m, cm, L)",
    imperial: "Imperial (ft, in, US gal)",
    result: "Resultado",
    reset: "Restablecer los valores iniciales",
    invalid: "Escribe un número igual o mayor que cero en cada campo.",
    zero: "El rendimiento, el tamaño de la baldosa, las piezas por caja y los m² por caja deben ser mayores que cero.",
    presets: "Valores rápidos para {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Pintura para una habitación",
      legends: ["La habitación", "La pintura"],
      fields: {
        length: { label: "Largo de la habitación" },
        width: { label: "Ancho de la habitación" },
        height: { label: "Altura de las paredes" },
        openings: { label: "Puertas y ventanas que se descuentan", hint: "Su superficie total. Déjalo en cero para ir sobre seguro." },
        includeCeiling: { label: "Pintar también el techo" },
        coats: { label: "Número de manos", suffix: "manos" },
        coverage: { label: "Rendimiento por mano", hint: "Aparece en el bote o en la ficha técnica, en m² por litro." },
        tinSize: { label: "Tamaño del bote" },
      },
      outputs: { walls: "Superficie de paredes", ceiling: "Superficie del techo (si lo marcas)", litres: "Pintura necesaria", tins: "Botes" },
    },
    flooring: {
      label: "Suelo por cajas",
      legends: ["La habitación", "El suelo"],
      fields: {
        length: { label: "Largo de la habitación" },
        width: { label: "Ancho de la habitación" },
        extraArea: { label: "Superficie extra", hint: "Un pasillo, un entrante o un armario, medido aparte." },
        wastePct: { label: "Desperdicio", suffix: "%", hint: "Más alto en espiga, en diagonal o con muchos rincones." },
        packCoverage: { label: "m² por caja", hint: "Aparece en la caja o en la ficha del producto." },
      },
      outputs: {
        area: "Superficie del suelo",
        areaWithWaste: "Superficie con desperdicio",
        packs: "Cajas",
        areaBought: "Las cajas cubren",
        spare: "Sobra",
      },
    },
  },
};
