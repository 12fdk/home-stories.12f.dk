/**
 * Portuguese calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { ToolLocale } from "./types";

export const pt: ToolLocale = {
  lang: "pt",
  ui: {
    numberLocale: "pt-PT",
    units: "Unidades",
    metric: "Métrico (m, cm, L)",
    imperial: "Imperial (ft, in, US gal)",
    result: "Resultado",
    reset: "Repor os valores iniciais",
    invalid: "Escreva um número igual ou superior a zero em cada campo.",
    zero: "O rendimento, o tamanho do azulejo, as peças por caixa e os m² por caixa têm de ser superiores a zero.",
    presets: "Valores rápidos para {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Tinta para uma divisão",
      legends: ["A divisão", "A tinta"],
      fields: {
        length: { label: "Comprimento da divisão" },
        width: { label: "Largura da divisão" },
        height: { label: "Altura das paredes" },
        openings: { label: "Portas e janelas a descontar", hint: "A área total. Deixe a zero para ficar com margem." },
        includeCeiling: { label: "Pintar também o teto" },
        coats: { label: "Número de demãos", suffix: "demãos" },
        coverage: { label: "Rendimento por demão", hint: "Vem na lata ou na ficha técnica, em m² por litro." },
        tinSize: { label: "Tamanho da lata" },
      },
      outputs: { walls: "Área das paredes", ceiling: "Área do teto (se assinalado)", litres: "Tinta necessária", tins: "Latas" },
    },
    flooring: {
      label: "Pavimento em caixas",
      legends: ["A divisão", "O pavimento"],
      fields: {
        length: { label: "Comprimento da divisão" },
        width: { label: "Largura da divisão" },
        extraArea: { label: "Área extra", hint: "Um corredor, um recanto ou um roupeiro, medido à parte." },
        wastePct: { label: "Desperdício", suffix: "%", hint: "Mais alto em espinha, na diagonal ou com muitos recantos." },
        packCoverage: { label: "m² por caixa", hint: "Vem na caixa ou na página do produto." },
      },
      outputs: {
        area: "Área do chão",
        areaWithWaste: "Área com desperdício",
        packs: "Caixas",
        areaBought: "As caixas cobrem",
        spare: "Sobra",
      },
    },
  },
};
