/**
 * Italian calculator forms and the native Italian calculator pages under
 * /it/calcolatori/ (#194). Written for Italian searches («calcolo pavimento»,
 * «quanta pittura serve»), not translated from the English pages. Every
 * figure stated as a fact has its source under `sources`; prices were read on
 * 2026-12-13. Decimal comma, € after the amount («19,90 €»), metric only.
 */
import type { ToolLocale, LocalToolPage } from "./types";

const contingencyPresets = [
  { value: 15, label: "15%: casa recente, solo finiture" },
  { value: 20, label: "20%: casa più vecchia, o pareti e pavimenti da aprire" },
  { value: 25, label: "25%: prima del 1940, o struttura incerta" },
];

const flooringPage: LocalToolPage = {
  lang: "it",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/it/calcolatori/calcolo-pavimento/",
  keyword: "calcolo pavimento",
  keywordNote:
    "Ricerca del 2026-12-13: per «calcolo pavimento» compaiono calcolatori e guide italiane (Omni Calculator «Calcolatore per Pavimentazioni», BuildSums «Calcolo pavimento — confezioni, sottopavimento e battiscopa», la guida Leroy Merlin sulle piastrelle, Ceramishop, ManoMano). Varianti vicine con gli stessi risultati: «calcolo parquet», «quanti pacchi di laminato» (Leroy Merlin ha il calcolatore «Calcola la quantità di parquet», poi quantoserve.it, calcoloesatto.it, Onlywood) e «calcolo mq pavimento». La ricerca mescola piastrelle e laminato, quindi la pagina vale per tutto ciò che si vende a m² per confezione o per scatola. Volumi di ricerca non verificati.",
  label: "Calcolo pavimento",
  h1: "Calcolo pavimento: quante confezioni di laminato, parquet o piastrelle",
  metaTitle: "Calcolo pavimento: confezioni con lo sfrido",
  metaDescription:
    "Calcola i m² del pavimento, aggiungi lo sfrido e scopri quante confezioni di laminato, parquet, SPC o scatole di piastrelle comprare. Formula ed esempio.",
  summary: "Metri quadri, sfrido e m² per confezione: quante confezioni o scatole comprare.",
  imageAlt:
    "Una stanza in cui si sta posando un pavimento in legno chiaro, con le confezioni di listoni impilate a terra e un telo di materassino steso",
  intro: [
    "Il calcolo del pavimento si fa in tre passaggi: misuri i metri quadri, aggiungi una percentuale di sfrido e dividi per i m² contenuti in una confezione, arrotondando sempre per eccesso. Un soggiorno di 4,5 × 4 m con 3 m² di corridoio fa 21 m²; con il 10% di sfrido diventano 23,1 m² e, con confezioni da 2,13 m², servono 11 confezioni.",
    "Il metodo è lo stesso per laminato, parquet prefinito, SPC e piastrelle, perché su ogni confezione o scatola è scritto quanti m² copre. Cambia solo lo sfrido: dipende dal materiale, dal tipo di posa e dalla forma della stanza, e lo decidi tu nel modulo.",
  ],
  formula: [
    "superficie = lunghezza × larghezza + superficie extra",
    "superficie con sfrido = superficie × (1 + sfrido % ÷ 100)",
    "confezioni = superficie con sfrido ÷ m² per confezione, arrotondato per eccesso",
  ],
  assumptions: [
    {
      title: "I m² per confezione sono quelli del produttore",
      body: "Leggili sulla confezione, sulla scatola o sulla scheda prodotto. Il valore di partenza, 2,13 m², è quello di un laminato da 8 mm in vendita online (vedi le fonti): cambia molto da una linea all'altra.",
    },
    {
      title: "Lo sfrido è una scelta",
      body: "Il 10% di partenza è il margine generale indicato da Onlywood per parquet e laminato. Per la posa dritta in una stanza regolare può bastare meno; per diagonale, spina di pesce, grandi formati o stanze piene di angoli serve di più.",
    },
    {
      title: "La stanza è fatta di rettangoli",
      body: "Una stanza a L o con una nicchia si divide in rettangoli: il più grande va in lunghezza e larghezza, gli altri si sommano come superficie extra.",
    },
    {
      title: "Materassino, battiscopa e soglie sono a parte",
      body: "Il materassino si vende a m² e si calcola sulla superficie senza sfrido; battiscopa e profili si contano in metri lineari.",
    },
  ],
  sources: [
    {
      label: "Onlywood, quanto parquet o laminato comprare: sfrido di circa il 5% per la posa dritta in stanze regolari, 8–10% con molti angoli o nicchie, 10–15% in diagonale o a spina di pesce; margine generale del 10%",
      url: "https://www.onlywood.it/quanto-parquet-laminato-per-coprire-una-superficie/",
    },
    {
      label: "TopStock, sfrido delle piastrelle: 5–10% per la posa dritta, circa 15% in diagonale o a spina di pesce, fino al 20% per ambienti irregolari o grandi formati",
      url: "https://topstock.it/sfrido-nelle-piastrelle/",
    },
    {
      label: "Pavipro, lo sfrido in edilizia: esempio con 50 m² + 10% di sfrido = 55 m², scatole da 1,44 m², 39 confezioni pari a 56,16 m²",
      url: "https://www.pavipro.it/consigli-d-uso/lo-sfrido-in-edilizia-vediamo-cose-e-come-calcolarlo",
    },
    {
      label: "Bricomarket, pavimenti laminati (letto il 13/12/2026): laminato Rovere Beige Niagara AC4 8 mm da 2,13 m² a 19,90 € a confezione; laminato Rovere Ghiaccio AC3 7 mm da 2,39 m²; pavimento SPC 5 mm da 1,767 m² a 34,90 €",
      url: "https://www.bricomarket.it/edilizia/pavimenti-e-rivestimenti/pavimenti-laminati",
    },
  ],
  explainer: [
    {
      heading: "Come misurare il pavimento",
      body: [
        "Misura la stanza da muro a muro nei punti più lunghi e più larghi. I muri delle case raramente sono perfettamente dritti, e prendere la misura maggiore ti tiene dalla parte giusta.",
        "Se la stanza non è un rettangolo, dividila: una stanza a L sono due rettangoli, un soggiorno con il corridoio è un rettangolo più il corridoio. Inserisci il rettangolo più grande come lunghezza e larghezza e la somma degli altri come superficie extra. Conta anche il vano porta e i ripostigli, se il nuovo pavimento ci entra.",
        "Lavora in metri e in m², come sono indicate le confezioni. Un errore nel convertire da centimetri a metri è la causa più comune di un ordine sbagliato: 450 cm sono 4,5 m, non 45.",
      ],
    },
    {
      heading: "Esempio di calcolo",
      body: [
        "Un soggiorno di 4,5 × 4 m fa 18 m². Il laminato continua nel corridoio, che misura 3 m², quindi la superficie da posare è 21 m².",
        "Con il 10% di sfrido: 21 × 1,10 = 23,1 m². Le confezioni del laminato scelto coprono 2,13 m² ciascuna: 23,1 ÷ 2,13 = 10,85, quindi 11 confezioni. Coprono 23,43 m², cioè 2,43 m² oltre il pavimento: gli sfridi dei tagli più qualche listone di scorta.",
        "Al prezzo che Bricomarket indicava il 13/12/2026 per quel laminato, 19,90 € a confezione (circa 9,34 € al m²), 11 confezioni costano 218,90 €, materassino e battiscopa esclusi.",
      ],
    },
    {
      heading: "Quanto sfrido calcolare",
      body: [
        "Lo sfrido è il materiale che tagli e non riesci a riutilizzare. Nella posa dritta di laminato e parquet il pezzo avanzato a fine fila spesso inizia la fila successiva, quindi si perde poco: Onlywood indica circa il 5% in stanze regolari e l'8–10% con molti angoli o nicchie. In diagonale o a spina di pesce ogni listone si taglia contro il muro, e lo stesso Onlywood sale al 10–15%.",
        "Per le piastrelle TopStock indica il 5–10% per la posa dritta, circa il 15% per diagonale e spina di pesce e fino al 20% per ambienti irregolari o grandi formati. Le scatole di piastrelle riportano i m² per scatola, quindi il calcolo è lo stesso: con 21 m², il 10% di sfrido e scatole da 1,44 m² servono 23,1 ÷ 1,44 = 16,04, cioè 17 scatole.",
        "Se il posatore ti indica una percentuale per la posa che hai scelto, usa la sua.",
      ],
    },
    {
      heading: "Prima di ordinare",
      body: [
        "Controlla i m² per confezione della linea esatta che vuoi: cambiano anche tra prodotti dello stesso negozio. Nell'elenco di Bricomarket un laminato da 8 mm sta in confezioni da 2,13 m², un pavimento SPC da 5 mm in confezioni da 1,767 m².",
        "Ordina tutte le confezioni insieme, così arrivano dallo stesso lotto, e tieni almeno una confezione chiusa per le riparazioni future. Materassino, battiscopa, soglie e profili si comprano a parte.",
      ],
    },
  ],
  faq: [
    {
      q: "Come si calcolano i metri quadri di un pavimento?",
      a: "Moltiplica la lunghezza per la larghezza della stanza, in metri. Una stanza di 4,5 × 4 m fa 18 m². Se la stanza ha una forma irregolare, dividila in rettangoli e somma i metri quadri di ciascuno.",
    },
    {
      q: "Quanto sfrido calcolare per il laminato o il parquet?",
      a: "Dipende dalla posa. Onlywood indica circa il 5% per la posa dritta in una stanza regolare, l'8–10% con molti angoli o nicchie e il 10–15% per diagonale e spina di pesce. Il modulo parte dal 10%, il margine generale indicato dalla stessa guida.",
    },
    {
      q: "E per le piastrelle?",
      a: "Le piastrelle di solito richiedono più sfrido: TopStock indica il 5–10% per la posa dritta, circa il 15% per diagonale o spina di pesce e fino al 20% per stanze irregolari o grandi formati. Inserisci nel campo dei m² per confezione i m² per scatola scritti sulla scatola.",
    },
    {
      q: "Quanti metri quadri ci sono in una confezione di laminato?",
      a: "Dipende dal prodotto. Nell'elenco di Bricomarket del 13/12/2026 un laminato da 8 mm è in confezioni da 2,13 m² e uno da 7 mm da 2,39 m². Il dato è sempre stampato sulla confezione e nella scheda prodotto.",
    },
    {
      q: "Perché il risultato è arrotondato per eccesso?",
      a: "Le confezioni si vendono intere. Se il calcolo dà 10,85 confezioni ne compri 11: con 10 resteresti senza materiale per l'ultimo pezzo di pavimento.",
    },
    {
      q: "Come faccio con una stanza a L?",
      a: "Dividila in due rettangoli. Inserisci il più grande come lunghezza e larghezza e i metri quadri dell'altro nel campo della superficie extra.",
    },
    {
      q: "Devo contare anche la superficie sotto i mobili?",
      a: "Conta tutto ciò che il nuovo pavimento coprirà. Sotto i mobili che si spostano il pavimento passa, quindi va contato; dentro un ripostiglio o un mobile fisso solo se hai deciso di posarlo anche lì.",
    },
    {
      q: "Conviene tenere le confezioni avanzate?",
      a: "Sì, almeno una confezione chiusa. Per il parquet di stock o di fine serie Onlywood consiglia di comprarne una in più, e TopStock consiglia di tenere qualche piastrella di scorta, perché finito il lotto le stesse piastrelle non si riordinano. Per sostituire un pezzo rovinato serve materiale dello stesso lotto.",
    },
  ],
  appNote:
    "In Home Stories il pavimento che scegli diventa una voce con prezzo e foto nel progetto, così il costo si somma al resto dei lavori, e il confronto fra foto prima e dopo mostra la stanza finita.",
  values: { length: 4.5, width: 4, extraArea: 3, wastePct: 10, packCoverage: 2.13 },
  published: "2026-12-13",
};

const paintPage: LocalToolPage = {
  lang: "it",
  tool: "paint-calculator",
  calc: "paint",
  path: "/it/calcolatori/calcolo-pittura-pareti/",
  keyword: "quanta pittura serve",
  keywordNote:
    "Ricerca del 2026-12-13: per «quanta pittura serve» e «quanta pittura serve per una stanza» si posizionano Leroy Merlin («Come calcolare quanta pittura serve per una stanza»), Dulux Italia («Quanta vernice mi serve»), Limshop, Euroferroma, Bricoworld e Il portale dell'imbianchino. La variante «calcolo pittura pareti» (con «calcolo litri pittura») porta a calcolatori come calcoloesatto.it, calcolasubito.it e BuildoCalc: per questo la URL usa calcolo-pittura-pareti e il titolo unisce le due forme. Volumi di ricerca non verificati.",
  label: "Calcolo pittura pareti",
  h1: "Quanta pittura serve? Calcolo della pittura per le pareti",
  metaTitle: "Quanta pittura serve? Calcolo litri per stanza",
  metaDescription:
    "Calcola quanta pittura serve per pareti e soffitto: misure della stanza, porte e finestre, numero di mani e resa al litro. Litri e secchi da comprare.",
  summary: "Pareti e soffitto, mani e resa al litro trasformati in litri di pittura e secchi da comprare.",
  imageAlt:
    "Un soggiorno vuoto in fase di tinteggiatura, con secchi di pittura, una vaschetta con il rullo e un telo a terra, e una parete già verde chiaro",
  intro: [
    "Per sapere quanta pittura serve: metri quadri da pitturare × numero di mani ÷ resa al litro. Una camera di 4 × 3,5 m con il soffitto a 2,70 m ha 40,5 m² di pareti; tolti 3,5 m² di porta e finestra restano 37 m², che a due mani con una resa di 10 m² al litro richiedono 7,4 litri: due secchi da 4 litri.",
    "La resa è il numero che cambia di più. Il produttore la indica per mano (o per strato) sulla scheda tecnica, misurata su un fondo liscio e preparato; un intonaco nuovo o molto assorbente ne consuma di più. Inserisci quella del prodotto che compri.",
  ],
  formula: [
    "pareti = 2 × (lunghezza + larghezza) × altezza − porte e finestre",
    "superficie da pitturare = pareti + soffitto (lunghezza × larghezza, se selezionato)",
    "litri = superficie da pitturare × numero di mani ÷ resa per mano",
    "secchi = litri ÷ litri per secchio, arrotondato per eccesso",
  ],
  assumptions: [
    {
      title: "La resa è per mano ed è un intervallo",
      body: "La scheda tecnica di San Marco Maestro Plus indica 10–13 m²/l per strato, quella di Weberpaint Protect 9–11 m²/l. Il valore di partenza, 10 m²/l, sta in entrambi gli intervalli, verso la parte prudente. Su fondi ruvidi o assorbenti la resa reale è più bassa.",
    },
    {
      title: "L'altezza di partenza è 2,70 m",
      body: "È l'altezza minima interna dei locali di abitazione fissata dal DM Sanità del 5 luglio 1975 (2,40 m per corridoi, bagni e ripostigli). Molte case hanno soffitti più alti, soprattutto quelle d'epoca: misura la tua.",
    },
    {
      title: "Il fissativo non è compreso",
      body: "Su intonaco nuovo, cartongesso o pareti che sfarinano si stende prima un fissativo o un isolante. Ha una resa diversa: rifai il calcolo con la sua resa e una mano.",
    },
    {
      title: "La stanza è un rettangolo",
      body: "Per una stanza a L, un sottotetto o una scala calcola ogni parte come un rettangolo a sé e somma i risultati.",
    },
  ],
  sources: [
    {
      label: "Scheda tecnica San Marco Maestro Plus (v. 2020-03-06): resa indicativa 10–13 m²/l per strato su supporti lisci e mediamente assorbenti, almeno 2 strati, diluizione con acqua al 15–20% a rullo",
      url: "https://ediltermika.biz/index.php?controller=attachment&id_attachment=624",
    },
    {
      label: "FVL Edilizia, San Marco Maestro Plus: secchio da 4 o 14 litri, resa 10–13 m²/l per strato, 2 strati",
      url: "https://www.fvledilizia.it/pitture-per-interni/43-idropittura-san-marco-maestro-plus-bianco-secchio-da-4-14-lt.html",
    },
    {
      label: "Pittureonline, San Marco Maestro Plus da 14 litri (letto il 13/12/2026): 55,27 € tasse incluse",
      url: "https://pittureonline.it/traspiranti/940-idropittura-traspirante-supercoprente-per-interni-san-marco-maestro-plus.html",
    },
    {
      label: "Heycasa, Weberpaint Protect (letto il 13/12/2026): formati da 4 e 14 litri, resa 9–11 m²/l per strato (36–44 m² il 4 litri, 126–154 m² il 14 litri), almeno 2 strati; 32,65 € IVA inclusa il formato da 4 litri",
      url: "https://heycasa.it/pitture-per-interni/55938-idropittura-traspirante-per-interno-weberpaint-defence-bianco-lt-4.html",
    },
    {
      label: "DM Sanità 5 luglio 1975, art. 1–2: altezza minima interna dei locali di abitazione 2,70 m (2,40 m per corridoi, disimpegni, bagni e ripostigli); camera da letto per due persone di almeno 14 m²",
      url: "https://www.lavoripubblici.it/documenti2022/lvpb2/dm-05071975.pdf",
    },
  ],
  explainer: [
    {
      heading: "Come misurare le pareti",
      body: [
        "Misura lunghezza e larghezza del pavimento da muro a muro e l'altezza dal pavimento al soffitto. Basta un metro steso lungo il battiscopa: non serve spostare i mobili al centimetro.",
        "Poi misura porte e finestre, larghezza × altezza, e somma i risultati. Una porta da 80 × 210 cm fa 1,68 m², una finestra da 120 × 150 cm fa 1,80 m²: insieme 3,48 m², che puoi arrotondare a 3,5. Se non hai voglia di misurarle, lascia zero: comprerai un po' di pittura in più, non in meno.",
      ],
    },
    {
      heading: "Esempio di calcolo",
      body: [
        "Una camera matrimoniale di 4 × 3,5 m (14 m², la superficie minima che il DM del 1975 chiede per una camera da letto per due persone) con il soffitto a 2,70 m ha 2 × (4 + 3,5) × 2,70 = 40,5 m² di pareti. Tolti 3,5 m² di porta e finestra restano 37 m².",
        "A due mani con una resa di 10 m² al litro: 37 × 2 ÷ 10 = 7,4 litri, cioè due secchi da 4 litri. Se pitturi anche il soffitto aggiungi 4 × 3,5 = 14 m²: la superficie sale a 51 m² e la pittura a 10,2 litri, tre secchi da 4 litri o uno da 14.",
        "Per i soldi: il 13/12/2026 un secchio da 14 litri di San Marco Maestro Plus costava 55,27 € (circa 3,95 € al litro) e un secchio da 4 litri di Weberpaint Protect 32,65 € (circa 8,16 € al litro). Sono prodotti diversi, ma mostrano che con più di 8 litri conviene confrontare anche il formato grande.",
      ],
    },
    {
      heading: "Resa e numero di mani",
      body: [
        "La resa scritta sulla scheda tecnica vale per una mano su un fondo liscio e mediamente assorbente: San Marco lo scrive esplicitamente e consiglia di verificare la resa reale con una prova sul proprio muro. Intonaco nuovo, stuccature e cartongesso assorbono di più la prima mano, ed è per questo che si stende prima un fissativo.",
        "Entrambe le schede delle fonti chiedono almeno due strati. Un cambio di colore deciso, soprattutto chiaro su scuro, può richiederne un terzo: metti 3 nel campo delle mani e confronta.",
      ],
    },
    {
      heading: "Prima di comprare",
      body: [
        "Controlla resa, diluizione e tempi di sovraverniciatura del prodotto che scegli, non di altri della stessa marca. Per una pittura colorata compra tutti i secchi insieme, dallo stesso lotto di tintometro, e scrivi il codice colore e la stanza sul coperchio del secchio che avanza: servirà per i ritocchi.",
      ],
    },
  ],
  faq: [
    {
      q: "Come si calcolano i metri quadri delle pareti da imbiancare?",
      a: "Somma lunghezza e larghezza della stanza, moltiplica per due e poi per l'altezza. Infine togli porte e finestre. Una stanza di 4 × 3,5 m alta 2,70 m ha 40,5 m² di pareti prima di togliere le aperture.",
    },
    {
      q: "Quante mani di pittura bisogna dare?",
      a: "Di norma due: le schede tecniche di San Marco Maestro Plus e Weberpaint Protect indicano almeno 2 strati. Su un colore molto diverso o su un fondo assorbente può servirne una terza.",
    },
    {
      q: "Quanti metri quadri si fanno con un litro di pittura?",
      a: "Dipende dal prodotto e dal muro. Le due idropitture delle fonti dichiarano 10–13 m² e 9–11 m² per litro e per mano, su un fondo liscio. A due mani un litro copre quindi circa la metà della superficie.",
    },
    {
      q: "Quanti metri quadri si fanno con un secchio da 14 litri?",
      a: "Con la resa della scheda tecnica di Maestro Plus, 10–13 m²/l per strato, 14 litri fanno da 140 a 182 m² per una mano, cioè da 70 a 91 m² di parete a due mani. Weberpaint Protect dichiara 126–154 m² per strato per il suo secchio da 14 litri.",
    },
    {
      q: "Quanta pittura serve per 100 m² di pareti?",
      a: "A due mani: 100 × 2 ÷ resa. Con 10 m² al litro sono 20 litri, con 13 m² al litro circa 15,4 litri. Inserisci la resa del tuo prodotto nel modulo per il numero esatto.",
    },
    {
      q: "Porte e finestre vanno tolte dal calcolo?",
      a: "Sì, se vuoi un calcolo preciso: misura larghezza × altezza di ognuna e inserisci il totale. Se le lasci, il calcolo resta dalla parte sicura e ti avanza un po' di pittura.",
    },
    {
      q: "La pittura si diluisce? Cambia il calcolo?",
      a: "Le idropitture si diluiscono con acqua secondo la scheda tecnica: per Maestro Plus 15–20% a rullo e 30–40% a pennello. La resa indicata dal produttore è quella da usare nel calcolo; segui la sua diluizione per ottenerla.",
    },
    {
      q: "Quanta pittura serve solo per il soffitto?",
      a: "Metti l'altezza a zero e seleziona il soffitto. Un soffitto di 4 × 3,5 m fa 14 m²: a due mani con 10 m² al litro servono 2,8 litri.",
    },
  ],
  appNote:
    "Home Stories tiene una nota con il codice colore di ogni stanza, e ogni secchio che compri può diventare una voce con il suo prezzo, così la spesa per la tinteggiatura si somma mentre fai acquisti.",
  values: { length: 4, width: 3.5, height: 2.7, openings: 3.5, coats: 2, coverage: 10, tinSize: 4 },
  published: "2026-12-13",
};

export const it: ToolLocale = {
  lang: "it",
  ui: {
    numberLocale: "it-IT",
    units: "Unità",
    metric: "Metrico (m, cm, L)",
    imperial: "Imperiale (ft, in, US gal)",
    result: "Risultato",
    reset: "Torna ai valori iniziali",
    invalid: "Scrivi in ogni campo un numero uguale o maggiore di zero.",
    zero: "Resa, misura della piastrella, piastrelle per scatola e m² per confezione devono essere maggiori di zero.",
    presets: "Scelte rapide per {label}",
    rangeSep: " – ",
  },
  forms: {
    budget: {
      label: "Budget con margine per imprevisti",
      legends: ["Le spese che conosci già", "Margine per gli imprevisti"],
      fields: {
        materials: { label: "Materiali e arredi", hint: "Cucina, piastrelle, sanitari, pavimento, pittura." },
        labour: { label: "Manodopera", hint: "I preventivi dell'impresa e degli artigiani." },
        fees: { label: "Pratiche, progettazione e oneri", hint: "Architetto o geometra, ingegnere, pratiche edilizie." },
        other: { label: "Tutto il resto", hint: "Cassone, smaltimento, deposito, una cucina provvisoria." },
        contingencyPct: { label: "Margine", hint: "In percentuale sul totale delle voci sopra.", presets: contingencyPresets },
      },
      outputs: { subtotal: "Totale prima del margine", contingency: "Margine", total: "Budget totale" },
    },
    paint: {
      label: "Pittura per una stanza",
      legends: ["La stanza", "La pittura"],
      fields: {
        length: { label: "Lunghezza della stanza" },
        width: { label: "Larghezza della stanza" },
        height: { label: "Altezza delle pareti" },
        openings: { label: "Porte e finestre da togliere", hint: "La loro superficie totale. Lascia zero per stare sul sicuro." },
        includeCeiling: { label: "Pitturo anche il soffitto" },
        coats: { label: "Numero di mani", suffix: "mani" },
        coverage: { label: "Resa per mano", hint: "È sulla scheda tecnica o sul secchio, in m² per litro." },
        tinSize: {
          label: "Litri per secchio",
          metric: 4,
          presets: [
            { value: 4, label: "4 L" },
            { value: 14, label: "14 L" },
          ],
        },
      },
      outputs: { walls: "Pareti da pitturare", ceiling: "Soffitto (se selezionato)", litres: "Pittura necessaria", tins: "Secchi da comprare" },
    },
    tile: {
      label: "Piastrelle per pavimento o parete",
      legends: ["La superficie", "Le piastrelle"],
      fields: {
        length: { label: "Lunghezza" },
        width: { label: "Larghezza (o altezza, per una parete)" },
        extraArea: { label: "Superficie extra", hint: "Una nicchia o il secondo lato di una stanza a L." },
        tileLength: { label: "Lunghezza della piastrella" },
        tileWidth: { label: "Larghezza della piastrella" },
        wastePct: { label: "Sfrido", suffix: "%", hint: "Aumentalo per la posa in diagonale e i grandi formati." },
        tilesPerBox: { label: "Piastrelle per scatola", suffix: "pz" },
      },
      outputs: { area: "Superficie", areaWithWaste: "Superficie con sfrido", tiles: "Piastrelle", boxes: "Scatole", tilesBought: "Piastrelle nelle scatole" },
    },
    flooring: {
      label: "Pavimento in confezioni",
      legends: ["Il pavimento", "Il materiale"],
      fields: {
        length: { label: "Lunghezza della stanza" },
        width: { label: "Larghezza della stanza" },
        extraArea: { label: "Superficie extra", hint: "Un corridoio, una nicchia o un ripostiglio, misurati a parte." },
        wastePct: { label: "Sfrido", suffix: "%", hint: "Aumentalo per diagonale, spina di pesce e stanze con molti angoli." },
        packCoverage: { label: "m² per confezione", hint: "È scritto sulla confezione, sulla scatola o sulla scheda prodotto." },
      },
      outputs: {
        area: "Superficie del pavimento",
        areaWithWaste: "Superficie con sfrido",
        packs: "Confezioni",
        areaBought: "Le confezioni coprono",
        spare: "Avanzo",
      },
    },
    cost: {
      label: "Stima dei costi",
      legends: ["La stanza", "Prezzo al m²", "Margine per gli imprevisti"],
      fields: {
        area: { label: "Superficie del pavimento", hint: "I metri quadri della stanza da ristrutturare." },
        priceLow: { label: "Prezzo basso", hint: "Il valore più economico dell'intervallo." },
        priceHigh: { label: "Prezzo alto", hint: "Il valore più caro." },
        contingencyPct: { label: "Margine", hint: "Si aggiunge a entrambi gli estremi dell'intervallo.", presets: contingencyPresets },
      },
      outputs: { baseLow: "Costo prima del margine", contingencyLow: "Margine", totalLow: "Stima totale" },
    },
  },
  page: {
    home: "Home",
    hub: "Calcolatori",
    breadcrumb: "Percorso di navigazione",
    toCalculator: "Vai al calcolatore",
    formula: "La formula",
    formulaNote: "Il calcolo avviene nel tuo browser: nessun dato viene inviato o salvato.",
    assumptions: "Ipotesi che puoi cambiare",
    sources: "Fonti",
    faq: "Domande frequenti",
    otherCalculators: "Altri calcolatori",
    moreInEnglish: "Altri calcolatori in inglese",
    ctaHeading: "Tieni insieme i lavori di casa",
    ctaBody:
      "Home Stories è gratuita su iPhone e iPad e non serve un account. Pro è un acquisto facoltativo, da pagare una volta sola.",
    ctaButton: "Scarica Home Stories",
  },
  hub: {
    path: "/it/calcolatori/",
    h1: "Calcolatori per i lavori di casa",
    metaTitle: "Calcolatori per i lavori di casa: pavimento e pittura",
    metaDescription:
      "Calcolatori gratuiti per i lavori di casa: quante confezioni di pavimento e quanta pittura servono, con la formula, un esempio e le fonti.",
    intro: [
      "Due calcolatori per le domande che arrivano prima di ogni acquisto: quante confezioni di pavimento ordinare e quanti litri di pittura servono per una stanza.",
      "Ogni pagina mostra la formula, un esempio di calcolo e le fonti dei valori di partenza. I valori si possono cambiare, e il calcolo resta nel tuo browser.",
    ],
    guides: {
      heading: "Guide ai costi",
      links: [
        {
          label: "Ristrutturazione bagno: costi 2026, fasi e permessi",
          path: "/it/ristrutturazione-bagno/",
          summary: "Quanto costa rifare un bagno al metro quadro, le voci del preventivo, CILA e detrazione del 50%, con il calcolatore dei costi.",
        },
        {
          label: "Ristrutturazione cucina: costi 2026, fasi e bonus mobili",
          path: "/it/ristrutturazione-cucina/",
          summary: "Quanto costa rifare la cucina, dagli impianti ai mobili, l'ordine dei lavori, il gas a norma e il bonus mobili, con il calcolatore dei costi.",
        },
      ],
    },
  },
  pages: [flooringPage, paintPage],
};
