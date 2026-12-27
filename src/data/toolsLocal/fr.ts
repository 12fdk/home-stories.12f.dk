/**
 * French calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { ToolLocale } from "./types";

export const fr: ToolLocale = {
  lang: "fr",
  ui: {
    numberLocale: "fr-FR",
    units: "Unités",
    metric: "Métrique (m, cm, L)",
    imperial: "Impérial (ft, in, US gal)",
    result: "Résultat",
    reset: "Rétablir les valeurs de départ",
    invalid: "Saisissez un nombre positif ou nul dans chaque champ.",
    zero: "Le rendement, la taille des carreaux, le contenu d'un carton et la surface par paquet doivent être supérieurs à zéro.",
    presets: "Valeurs rapides pour {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Peinture pour une pièce",
      legends: ["La pièce", "La peinture"],
      fields: {
        length: { label: "Longueur de la pièce" },
        width: { label: "Largeur de la pièce" },
        height: { label: "Hauteur des murs" },
        openings: { label: "Portes et fenêtres à déduire", hint: "Leur surface totale. Laissez zéro pour garder une marge." },
        includeCeiling: { label: "Peindre aussi le plafond" },
        coats: { label: "Nombre de couches", suffix: "couches" },
        coverage: { label: "Rendement par couche", hint: "Indiqué sur le pot ou la fiche technique, en m² par litre." },
        tinSize: { label: "Taille du pot" },
      },
      outputs: { walls: "Surface des murs", ceiling: "Surface du plafond (si coché)", litres: "Peinture nécessaire", tins: "Pots" },
    },
    flooring: {
      label: "Sol en paquets",
      legends: ["La pièce", "Le revêtement"],
      fields: {
        length: { label: "Longueur de la pièce" },
        width: { label: "Largeur de la pièce" },
        extraArea: { label: "Surface supplémentaire", hint: "Un couloir, un renfoncement ou un placard, mesuré à part." },
        wastePct: { label: "Chutes", suffix: "%", hint: "Plus élevé pour une pose en diagonale, en chevron ou une pièce à recoins." },
        packCoverage: { label: "m² par paquet", hint: "Indiqué sur le paquet ou la fiche produit." },
      },
      outputs: {
        area: "Surface au sol",
        areaWithWaste: "Surface avec chutes",
        packs: "Paquets",
        areaBought: "Surface des paquets",
        spare: "En réserve",
      },
    },
  },
};
