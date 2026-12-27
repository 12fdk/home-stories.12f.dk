/**
 * Portuguese calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const flooringPage: LocalToolPage = {
  lang: "pt",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/pt/calculadoras/calculadora-pavimento-flutuante/",
  keyword: "calcular pavimento flutuante",
  keywordNote:
    "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Calculadora de pavimento flutuante",
  h1: "Calcular pavimento flutuante: de quantas caixas preciso?",
  metaTitle: "Calcular pavimento flutuante: caixas e desperdício",
  metaDescription:
    "Calcule quantas caixas de pavimento flutuante (piso laminado) precisa: área do chão, desperdício e m² por caixa. Com exemplo resolvido e fontes.",
  summary: "Caixas de pavimento flutuante ou piso laminado a partir da área do chão, desperdício e m² por caixa.",
  imageAlt:
    "Uma divisão com piso flutuante a ser instalado, com caixas empilhadas e réguas espalhadas no chão",
  intro: [
    "O pavimento flutuante vende-se em caixas completas, por isso a conta é: área do chão × (1 + desperdício) ÷ m² por caixa, arredondado para cima. Uma sala de 5,2 × 3,5 m com 1,7 m² extra tem 19,9 m². Com 10 % de desperdício são 21,89 m², e a 1,596 m² por caixa compra 14 caixas.",
    "Os m² por caixa vêm na etiqueta e na página do produto. Variam de coleção para coleção, por isso use o valor do pavimento que vai mesmo comprar.",
  ],
  formula: [
    "Área do chão = comprimento × largura + área extra",
    "Área com desperdício = área do chão × (1 + desperdício % ÷ 100)",
    "Caixas = área com desperdício ÷ m² por caixa, arredondado para cima",
  ],
  assumptions: [
    {
      title: "Os m² por caixa são o valor do fabricante",
      body: "Refere-se à área que as réguas de uma caixa cobrem quando instaladas. O valor inicial de 1,596 m² vem de um pavimento citado nas fontes. Escreva o valor do seu produto.",
    },
    {
      title: "O desperdício depende da divisão e do tipo de instalação",
      body: "A calculadora começa com 10 %, o valor que o RivoCalc indica para colocação reta. Para colocação na diagonal, ou se houver muitos recantos, aumente o valor.",
    },
    {
      title: "Isolamento, rodapés e perfis contam à parte",
      body: "O isolamento acústico vende-se geralmente por área: calcule-o com os m² por rolo. Rodapés e perfis compram-se por comprimento.",
    },
    {
      title: "A junta de dilatação não é descontada",
      body: "O pavimento flutuante precisa de uma pequena folga junto à parede, que o rodapé tapa. É tão estreita que raramente muda o número de caixas, por isso a calculadora usa a área completa.",
    },
  ],
  sources: [
    {
      label:
        "Listor, Quick-Step Classic: 1,596 m² por caixa, 7 réguas de 1200 × 190 mm",
      url: "https://listor.pt/colecoes/11-classic",
    },
    {
      label:
        "RivoCalc: 10 % de desperdício em colocação reta, 15 % na diagonal",
      url: "https://www.rivocalc.com/pt-pt/construcao/quantidade-vinilico-pavimento",
    },
  ],
  explainer: [
    {
      heading: "Como medir a divisão",
      body: [
        "Meça o comprimento e a largura ao nível do chão, de parede a parede, no ponto mais largo. Paredes de casas antigas raramente são perfeitamente retas, por isso use a medida maior.",
        "Se a divisão não for retangular, divida-a em retângulos: um quarto em L são dois. Ponha o maior no comprimento e na largura, e some os outros como área extra. Faça o mesmo com o vão da porta e o corredor, se o pavimento continuar ali.",
        "Sob os radiadores o pavimento geralmente continua, por isso a área conta. Por baixo dos móveis de cozinha e dentro dos roupeiros, só conta se for colocar pavimento aí.",
      ],
    },
    {
      heading: "Exemplo resolvido: sala com recanto",
      body: [
        "A sala tem 5,2 m de comprimento e 3,5 m de largura, ou seja, 18,2 m². Soma-se um recanto de 1,7 m² junto ao corredor, onde o pavimento continua. A área do chão é 19,9 m².",
        "Com 10 % de desperdício são 19,9 × 1,10 = 21,89 m². O pavimento das fontes tem 1,596 m² por caixa: 21,89 ÷ 1,596 = 13,72, por isso compra 14 caixas. Cobrem 22,34 m², cerca de 2,4 m² a mais do que a divisão. É a margem para os cortes.",
        "Se instalar na mesma divisão na diagonal e calcular com 15 % de desperdício, precisa de 22,89 m² e, portanto, 15 caixas.",
      ],
    },
    {
      heading: "Quanto desperdício deve prever?",
      body: [
        "O desperdício é o que se corta e já não se consegue usar em lado nenhum. Com colocação reta, a próxima fila começa geralmente com a sobra da anterior, por isso perde-se pouco. O RivoCalc indica 10 % para colocação reta e 15 % na diagonal.",
        "Na diagonal e em espinha quase cada régua é cortada junto à parede, por isso perde-se mais. Siga as instruções do fabricante ou pergunte ao instalador que percentagem usa.",
      ],
    },
    {
      heading: "Antes de comprar",
      body: [
        "Verifique os m² por caixa do modelo exato que vai comprar, porque mudam mesmo dentro de uma marca. Compre todas as caixas de uma vez, para virem do mesmo lote. As instruções do produto dizem quanto tempo as caixas devem ficar na divisão antes da colocação.",
        "Pergunte se a loja aceita a devolução de caixas por abrir. E não se esqueça do isolamento, dos rodapés e dos perfis de transição no orçamento.",
      ],
    },
  ],
  faq: [
    {
      q: "Quanto desperdício se calcula para pavimento flutuante?",
      a: "O RivoCalc indica 10 % para colocação reta e 15 % na diagonal. Se a divisão tiver muitos cantos ou curvas, conte com mais.",
    },
    {
      q: "De quantas caixas de pavimento flutuante preciso para 20 m²?",
      a: "Com 10 % de desperdício, 20 m² passam a 22 m². A 1,596 m² por caixa são 13,78 caixas, por isso 14. Escreva os m² por caixa do seu pavimento na calculadora.",
    },
    {
      q: "Como calculo os metros quadrados para pavimento flutuante?",
      a: "Comprimento vezes largura da divisão, medido de parede a parede. Para uma divisão que não é retangular, calcule cada retângulo separadamente e some as áreas. Só depois se acrescenta o desperdício.",
    },
    {
      q: "Devo descontar a junta de dilatação debaixo do rodapé?",
      a: "Não. A junta é estreita e raramente muda o número de caixas. Use a medida completa de parede a parede.",
    },
    {
      q: "A calculadora serve também para vinílico de clique e parquet?",
      a: "Sim, para tudo o que se vende em caixas com uma indicação de m². Só mudam os m² por caixa e o desperdício. Para alcatifa e vinil em rolo não serve, porque aí contam a largura do rolo e as juntas.",
    },
    {
      q: "Quanto tempo deve o pavimento repousar antes da colocação?",
      a: "As instruções do seu produto indicam quanto tempo as caixas devem ficar, em geral fechadas, na divisão onde vai ser colocado.",
    },
    {
      q: "Devo guardar uma caixa de sobra?",
      a: "É boa ideia. Se uma régua se estragar mais tarde, esse modelo pode já não estar à venda.",
    },
  ],
  appNote:
    "No Home Stories guarda o pavimento que escolheu como artigo com preço e foto no projeto, e o preço soma-se ao total. Também pode comparar fotografias de antes e depois.",
  values: { length: 5.2, width: 3.5, extraArea: 1.7, wastePct: 10, packCoverage: 1.596 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "pt",
  tool: "paint-calculator",
  calc: "paint",
  path: "/pt/calculadoras/calculadora-tinta/",
  keyword: "calculadora de tinta",
  keywordNote:
    "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Calculadora de tinta",
  h1: "Calculadora de tinta: de quanta tinta preciso?",
  metaTitle: "Calculadora de tinta: litros e latas | Home Stories",
  metaDescription:
    "Calcule quanta tinta precisa a partir das medidas da divisão, portas e janelas, demãos e rendimento m² por litro. Com fórmula, exemplo e fontes.",
  summary: "Área das paredes e do teto, demãos e rendimento, convertidos em litros e latas.",
  imageAlt:
    "Uma sala vazia a ser pintada, com latas de tinta, uma bandeja de pintura e plástico no chão e uma parede já pintada de verde-claro",
  intro: [
    "Tinta necessária em litros = área × demãos ÷ rendimento em m² por litro. Um quarto de 4,2 × 3,1 m com paredes de 2,6 m de altura tem 37,96 m² de parede. Sem os 3,4 m² da porta e da janela, restam 34,56 m², e duas demãos a 11 m² por litro precisam de 6,3 litros: duas latas de 5 L.",
    "O rendimento é o número que mais varia. Vem na lata ou na ficha técnica, às vezes em m² por litro, às vezes em consumo em ml por m². Uma parede rugosa ou porosa gasta mais do que uma parede lisa e pintada.",
  ],
  formula: [
    "Área das paredes = 2 × (comprimento + largura) × altura − portas e janelas",
    "Área a pintar = área das paredes + teto (comprimento × largura, se assinalado)",
    "Litros = área a pintar × demãos ÷ rendimento por demão",
    "Latas = litros ÷ tamanho da lata, arredondado para cima",
  ],
  assumptions: [
    {
      title: "O rendimento vale por demão",
      body: "O valor inicial de 11 m² por litro é o extremo prudente dos 11 a 15 m² por litro que a CIN indica para o VinylMatt. Se na lata vier consumo em ml/m², calcule 1.000 ÷ ml/m²: 125 ml/m² são 8 m² por litro.",
    },
    {
      title: "A divisão é um retângulo",
      body: "Para um quarto em L calcule cada parte como um retângulo próprio e some os litros. Os tetos inclinados e as escadas medem-se à parte.",
    },
    {
      title: "O primário não está incluído",
      body: "Suportes muito porosos como reboco fresco ou pladur levam muitas vezes primeiro um primário, que tem o seu próprio rendimento. Calcule-o à parte, com uma demão.",
    },
    {
      title: "Sem reserva incluída",
      body: "Ao arredondar para latas inteiras geralmente sobra um pouco. Guarde o resto e escreva a cor e a divisão na tampa.",
    },
  ],
  sources: [
    {
      label:
        "CIN VinylMatt, boletim técnico (março de 2015): rendimento prático 11–15 m²/L por demão, conforme o suporte e as condições de aplicação",
      url: "https://tintasepintura.pt/wp-content/assets/artigos/pt/ProdutosFichasTecnicas/ProdFichCin/10-250_VINYLMATT_P_.PDF",
    },
  ],
  explainer: [
    {
      heading: "Como medir a área das paredes",
      body: [
        "Meça o comprimento e a largura da divisão ao nível do chão e a altura do chão ao teto. Não é preciso medir ao milímetro.",
        "Depois meça cada porta e cada janela: largura × altura. Some as áreas e escreva o total no campo de portas e janelas. Se não tiver a certeza, deixe o campo a zero. É melhor sobrar um pouco do que faltar.",
        "Uma divisão com recanto ou teto inclinado divide-se em retângulos: calcule cada parte separadamente, largura × altura.",
      ],
    },
    {
      heading: "Exemplo resolvido: quarto de 13 m²",
      body: [
        "Um quarto de 4,2 × 3,1 m com 2,6 m de altura das paredes tem 2 × (4,2 + 3,1) × 2,6 = 37,96 m² de parede. A porta e a janela somam 3,4 m², restam 34,56 m² para pintar.",
        "Duas demãos a 11 m² por litro: 34,56 × 2 ÷ 11 = 6,28 litros. São duas latas de 5 L. Com o rendimento de 15 m² por litro que a CIN também indica para o VinylMatt, seriam 4,61 litros, e uma lata de 5 L chegava.",
        "Se pintar também o teto, somam 4,2 × 3,1 = 13,02 m². A área a pintar sobe para 47,58 m² e, com o mesmo rendimento, precisa de 8,65 litros, ou seja, duas latas. Muitas vezes usa-se uma cor diferente para o teto; nesse caso calcule paredes e teto separadamente.",
      ],
    },
    {
      heading: "Ler bem o rendimento e o consumo",
      body: [
        "Os fabricantes indicam a quantidade de duas maneiras. O rendimento vem em m² por litro: quanto mais alto, mais área a tinta cobre. O consumo vem em ml por m²: quanto mais baixo, mais económico. Para converter, divida 1.000 pelo valor: 125 ml/m² são 8 m² por litro.",
        "Os valores valem para um suporte liso e preparado. Sobre reboco rugoso ou por cima de uma cor forte, escolha um rendimento mais baixo ou uma terceira demão e compare.",
      ],
    },
    {
      heading: "Antes de comprar",
      body: [
        "Leia o rendimento da tinta exata que vai usar, não o de outra da mesma marca. Compare o preço por litro da lata grande e da pequena antes de decidir.",
        "Se mandar misturar uma cor, compre todas as latas de uma vez. Escreva a cor, o código e a divisão na tampa, para os retoques mais tarde.",
      ],
    },
  ],
  faq: [
    {
      q: "De quanta tinta preciso para 20 metros quadrados?",
      a: "Para 20 m² de parede e duas demãos a 11 m² por litro são 20 × 2 ÷ 11 = 3,64 litros. A 15 m² por litro seriam cerca de 2,67 litros. Se quer dizer 20 m² de área do chão, tem primeiro de calcular a área das paredes: é geralmente bem maior do que a do chão.",
    },
    {
      q: "Quantos litros de tinta por m²?",
      a: "Vem na ficha técnica da sua tinta. A CIN indica para o VinylMatt um rendimento de 11 a 15 m² por litro e demão, ou seja, até cerca de 0,09 litros por m². Com duas demãos a quantidade duplica.",
    },
    {
      q: "Como calculo a área das paredes de uma divisão?",
      a: "Comprimento mais largura, vezes dois, vezes a altura das paredes. Depois desconta portas e janelas. Um quarto de 4,2 × 3,1 m com 2,6 m de altura tem 37,96 m² de parede, antes de descontar porta e janela.",
    },
    {
      q: "Posso calcular a tinta a partir da área do chão?",
      a: "Só por alto. No exemplo, uma divisão com 13,02 m² de chão tem 34,56 m² de parede para pintar. É melhor escrever o comprimento, a largura e a altura: a calculadora faz a conta das paredes.",
    },
    {
      q: "Chega uma demão?",
      a: "Se estiver a renovar a mesma cor numa parede intacta, muitas vezes sim. Para mudar de cor ou sobre um suporte novo calculam-se geralmente duas. Escreva as duas variantes na calculadora e compare.",
    },
    {
      q: "De quanta tinta preciso para o teto?",
      a: "Comprimento vezes largura da divisão dá a área do teto. Ponha a altura das paredes a zero e assinale o teto: com 4,2 × 3,1 m são 13,02 m², e duas demãos a 11 m² por litro precisam de 2,37 litros.",
    },
    {
      q: "Preciso de mais tinta sobre uma parede rugosa?",
      a: "Sim. Sobre suportes porosos ou texturados o consumo sobe. Use um rendimento mais baixo do que o da lata, ou pinte um metro quadrado de teste e calcule a partir daí.",
    },
    {
      q: "Primeiro o teto ou primeiro as paredes?",
      a: "Primeiro o teto, depois as paredes, e por último os caixilhos das portas e os rodapés. Assim os salpicos caem em superfícies que ainda vai pintar.",
    },
  ],
  appNote:
    "No Home Stories anota a cor e o código de cada divisão numa nota, e cada lata pode ser um artigo com preço e foto no projeto, para que os custos de pintura se somem ao total enquanto faz as compras.",
  values: { length: 4.2, width: 3.1, height: 2.6, openings: 3.4, coats: 2, coverage: 11, tinSize: 5 },
  published: "2026-12-27",
};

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
        tinSize: {
          label: "Tamanho da lata",
          presets: [
            { value: 2.5, label: "2,5 L" },
            { value: 5, label: "5 L" },
            { value: 10, label: "10 L" },
          ],
        },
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
  page: {
    home: "Início",
    hub: "Calculadoras",
    breadcrumb: "Navegação hierárquica",
    toCalculator: "Ir para a calculadora",
    formula: "A fórmula",
    formulaNote: "O cálculo é feito no seu navegador. Nada é enviado nem guardado.",
    assumptions: "Pressupostos que pode alterar",
    sources: "Fontes",
    faq: "Perguntas frequentes",
    otherCalculators: "Mais calculadoras",
    moreInEnglish: "Mais calculadoras em inglês",
    ctaHeading: "Mantenha as obras sob controlo",
    ctaBody: "O Home Stories é grátis para iPhone e iPad e não precisa de conta. O Pro é uma compra única opcional.",
    ctaButton: "Ver o Home Stories",
  },
  hub: {
    path: "/pt/calculadoras/",
    h1: "Calculadoras para obras em casa",
    metaTitle: "Calculadoras de pavimento e tinta | Home Stories",
    metaDescription:
      "Calculadoras grátis para a renovação: caixas de pavimento flutuante com desperdício, e litros e latas de tinta para uma divisão. Com fórmula e fontes.",
    intro: [
      "Duas calculadoras para as perguntas que surgem antes de cada ida à loja de construção: de quantas caixas de pavimento flutuante preciso, e de quanta tinta? Cada uma mostra a fórmula, um exemplo resolvido e as fontes para os valores iniciais.",
      "Os valores iniciais são apenas exemplos. Escreva os dados da sua caixa ou lata, e o resultado passa a ser para o seu produto.",
    ],
  },
  pages: [flooringPage, paintPage],
};
