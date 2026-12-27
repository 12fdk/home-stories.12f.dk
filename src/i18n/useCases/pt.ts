import type { UseCaseLocaleFile } from "../useCases";

// European Portuguese, third-person form of address ("o seu projeto",
// "acompanhe"), as in the App Store. App terms follow the Portuguese app:
// "artigo", "tarefa", "nota", "documento". Rules: src/i18n/useCases.ts.
const pt: UseCaseLocaleFile = {
  locale: "pt",
  ui: {
    home: "Início",
    useCases: "Casos de uso",
    trackHeading: "O que acompanha no projeto",
    stepsHeading: "Como configurar no Home Stories",
    faqHeading: "Perguntas frequentes",
    proNote:
      "Gratuito no iPhone e iPad (iOS 17 ou posterior). Sem conta, funciona offline. Pro é uma compra única opcional para o gráfico de orçamento face ao real, lembretes de tarefas, exportação PDF, sincronização iCloud e partilha do projeto.",
    heroCta: "Obter o Home Stories – grátis",
    footerHeading: "Comece o projeto hoje",
    footerBody:
      "O Home Stories é um gestor de renovações gratuito para iPhone e iPad. Orçamento, tarefas, fotografias, notas e documentos ficam num só projeto, no seu próprio dispositivo.",
    footerCta: "Obter o Home Stories grátis na App Store",
    otherHeading: "Outros casos de uso",
    moreInEnglish: "Mais casos de uso (em inglês)",
    readingHeading: "Para continuar a ler (em inglês)",
  },
  hub: {
    metaTitle: "App para gerir obras em casa | Home Stories",
    metaDescription:
      "Acompanhe as obras no iPhone e no iPad: orçamento, tarefas e fotografias para a cozinha, a casa de banho, uma casa para recuperar ou a manutenção.",
    h1: ["Uma app,", "todas as obras"],
    intro:
      "O Home Stories reúne o orçamento, as tarefas, as fotografias, as notas e os documentos de um projeto num só lugar. Um projeto pode ser uma cozinha, uma casa de banho, uma casa para recuperar divisão a divisão, ou a longa lista de pequenas reparações. Escolha o projeto que tem em mãos.",
    imageAlt: "Plantas de uma obra sobre uma placa de contraplacado apoiada em cavaletes, com um lápis, uma régua de escalas e um café",
    englishNote:
      "Sótão, cave, ampliação, garagem, jardim, arrendamento e os restantes casos de uso estão de momento só em inglês:",
    englishLink: "ver todos os casos de uso",
  },
  entries: [
    {
      slug: "kitchen-renovation",
      label: "Cozinha nova",
      h1: "Cozinha nova: acompanhe o orçamento, os profissionais e as fotografias",
      metaTitle: "Remodelar a cozinha: orçamento e plano | Home Stories",
      metaDescription:
        "Acompanhe a cozinha nova no iPhone: orçamento, preços dos eletrodomésticos e da bancada, a ordem dos profissionais, orçamentos e fotos antes e depois.",
      imageAlt: "Uma cozinha com armários novos brancos e bancada de pedra, com o pavimento ainda por acabar",
      intro: [
        "Uma cozinha é a renovação com mais rubricas: armários, bancada, eletrodomésticos, lava-loiça, torneira, azulejos e iluminação, mais o canalizador, o eletricista e o montador. No Home Stories cada uma delas passa a ser um artigo com preço, e o total acumulado está sempre certo.",
        "A ordem pesa tanto como o dinheiro. A água, o esgoto e a eletricidade têm de estar prontos antes de os armários serem montados, e a bancada só pode ser medida depois de os armários estarem no sítio. Registe cada passo como tarefa com uma data e vê que profissional está à espera de outro.",
        "Se a tomada do forno muda de sítio ou precisa de um circuito dedicado, fale com o eletricista antes de comprar o forno. O orçamento dele também fica no projeto.",
      ],
      track: [
        { title: "Cada produto com o seu preço", body: "Fotografe o lava-loiça na loja ou partilhe o forno a partir do Safari. O preço, a loja e uma nota ficam no artigo, e o artigo soma ao total." },
        { title: "Mão de obra separada dos materiais", body: "Registe o que paga ao montador e ao eletricista como mão de obra. Assim vê o que pesa mais no orçamento: a instalação ou os materiais." },
        { title: "Orçamento e encomenda da bancada", body: "O orçamento da cozinha, a encomenda da bancada e a nota de entrega ficam como documentos no projeto." },
        { title: "A ordem dos profissionais", body: "Demolição, canalização e eletricidade, estuque e pintura, armários, medição da bancada, montagem da bancada, revestimento da parede, ligações finais. Uma tarefa por passo." },
        { title: "Antes e depois", body: "Fotografe a cozinha antiga antes de a remover. A comparação lado a lado no fim é a foto que toda a gente pede." },
      ],
      steps: [
        "Crie um projeto \"Cozinha\", com data de início e o orçamento total em euros.",
        "Acrescente um artigo por cada módulo de armários, eletrodoméstico, bancada e torneira à medida que os escolher.",
        "Registe a ordem dos profissionais como tarefas com prazo.",
        "Registe cada pagamento como material, mão de obra ou empreiteiro.",
        "Fotografe cada fase. A cronologia monta-se sozinha.",
      ],
      screenshotAlt: "Lista de artigos no Home Stories: cada produto com o seu preço, somados ao total do projeto",
      faq: [
        { q: "Consigo acompanhar o orçamento de uma cozinha nova no iPhone?", a: "Sim. Crie um projeto com orçamento e acrescente cada eletrodoméstico, armário e torneira como um artigo com preço. O Home Stories mantém o total acumulado. É grátis, funciona offline e não precisa de conta." },
        { q: "Preciso de licença para uma cozinha nova?", a: "Para substituir a cozinha, em regra não. Se quiser derrubar uma parede estrutural para abrir a cozinha, chame um engenheiro e pergunte à câmara municipal se é preciso licença ou comunicação prévia. Guarde o cálculo e a resposta como documentos no projeto." },
        { q: "Vejo quando a cozinha ultrapassar o orçamento?", a: "O total acumulado é gratuito e está sempre à vista. O gráfico de orçamento face ao real, que mostra o excesso a chegar, faz parte da compra única opcional Pro." },
      ],
      howToName: "Como configurar um projeto de cozinha no Home Stories",
    },
    {
      slug: "bathroom-remodel",
      label: "Casa de banho",
      h1: "Remodelar a casa de banho: da demolição ao último azulejo",
      metaTitle: "Remodelar a casa de banho: orçamento | Home Stories",
      metaDescription:
        "Planeie a remodelação da casa de banho no iPhone e iPad: azulejos, sanitários e mão de obra num orçamento, a secagem como tarefa e fotos das tubagens.",
      imageAlt: "Uma banheira nova branca numa casa de banho em obras, com barrotes de madeira à vista e tubos de cobre na parede",
      intro: [
        "Uma casa de banho é um espaço pequeno com uma ordem longa. Demolição, canalização, betonilha, impermeabilização, tempo de secagem, azulejos e montagem têm de acontecer por essa ordem, e grande parte do custo é trabalho que deixa de se ver quando os azulejos estão assentes.",
        "O Home Stories reúne os azulejos, os sanitários e a mão de obra num orçamento, e a ordem como tarefas. O hábito mais importante: uma fotografia a cada tubagem e à impermeabilização antes de a parede ser fechada. Pode precisar dessa fotografia daqui a cinco anos.",
      ],
      track: [
        { title: "Fotografias do que desaparece por trás dos azulejos", body: "Tubagens, impermeabilização, o ralo do chão, o piso aquecido. Fotografe no próprio dia e ficam na cronologia com a data." },
        { title: "Azulejos por metro quadrado", body: "Azulejos, cola e betume de juntas como artigos. Anote a designação, a cor e o número de lote, para que uma compra posterior combine." },
        { title: "Sanitários e os documentos", body: "Chuveiro, sanita e lavatório como artigos, manuais e garantias como documentos." },
        { title: "A secagem como tarefa", body: "A betonilha e a impermeabilização precisam de tempo a secar. Uma tarefa com data evita que o ladrilhador comece um dia cedo demais." },
        { title: "Canalizador e ladrilhador separados", body: "Registe os pagamentos de cada ofício como mão de obra ou empreiteiro e, no fim, sabe quanto custou cada um." },
      ],
      steps: [
        "Crie um projeto \"Casa de banho\" com data de início e orçamento.",
        "Fotografe a casa de banho antes de a demolição começar.",
        "Acrescente azulejos, sanitários e material como artigos com preço.",
        "Registe a ordem como tarefas, com a secagem como tarefa própria.",
        "Fotografe as tubagens e a impermeabilização antes de as paredes fecharem.",
      ],
      screenshotAlt: "Ecrã do projeto no Home Stories com a cronologia fotográfica e tarefas com tempo registado",
      faq: [
        { q: "O que devo fotografar durante a remodelação da casa de banho?", a: "Tudo o que os azulejos vão cobrir: as tubagens de água e de esgoto, a impermeabilização, o ralo do chão e a eletricidade perto do chuveiro. Essas fotografias provam o que estava lá se aparecer uma infiltração." },
        { q: "Posso guardar o número de lote dos azulejos na app?", a: "Sim. Acrescente os azulejos como artigo e escreva a designação, a cor e o número de lote na nota. Vai precisar disso se um azulejo partir e tiver de comprar mais." },
        { q: "O Home Stories é gratuito para uma casa de banho?", a: "Sim. Projetos, artigos, fotografias, notas, documentos e tarefas são grátis e sem limite. Pro é uma compra única opcional para o gráfico, os lembretes, a exportação PDF, a sincronização iCloud e a partilha." },
      ],
      howToName: "Como configurar uma remodelação de casa de banho no Home Stories",
    },
    {
      slug: "fixer-upper",
      label: "Casa para recuperar",
      h1: "Comprou uma casa para recuperar? Avance projeto a projeto",
      metaTitle: "Casa para recuperar – obras passo a passo | Home Stories",
      metaDescription:
        "Recupere uma casa enquanto vive nela: fotografias de cada divisão no primeiro dia, primeiro o telhado e a humidade, depois um orçamento por divisão.",
      imageAlt: "Uma divisão vazia numa casa antiga recém-comprada, com luz da manhã, paredes nuas e uma única caixa de mudanças",
      intro: [
        "Uma casa para recuperar não é uma só obra. São muitas obras pequenas, ao longo de anos, enquanto vive nela. A ordem importa: primeiro o telhado, a humidade e o aquecimento, depois as divisões mais bonitas.",
        "Se fez uma vistoria antes da compra, guarde o relatório como documento e transforme cada defeito num projeto. No Home Stories cada obra tem o seu projeto, com orçamento e fotografias próprios.",
        "Edifícios antigos podem ter amianto, como telhas de fibrocimento e tubos. Peça para o avaliar antes de mandar demolir e guarde o relatório no projeto.",
      ],
      track: [
        { title: "O retrato do primeiro dia", body: "Fotografe cada divisão antes de tirar as caixas. Assim vê sempre em que estado comprou a casa." },
        { title: "Urgente, ou pode esperar", body: "Um projeto para o trabalho urgente, projetos à parte para as divisões que podem esperar." },
        { title: "O que está dentro das paredes", body: "Quando um profissional abrir uma parede ou um soalho, fotografe o que lá está e registe o custo novo como artigo." },
        { title: "Anos de recibos", body: "Cada reparação e melhoria com o recibo, no projeto a que pertence. É útil se um dia vender a casa." },
      ],
      steps: [
        "Crie um projeto \"Primeiro dia\" e fotografe cada divisão.",
        "Guarde o relatório da vistoria como documento.",
        "Crie um projeto \"Urgente\" para telhado, humidade, eletricidade e aquecimento.",
        "Crie um projeto por divisão para o trabalho que pode esperar.",
        "Registe cada surpresa como artigo com fotografia.",
      ],
      screenshotAlt: "Lista de projetos no Home Stories, cada projeto com o seu orçamento",
      faq: [
        { q: "Por onde começo numa casa para recuperar?", a: "Pelo que é perigoso ou deixa a água entrar: infiltrações, eletricidade, aquecimento e telhado. A decoração fica para depois." },
        { q: "Cada divisão deve ter o seu projeto?", a: "Sim, se as divisões forem trabalhadas em alturas diferentes. Assim cada projeto tem o seu orçamento, as suas tarefas e a sua cronologia fotográfica." },
        { q: "Consigo guardar anos de registos da renovação?", a: "Sim. As cópias locais e a exportação completa dos dados são grátis. A sincronização iCloud (Pro) mantém também os projetos nos seus outros dispositivos." },
      ],
      howToName: "Como organizar a recuperação de uma casa no Home Stories",
    },
    {
      slug: "home-repairs-and-maintenance",
      label: "Manutenção da casa",
      h1: "Um registo de reparações e manutenção da sua casa",
      metaTitle: "Manutenção da casa – registo no iPhone | Home Stories",
      metaDescription:
        "Registe cada reparação e manutenção da casa: o que foi feito, por quem, quanto custou e quando volta a ser preciso. Com fotografias e faturas.",
      imageAlt: "A porta de entrada de uma casa rebocada, com uma escada de madeira encostada à parede, uma caixa de ferramentas e luvas no passeio",
      intro: [
        "Toda a casa junta uma longa lista de pequenos trabalhos: uma torneira a pingar, as caleiras, a manutenção do aquecimento, uma porta que emperra. Cada um é pequeno, mas somados são uma fatia grande do que a casa custa por ano.",
        "No Home Stories cria um projeto de manutenção para a casa, com cada reparação como tarefa e cada despesa como artigo. Se algo voltar a avariar, vê quem o reparou da última vez e quanto pagou.",
      ],
      track: [
        { title: "Cada trabalho como tarefa", body: "O que há para fazer, com uma data. Os trabalhos feitos ficam no registo." },
        { title: "Quem fez o quê", body: "Uma nota com o nome e o contacto do profissional, na tarefa que ele fez." },
        { title: "O que se repete", body: "Manutenção do aquecimento, limpeza das caleiras, teste dos detetores de fumo. Ao terminar um, crie já a tarefa do próximo." },
        { title: "Custos do ano", body: "Cada reparação como artigo, para ter o total anual à mão quando fizer o orçamento do ano seguinte." },
      ],
      steps: [
        "Crie um projeto \"Manutenção\" para a casa.",
        "Acrescente cada reparação ou manutenção como tarefa com data.",
        "Registe o custo como artigo.",
        "Guarde a fatura como documento e o profissional numa nota.",
      ],
      screenshotAlt: "Lista de tarefas no Home Stories com prazos e tempo registado",
      faq: [
        { q: "Como faço um plano de manutenção para a minha casa?", a: "Crie um projeto para a casa. Registe a manutenção fixa como tarefas com data, como o aquecimento, as caleiras e os detetores de fumo, e cada reparação com o seu preço como artigo. Guarde a fatura como documento." },
        { q: "A app lembra-me a próxima manutenção?", a: "As tarefas com prazo são grátis. Os lembretes dessas tarefas fazem parte da compra única opcional Pro." },
        { q: "Vejo o que vem a seguir sem abrir a app?", a: "Sim. Os widgets gratuitos do ecrã principal mostram o progresso do orçamento e o que vem a seguir." },
      ],
      howToName: "Como criar um registo de manutenção da casa no Home Stories",
    },
    {
      slug: "renovating-with-a-partner",
      label: "Renovar a dois",
      h1: "Renovar a dois, a partir de um projeto partilhado",
      metaTitle: "Renovar a dois – app para casais | Home Stories",
      metaDescription:
        "Partilhe um projeto de renovação com o parceiro ou a família (Pro): o mesmo orçamento, tarefas, artigos e fotografias em cada iPhone e iPad, via iCloud.",
      imageAlt: "Uma mulher numa divisão a meio de obras, a olhar para apontamentos pregados na parede nua",
      intro: [
        "A maioria das discussões durante uma renovação é sobre dinheiro que ninguém anotou e decisões de que o outro não sabia nada. Um projeto partilhado evita muitas.",
        "Com o Pro, partilha um projeto no Home Stories com o parceiro ou a família. Os dois veem o mesmo orçamento, as mesmas tarefas, artigos e fotografias, e as alterações chegam ao outro telemóvel via iCloud.",
      ],
      track: [
        { title: "Um orçamento", body: "Os dois registam o que pagam. O total acumulado está certo, mesmo depois de um sábado na loja de bricolage." },
        { title: "Quem faz o quê", body: "Tarefas com data, para a lista ficar clara para os dois." },
        { title: "As escolhas num só lugar", body: "Os dois partilham produtos do Safari para o projeto e decidem juntos, com o preço ao lado." },
        { title: "O vosso iCloud", body: "A partilha funciona via iCloud. Não há conta nenhuma nem servidor nosso no meio." },
      ],
      steps: [
        "Criem o projeto e definam o orçamento em conjunto.",
        "Atualizem para o Pro (uma compra, partilha familiar incluída).",
        "Partilhem o projeto com o parceiro.",
        "Cada um acrescenta artigos, pagamentos e fotografias ao longo do caminho.",
      ],
      screenshotAlt: "Lista de tarefas no Home Stories com prazos e tempo registado",
      faq: [
        { q: "O meu parceiro e eu podemos usar o mesmo projeto de renovação?", a: "Sim, com o Pro. A partilha do projeto permite convidar um parceiro ou um familiar, e todos veem as mesmas tarefas, artigos e fotografias via iCloud." },
        { q: "Temos de comprar os dois o Pro?", a: "O Pro é uma compra única com partilha familiar incluída, por isso também fica com quem estiver no seu grupo de partilha familiar da Apple." },
        { q: "A partilha precisa de conta?", a: "Não. Não existe conta do Home Stories. A partilha e a sincronização funcionam através do vosso iCloud." },
      ],
      howToName: "Como partilhar um projeto de renovação com o parceiro no Home Stories",
    },
  ],
};

export default pt;