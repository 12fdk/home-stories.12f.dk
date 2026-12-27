/**
 * Spanish calculator forms, and the native pages under /es/calculadoras/ (#206).
 * Written for Spanish searches, not translated from the English pages: tú-form,
 * metric, decimal comma. Same rules as de.ts: no figure is stated as a fact
 * unless its source is listed under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const flooringPage: LocalToolPage = {
  lang: "es",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/es/calculadoras/calculadora-suelo-laminado/",
  keyword: "calcular suelo laminado",
  keywordNote:
    "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Calculadora de suelo laminado",
  h1: "Calcular suelo laminado: ¿cuántas cajas necesitas?",
  metaTitle: "Calcular suelo laminado: cajas y desperdicio",
  metaDescription:
    "Calcula cuántas cajas de suelo laminado necesitas en tres pasos: mide la superficie, suma el desperdicio y divide por los m² por caja. Con ejemplo resuelto.",
  summary:
    "Cajas de suelo laminado o vinílico a partir de la superficie del suelo, el desperdicio y los m² por caja.",
  imageAlt:
    "Una habitación donde se instala suelo laminado claro, con cajas de lamas apiladas en el suelo y una base aislante desenrollada",
  intro: [
    "El suelo laminado se vende en cajas completas, así que el cálculo es: superficie del suelo × (1 + desperdicio) ÷ m² por caja, redondeado hacia arriba. Un salón de 4,8 × 3,9 m con 1,3 m² de recibidor tiene 20,02 m². Con un 10 % de desperdicio son 22,02 m², y con 1,596 m² por caja compras 14 cajas.",
    "Los m² por caja aparecen en la etiqueta y en la ficha del producto. Cambian de una colección a otra, así que calcula con el valor del suelo que vas a comprar, no con el número de lamas.",
  ],
  formula: [
    "Superficie del suelo = largo × ancho + superficie extra",
    "Superficie con desperdicio = superficie del suelo × (1 + desperdicio % ÷ 100)",
    "Cajas = superficie con desperdicio ÷ m² por caja, redondeado hacia arriba",
  ],
  assumptions: [
    {
      title: "Los m² por caja son el dato del fabricante",
      body: "Es la superficie que cubren las lamas de una caja colocadas. El valor inicial de 1,596 m² es de un laminado citado en las fuentes. Introduce el dato de tu producto.",
    },
    {
      title: "El desperdicio depende de la habitación y del tipo de instalación",
      body: "La calculadora empieza con un 10 %, lo que recomienda Quick-Step Store por cortes y esquinas. Si hay muchos rincones o curvas, o instalas en diagonal o en espiga, sube el valor.",
    },
    {
      title: "El aislamiento, los rodapiés y los perfiles van aparte",
      body: "El aislamiento acústico normalmente también se vende por superficie: calcúlalo con los m² por rollo. Los rodapiés y los perfiles se compran por longitud.",
    },
    {
      title: "La junta de dilatación no se descuenta",
      body: "Un suelo flotante necesita una pequeña junta junto a la pared, que después cubre el rodapié. Es tan estrecha que casi nunca cambia el número de cajas, así que la calculadora trabaja con la superficie completa.",
    },
  ],
  sources: [
    {
      label:
        "Quick-Step Store, Classic CLM5793: 1,596 m² por caja, 7 lamas de 1200 × 190 mm; recomienda añadir un 10 % por cortes y esquinas",
      url: "https://quick-stepstore.es/producto/roble-marron-cacao-quick-step-classic-clm5793/",
    },
  ],
  explainer: [
    {
      heading: "Cómo medir la habitación",
      body: [
        "Mide el largo y el ancho a nivel del suelo, de pared a pared y en el punto más ancho. Las paredes de edificios antiguos rara vez son rectas, así que usa la medida mayor.",
        "Si la habitación no es rectangular, divídela en rectángulos: un salón en L son dos. Pon el más grande en largo y ancho, y suma los demás como superficie extra. Haz lo mismo con el hueco de la puerta y el pasillo, si el suelo continúa allí.",
        "Bajo los radiadores el suelo normalmente continúa, así que esa superficie cuenta. Bajo los muebles de cocina y dentro de los armarios empotrados, solo cuenta si vas a poner suelo ahí.",
      ],
    },
    {
      heading: "Ejemplo resuelto: salón con recibidor",
      body: [
        "El salón mide 4,8 m de largo y 3,9 m de ancho, o sea 18,72 m². Se suma un recibidor de 1,3 m² donde el suelo continúa. La superficie del suelo es 20,02 m².",
        "Con un 10 % de desperdicio son 20,02 × 1,10 = 22,02 m². El laminado de las fuentes rinde 1,596 m² por caja: 22,02 ÷ 1,596 = 13,8, así que compras 14 cajas. Cubren 22,34 m², unos 2,3 m² más que el suelo. Es el margen para los cortes.",
        "Si instalas en diagonal en la misma habitación y por eso calculas con un 15 % de desperdicio, necesitas 23,02 m² y por tanto 15 cajas. (El 15 % para instalación en diagonal es un valor de ejemplo, no una regla.)",
      ],
    },
    {
      heading: "¿Cuánto desperdicio deberías prever?",
      body: [
        "El desperdicio es lo que cortas y no puedes reutilizar en ningún otro sitio. Con instalación recta, la siguiente fila suele empezar con el resto de la anterior, así que se pierde poco. Quick-Step Store recomienda añadir un 10 % por cortes y esquinas.",
        "En diagonal y en espiga casi cada lama se corta contra la pared, así que se pierde más. Sigue las instrucciones del fabricante o pregunta a tu instalador qué porcentaje usa.",
      ],
    },
    {
      heading: "Antes de comprar",
      body: [
        "Comprueba los m² por caja del modelo exacto que vas a comprar, porque cambian incluso dentro de una marca. Compra todas las cajas a la vez, para que vengan del mismo lote, y déjalas en la habitación antes de instalar: las instrucciones de instalación suelen pedirlo.",
        "Pregunta si la tienda acepta devoluciones de cajas sin abrir. Y no olvides en el presupuesto el aislamiento, los rodapiés y los perfiles de transición.",
      ],
    },
  ],
  faq: [
    {
      q: "¿Qué porcentaje de desperdicio se calcula para el suelo laminado?",
      a: "Depende de la habitación y del tipo de instalación. Quick-Step Store recomienda añadir un 10 % por cortes y esquinas. En diagonal o en espiga se pierde más, así que sube el valor.",
    },
    {
      q: "¿Cuántas cajas de suelo laminado necesito para 20 m²?",
      a: "Con un 10 % de desperdicio, 20 m² pasan a ser 22 m². Con 1,596 m² por caja son 22 ÷ 1,596 = 13,8, o sea 14 cajas. Con cajas más pequeñas serán más: introduce los m² por caja de tu suelo en la calculadora.",
    },
    {
      q: "¿Cómo calculo los metros cuadrados para suelo laminado?",
      a: "Largo por ancho de la habitación, medido de pared a pared. Para una habitación que no es rectangular, calcula cada parte por separado y súmalas. Después añade el desperdicio.",
    },
    {
      q: "¿Desconto la junta de dilatación bajo el rodapié?",
      a: "No. La junta es estrecha y casi nunca cambia el número de cajas. Usa la medida completa de pared a pared.",
    },
    {
      q: "¿La calculadora sirve también para vinílico click y parquet?",
      a: "Sí, para todo lo que se vende en cajas con una indicación de m². Solo cambian los m² por caja y el desperdicio. Para moqueta y vinilo en rollo no sirve, porque ahí mandan el ancho del rollo y las juntas.",
    },
    {
      q: "¿Cuánto tiempo debe reposar el laminado antes de instalarlo?",
      a: "Lo indican las instrucciones de tu producto: cuánto tiempo deben reposar las cajas, normalmente sin abrir, en la habitación donde vas a instalar.",
    },
    {
      q: "¿Debería guardar una caja de sobra?",
      a: "Es buena idea. Si una lama se daña más adelante, puede que ese modelo ya no se venda.",
    },
  ],
  appNote:
    "En Home Stories guardas el suelo que eliges como artículo con precio y foto en el proyecto, y su precio se suma al total. También puedes comparar fotos del antes y el después.",
  values: { length: 4.8, width: 3.9, extraArea: 1.3, wastePct: 10, packCoverage: 1.596 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "es",
  tool: "paint-calculator",
  calc: "paint",
  path: "/es/calculadoras/calculadora-pintura/",
  keyword: "calculadora de pintura",
  keywordNote:
    "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Calculadora de pintura",
  h1: "Calculadora de pintura: ¿cuánta pintura necesitas?",
  metaTitle: "Calculadora de pintura: ¿cuántos litros y botes?",
  metaDescription:
    "Calcula cuánta pintura necesitas a partir de las medidas de la habitación, puertas y ventanas, número de manos y el rendimiento del bote. Con fórmula y ejemplo.",
  summary:
    "Superficie de paredes y techo, manos de pintura y rendimiento, convertidos en litros y botes.",
  imageAlt:
    "Un salón vacío a medio pintar, con botes de pintura, una cubeta y un plástico en el suelo y una pared ya en verde claro",
  intro: [
    "Pintura necesaria en litros = superficie × manos ÷ rendimiento en m² por litro. Un dormitorio de 4 × 3,2 m con paredes de 2,5 m de altura tiene 36 m² de pared. Descontando 3,2 m² de puerta y ventana quedan 32,8 m², y dos manos a 8 m² por litro necesitan 8,2 litros: 3 botes de 4 L.",
    "El rendimiento es el número que más varía. Aparece en el bote o en la ficha técnica, a veces como m² por litro, a veces como consumo en ml por m². El gotelé y las paredes absorbentes necesitan más que una pared lisa y pintada.",
  ],
  formula: [
    "Superficie de pared = 2 × (largo + ancho) × altura − puertas y ventanas",
    "Superficie a pintar = superficie de pared + techo (largo × ancho, si lo marcas)",
    "Litros = superficie a pintar × manos ÷ rendimiento por mano",
    "Botes = litros ÷ tamaño del bote, redondeado hacia arriba",
  ],
  assumptions: [
    {
      title: "El rendimiento vale por mano",
      body: "El valor inicial de 8 m² por litro es el extremo prudente del rango de 8 a 10 que Pinturas Villares indica para Titanlux Cobertura Total. Si tu bote da un consumo en ml/m², divide 1.000 entre ese número: 125 ml/m² son 8 m² por litro.",
    },
    {
      title: "La habitación es rectangular",
      body: "Para una habitación en L calcula cada parte por separado y suma los litros. Los techos inclinados y las escaleras se miden aparte.",
    },
    {
      title: "La imprimación no está incluida",
      body: "Soportes muy absorbentes como yeso fresco o pladur suelen llevar imprimación primero, y la imprimación tiene su propio rendimiento. Calcúlala aparte, con una mano.",
    },
    {
      title: "No hay reserva incluida",
      body: "Al redondear hacia arriba a botes enteros normalmente sobra algo. Guarda el resto y escribe el tono y la habitación en la tapa.",
    },
  ],
  sources: [
    {
      label:
        "Pinturas Villares, Titanlux Cobertura Total: rendimiento 8–10 m²/l; envases de 4 y 15 l; el rendimiento cambia con el soporte",
      url: "https://www.pinturasvillares.es/acabado-mate-sin-brillo/2161-titanlux-pintura-plastica-cobertura-total-blanca-4lts.html",
    },
  ],
  explainer: [
    {
      heading: "Cómo medir la superficie de las paredes",
      body: [
        "Mide el largo y el ancho de la habitación a nivel del suelo y la altura desde el suelo hasta el techo. No hace falta medir al milímetro.",
        "Después mide cada puerta y cada ventana: ancho × alto. Suma las superficies e introduce el total en el campo de puertas y ventanas. Si tienes dudas, déjalo en cero. Es mejor que sobre un poco a que falte.",
        "Una habitación con hueco o techo inclinado se divide en rectángulos: calcula cada parte por separado, ancho × alto.",
      ],
    },
    {
      heading: "Ejemplo resuelto: dormitorio de 13 m²",
      body: [
        "Un dormitorio de 4 × 3,2 m con 2,5 m de altura de pared tiene 2 × (4 + 3,2) × 2,5 = 36 m² de pared. Puerta y ventana suman 3,2 m², quedan 32,8 m² para pintar.",
        "Dos manos a 8 m² por litro: 32,8 × 2 ÷ 8 = 8,2 litros. Son 3 botes de 4 litros.",
        "Si pintas también el techo, se suman 4 × 3,2 = 12,8 m². La superficie a pintar sube a 45,6 m², y con el mismo rendimiento necesitas 11,4 litros, o sea 3 botes. A menudo se usa un color distinto para el techo; entonces calculas paredes y techo por separado.",
      ],
    },
    {
      heading: "Cómo leer el rendimiento y el consumo",
      body: [
        "Los fabricantes indican la cantidad de dos maneras. El rendimiento aparece en m² por litro: cuanto más alto, más rinde la pintura. El consumo aparece en ml por m²: cuanto más bajo, más eficiente. La conversión es 1.000 ÷ valor.",
        "Los datos valen para un soporte liso y preparado. Pinturas Villares escribe que el rendimiento cambia con el soporte. Sobre gotelé o un color intenso, usa un rendimiento más bajo que el del bote o una tercera mano, y compara.",
      ],
    },
    {
      heading: "Antes de comprar",
      body: [
        "Lee el rendimiento de la pintura exacta que vas a usar, no el de otra de la misma marca. Compara el precio por litro del bote grande y del pequeño antes de decidir.",
        "Si pides un color a medida, compra todos los botes a la vez. Escribe el tono, el código y la habitación en la tapa, y lo encontrarás para los retoques.",
      ],
    },
  ],
  faq: [
    {
      q: "¿Cuánta pintura necesito para 20 metros cuadrados?",
      a: "Para 20 m² de superficie de pared y dos manos a 8 m² por litro son 20 × 2 ÷ 8 = 5 litros. Si tu habitación tiene 20 m² de suelo, calcula primero las paredes: suelen sumar bastante más que el suelo.",
    },
    {
      q: "¿Cuántos litros de pintura por m²?",
      a: "Aparece en la ficha técnica de tu pintura. Titanlux Cobertura Total indica un rendimiento de 8 a 10 m² por litro y mano. Con dos manos la cantidad se duplica.",
    },
    {
      q: "¿Cómo calculo la superficie de las paredes de una habitación?",
      a: "Largo más ancho, por dos, por la altura de las paredes. Después restas puertas y ventanas. Una habitación de 4 × 3,2 m con 2,5 m de altura tiene 36 m² de pared antes de descontar puertas y ventanas.",
    },
    {
      q: "¿Puedo calcular la pintura a partir de la superficie en planta?",
      a: "Solo de forma aproximada, porque la pintura va en las paredes y no en el suelo. En el ejemplo, una habitación con 13 m² en planta tiene 32,8 m² de pared para pintar. Introduce mejor largo, ancho y altura, y la calculadora saca la superficie de pared.",
    },
    {
      q: "¿Basta con una mano?",
      a: "Si estás retocando en el mismo tono sobre una pared intacta, a menudo sí. Al cambiar de color o sobre soporte nuevo normalmente se planifican dos manos. Prueba las dos opciones en la calculadora.",
    },
    {
      q: "¿Cuánta pintura necesito para el techo?",
      a: "Largo por ancho de la habitación da la superficie del techo. Pon la altura de pared a cero y marca la opción de techo: con 4 × 3,2 m son 12,8 m², y dos manos a 8 m² por litro necesitan 3,2 litros.",
    },
    {
      q: "¿Necesito más pintura para una pared con gotelé?",
      a: "Sí. Pinturas Villares escribe que el rendimiento cambia con el soporte. Con gotelé usa un rendimiento más bajo del que aparece en el bote, o pinta una muestra de un metro cuadrado y calcula a partir de ahí.",
    },
  ],
  appNote:
    "En Home Stories anotas el tono y el código de cada habitación en una nota, y cada bote puede guardarse como artículo con precio y foto en el proyecto, para que los costes de pintura se sumen al comprar.",
  values: { length: 4, width: 3.2, height: 2.5, openings: 3.2, coats: 2, coverage: 8, tinSize: 4 },
  published: "2026-12-27",
};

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
        tinSize: {
          label: "Tamaño del bote",
          presets: [
            { value: 4, label: "4 L" },
            { value: 15, label: "15 L" },
          ],
        },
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
  page: {
    home: "Inicio",
    hub: "Calculadoras",
    breadcrumb: "Ruta de navegación",
    toCalculator: "Ir a la calculadora",
    formula: "La fórmula",
    formulaNote: "El cálculo se hace en tu navegador. No se envía ni se guarda nada.",
    assumptions: "Supuestos que puedes cambiar",
    sources: "Fuentes",
    faq: "Preguntas frecuentes",
    otherCalculators: "Otras calculadoras",
    moreInEnglish: "Más calculadoras en inglés",
    ctaHeading: "Mantén la reforma bajo control",
    ctaBody:
      "Home Stories es gratis para iPhone y iPad y no necesita cuenta. Pro es una compra única opcional.",
    ctaButton: "Ver Home Stories",
  },
  hub: {
    path: "/es/calculadoras/",
    h1: "Calculadoras para la reforma",
    metaTitle: "Calculadoras de suelo y pintura | Home Stories",
    metaDescription:
      "Calculadoras gratuitas para la reforma: cajas de suelo laminado con desperdicio, y litros y botes de pintura para una habitación. Con fórmula y fuentes.",
    intro: [
      "Dos calculadoras para las preguntas que aparecen antes de cada visita a la tienda: ¿cuántas cajas de suelo laminado necesito?, y ¿cuánta pintura? Cada una muestra la fórmula, un ejemplo resuelto y las fuentes para los valores iniciales.",
      "Los valores iniciales son solo ejemplos. Introduce los datos de tu caja o bote y el resultado será correcto para tu producto.",
    ],
  },
  pages: [flooringPage, paintPage],
};
