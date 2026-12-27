import type { UseCaseLocaleFile } from "../useCases";

// Italian, informal "tu" as in the App Store. App terms follow the Italian app:
// "articolo", "attività", "nota", "documento". Rules: src/i18n/useCases.ts.
const it: UseCaseLocaleFile = {
  locale: "it",
  ui: {
    home: "Home",
    useCases: "Casi d'uso",
    trackHeading: "Di cosa tieni traccia nel progetto",
    stepsHeading: "Come lo imposti in Home Stories",
    faqHeading: "Domande frequenti",
    proNote:
      "Gratis su iPhone e iPad (iOS 17 o successivo). Nessun account, funziona offline. Pro è un acquisto una tantum facoltativo per il grafico tra budget e spesa reale, i promemoria delle attività, l'esportazione PDF, la sincronizzazione iCloud e la condivisione del progetto.",
    heroCta: "Scarica Home Stories, gratis",
    footerHeading: "Inizia il progetto oggi",
    footerBody:
      "Home Stories è un tracker per ristrutturazioni gratuito per iPhone e iPad. Budget, attività, foto, note e documenti stanno in un unico progetto, sul tuo dispositivo.",
    footerCta: "Scarica Home Stories gratis sull'App Store",
    otherHeading: "Altri casi d'uso",
    moreInEnglish: "Altri casi d'uso (in inglese)",
    readingHeading: "Per leggere (in inglese)",
  },
  hub: {
    metaTitle: "App per gestire la ristrutturazione casa | Home Stories",
    metaDescription:
      "Segui i lavori di casa su iPhone e iPad: budget, attività e foto per la cucina, il bagno, una casa da sistemare o la manutenzione.",
    h1: ["Un'app,", "tutti i lavori"],
    intro:
      "Home Stories tiene budget, attività, foto, note e documenti di un progetto in un solo posto. Un progetto può essere una cucina, un bagno, una casa da sistemare stanza per stanza, o la lunga lista di piccole riparazioni. Scegli il lavoro che hai per le mani.",
    imageAlt: "Disegni di progetto su un pannello di multistrato appoggiato a un cavalletto, con una matita, una riga e una tazza di caffè",
    englishNote:
      "Solaio, cantina, ampliamento, garage, giardino, affitti e gli altri casi d'uso sono per ora solo in inglese:",
    englishLink: "guarda tutti i casi d'uso",
  },
  entries: [
    {
      slug: "kitchen-renovation",
      label: "Cucina nuova",
      h1: "Cucina nuova: tieni traccia di budget, artigiani e foto",
      metaTitle: "Ristrutturare la cucina: budget e tempi | Home Stories",
      metaDescription:
        "Tieni traccia della cucina nuova su iPhone: budget, prezzi di elettrodomestici e piano, ordine degli artigiani, preventivi e foto prima e dopo.",
      imageAlt: "Una cucina con nuovi mobili bianchi e un piano di lavoro in pietra, il pavimento ancora da finire",
      intro: [
        "Una cucina è la ristrutturazione con più voci separate: mobili, piano di lavoro, elettrodomestici, lavello, rubinetto, piastrelle e illuminazione, più idraulico, elettricista e montatore. In Home Stories ognuna diventa un articolo con un prezzo, così il totale progressivo è sempre corretto.",
        "L'ordine pesa quanto i soldi. Acqua, scarichi e corrente devono essere pronti prima che arrivino i mobili, e il piano di lavoro si misura solo quando sono montati. Metti ogni passo come attività con una data nel progetto e vedi quale artigiano aspetta l'altro.",
        "Se scegli l'induzione, chiedi all'elettricista se l'impianto ha bisogno di un ulteriore circuito. L'elettricista e l'idraulico devono rilasciare la dichiarazione di conformità: conservala come documento nel progetto.",
      ],
      track: [
        { title: "Ogni prodotto con il suo prezzo", body: "Fotografa il lavello in showroom o condividi il forno da Safari. Prezzo, negozio e una nota finiscono sull'articolo, e l'articolo si somma al totale." },
        { title: "Manodopera separata dai materiali", body: "Segna come manodopera quello che paghi a montatore ed elettricista. Così vedi cosa pesa di più sul budget: il montaggio o i materiali." },
        { title: "Preventivo e ordine del piano", body: "Il preventivo del mobilificio, l'ordine del piano di lavoro e il documento di trasporto li tieni come documenti nel progetto." },
        { title: "L'ordine degli artigiani", body: "Smontaggio, idraulico e impianto elettrico, intonaco e pittura, mobili, misura del piano, posa del piano, paraschizzi, collegamenti. Un'attività per passo." },
        { title: "Prima e dopo", body: "Fotografa la vecchia cucina prima di smontarla. Il confronto affiancato alla fine è la foto che tutti chiedono." },
      ],
      steps: [
        "Crea un progetto \"Cucina\" con una data di inizio e il budget totale in euro.",
        "Aggiungi un articolo per ogni mobile, ogni elettrodomestico, il piano di lavoro e il rubinetto appena li scegli.",
        "Metti l'ordine degli artigiani come attività con una scadenza.",
        "Registra ogni pagamento come materiale, manodopera o impresa.",
        "Fai foto in ogni fase. La cronologia si costruisce da sé.",
      ],
      screenshotAlt: "Elenco articoli in Home Stories: ogni prodotto con il suo prezzo, sommato al totale del progetto",
      faq: [
        { q: "Posso tenere il budget di una cucina nuova su iPhone?", a: "Sì. Crea un progetto con un budget e aggiungi ogni elettrodomestico, ogni mobile e ogni rubinetto come articolo con un prezzo. Home Stories tiene il totale progressivo. L'app è gratis, funziona offline e non richiede un account." },
        { q: "Mi serve un'autorizzazione per una cucina nuova?", a: "Per sostituire una cucina di solito no. Se vuoi abbattere un muro portante per aprire la cucina, serve il calcolo di un ingegnere strutturista; chiedi al Comune o a un tecnico, come un geometra o un architetto, se serve una CILA o una SCIA. Se abiti in un condominio, chiedi anche all'amministratore. Conserva il calcolo e la risposta come documenti nel progetto." },
        { q: "Vedo quando la cucina sfora il budget?", a: "Il totale progressivo è gratis ed è sempre visibile. Il grafico tra budget e spesa reale, che mostra lo sforamento in arrivo, fa parte dell'acquisto una tantum facoltativo Pro." },
      ],
      howToName: "Come impostare un progetto cucina in Home Stories",
      guide: {
        href: "/it/ristrutturazione-cucina/",
        text: "Leggi la guida: costi per m² e l'ordine dei lavori per ristrutturare la cucina",
      },
    },
    {
      slug: "bathroom-remodel",
      label: "Ristrutturare il bagno",
      h1: "Ristrutturare il bagno: dalle demolizioni all'ultima piastrella",
      metaTitle: "Ristrutturare il bagno: budget e lavori | Home Stories",
      metaDescription:
        "Pianifica la ristrutturazione del bagno su iPhone e iPad: piastrelle, sanitari e manodopera in un budget, impermeabilizzazione e asciugatura come attività.",
      imageAlt: "Una nuova vasca bianca in un bagno in ristrutturazione, con intelaiature in legno a vista e tubi di rame nel muro",
      intro: [
        "Un bagno è uno spazio piccolo con una lunga sequenza di lavori. Demolizioni, impianti, massetto, impermeabilizzazione, tempi di asciugatura, piastrelle e montaggio vanno fatti in quest'ordine, e gran parte del costo è lavoro che non si vede più quando le piastrelle sono posate.",
        "Home Stories tiene piastrelle, sanitari e manodopera in un unico budget e l'ordine come attività. L'abitudine più importante: una foto di ogni tubo e dell'impermeabilizzazione prima che il muro si chiuda. Quella foto può servirti tra cinque anni.",
      ],
      track: [
        { title: "Foto di ciò che scompare dietro le piastrelle", body: "Impianti, impermeabilizzazione, scarico a pavimento, riscaldamento a pavimento. Scattale lo stesso giorno, così finiscono con la data nella cronologia." },
        { title: "Piastrelle al metro quadro", body: "Piastrelle, colla e fugante come articoli. Segna nome, colore e numero di lotto, così un acquisto successivo combacia." },
        { title: "Sanitari e documenti", body: "Doccia, wc e lavabo come articoli, istruzioni e certificati di garanzia come documenti." },
        { title: "Tempi di asciugatura come attività", body: "Massetto e impermeabilizzazione devono asciugare. Un'attività con una data evita che il piastrellista parta un giorno troppo presto." },
        { title: "Idraulico e piastrellista separati", body: "Segna i pagamenti per mestiere come manodopera o impresa, e alla fine sai quanto è costato ogni lavoro." },
      ],
      steps: [
        "Crea un progetto \"Bagno\" con una data di inizio e un budget.",
        "Fotografa il bagno prima di iniziare le demolizioni.",
        "Aggiungi piastrelle, sanitari e materiali come articoli con i prezzi.",
        "Metti l'ordine come attività, con i tempi di asciugatura come attività a parte.",
        "Fotografa gli impianti e l'impermeabilizzazione prima che i muri si chiudano.",
      ],
      screenshotAlt: "Schermata del progetto in Home Stories con cronologia fotografica e attività con il tempo registrato",
      faq: [
        { q: "Cosa devo fotografare durante una ristrutturazione del bagno?", a: "Tutto ciò che le piastrelle copriranno: tubi dell'acqua e degli scarichi, l'impermeabilizzazione, lo scarico a pavimento e i cavi vicino alla doccia. Quelle foto ti saranno utili se in seguito c'è una perdita." },
        { q: "Posso salvare il numero di lotto delle piastrelle nell'app?", a: "Sì. Aggiungi le piastrelle come articolo e scrivi nome, colore e numero di lotto nella nota. Ti serve se una piastrella si scheggia e devi ricomprarne." },
        { q: "Home Stories è gratis per un solo bagno?", a: "Sì. Progetti, articoli, foto, note, documenti e attività sono gratis e senza limiti. Pro è un acquisto una tantum facoltativo per il grafico, i promemoria, l'esportazione PDF, la sincronizzazione iCloud e la condivisione." },
      ],
      howToName: "Come impostare una ristrutturazione del bagno in Home Stories",
      guide: {
        href: "/it/ristrutturazione-bagno/",
        text: "Leggi la guida: costi per m² e l'ordine dei lavori per ristrutturare il bagno",
      },
    },
    {
      slug: "fixer-upper",
      label: "Casa da sistemare",
      h1: "Hai comprato una casa da sistemare? Mettila in ordine, progetto per progetto",
      metaTitle: "Ristrutturare una casa da sistemare | Home Stories",
      metaDescription:
        "Sistema una casa da riparare mentre ci vivi: foto di ogni stanza il primo giorno, prima tetto, umidità e riscaldamento, poi un budget per ogni stanza.",
      imageAlt: "Una stanza vuota di una casa datata appena comprata, alla luce del mattino, con pareti nude e un solo scatolone",
      intro: [
        "Una casa da sistemare non è una singola ristrutturazione. Sono molte, piccole, distribuite su più anni, mentre ci vivi. L'ordine conta: prima le infiltrazioni, la sicurezza e il riscaldamento, le stanze belle più tardi.",
        "Le case vecchie possono contenere amianto (eternit): fallo verificare prima di demolire, e conserva il referto nel progetto.",
      ],
      track: [
        { title: "Lo stato della casa il primo giorno", body: "Fotografa ogni stanza prima di svuotare gli scatoloni. Così vedi sempre in che stato hai comprato la casa." },
        { title: "Urgente, oppure può aspettare", body: "Un progetto per il lavoro urgente, progetti a parte per le stanze che possono aspettare." },
        { title: "Cosa c'è nei muri", body: "Se un artigiano apre un muro o un pavimento, fotografa cosa c'è dentro e aggiungi i nuovi costi come articolo." },
        { title: "Anni di scontrini", body: "Ogni riparazione e miglioramento con la ricevuta, nel progetto a cui appartiene. Utile se un giorno rivendi la casa." },
      ],
      steps: [
        "Crea un progetto \"Primo giorno\" e fotografa ogni stanza.",
        "Conserva come documenti le verifiche fatte prima dell'acquisto.",
        "Crea un progetto \"Urgente\" per tetto, umidità, impianto elettrico e riscaldamento.",
        "Crea un progetto per ogni stanza per il lavoro che può aspettare.",
        "Aggiungi ogni sorpresa come articolo con una foto.",
      ],
      screenshotAlt: "Elenco progetti in Home Stories, ogni progetto con il suo budget",
      faq: [
        { q: "Da dove comincio con una casa da sistemare?", a: "Da ciò che è pericoloso o lascia entrare acqua: infiltrazioni, impianto elettrico, riscaldamento, tetto. Il lavoro estetico viene dopo." },
        { q: "Ogni stanza deve avere un progetto suo?", a: "Sì, se le stanze si ristrutturano in momenti diversi. Ogni progetto ha così il suo budget, le sue attività e la sua cronologia fotografica." },
        { q: "Posso fare il backup di anni di dati sulla ristrutturazione?", a: "Sì. I backup locali e l'esportazione completa dei dati sono gratis. La sincronizzazione iCloud (Pro) tiene i progetti anche sugli altri tuoi dispositivi." },
      ],
      howToName: "Come impostare la sistemazione di una casa in Home Stories",
    },
    {
      slug: "home-repairs-and-maintenance",
      label: "Manutenzione della casa",
      h1: "Tieni un registro di riparazioni e manutenzione della casa",
      metaTitle: "Manutenzione della casa: app iPhone | Home Stories",
      metaDescription:
        "Tieni traccia di ogni riparazione e manutenzione: cosa è stato fatto, da chi, quanto è costato e quando rifarlo. Con foto e fatture.",
      imageAlt: "L'ingresso di una casa intonacata con una scala di legno appoggiata al muro, una cassetta degli attrezzi e guanti da lavoro sul gradino",
      intro: [
        "Ogni casa accumula una lunga lista di piccoli lavori: un rubinetto che gocciola, la grondaia, la manutenzione della caldaia, una porta che sfrega. Ognuno è piccolo, ma insieme sono una gran parte di ciò che una casa costa in un anno.",
        "In Home Stories crei un progetto di manutenzione per la casa, ogni riparazione come attività e ogni spesa come articolo. Se qualcosa si rompe di nuovo, vedi chi l'ha riparato l'ultima volta e quanto è costato.",
      ],
      track: [
        { title: "Ogni lavoro come attività", body: "Cosa va fatto, con una data. Le attività completate restano nel registro." },
        { title: "Chi l'ha fatto", body: "Una nota con il nome e il numero dell'artigiano, accanto al lavoro che ha fatto." },
        { title: "Quello che si ripete", body: "Manutenzione della caldaia, pulizia della grondaia, test dei rilevatori di fumo. Quando finisci una, crea subito l'attività per la prossima." },
        { title: "Costi dell'anno", body: "Ogni riparazione come articolo, così hai il totale dell'anno quando prepari il budget di manutenzione per l'anno successivo." },
      ],
      steps: [
        "Crea un progetto \"Manutenzione\" per la casa.",
        "Aggiungi ogni riparazione o manutenzione come attività con una data.",
        "Registra i costi come articolo.",
        "Conserva la fattura come documento e l'artigiano in una nota.",
      ],
      screenshotAlt: "Elenco attività in Home Stories con scadenze e tempo registrato",
      faq: [
        { q: "Come creo un piano di manutenzione per la mia casa?", a: "Crea un progetto per la casa. Metti la manutenzione fissa come attività con una data, come la caldaia, le grondaie e i rilevatori di fumo, e ogni riparazione con il suo prezzo come articolo. Conserva la fattura come documento." },
        { q: "L'app mi ricorda la prossima manutenzione?", a: "Le attività con una scadenza sono gratis. I promemoria per quelle attività fanno parte dell'acquisto una tantum facoltativo Pro." },
        { q: "Vedo cosa viene dopo senza aprire l'app?", a: "Sì. I widget gratuiti per la schermata Home mostrano l'avanzamento del budget e cosa viene dopo." },
      ],
      howToName: "Come impostare un registro di manutenzione per la tua casa in Home Stories",
    },
    {
      slug: "renovating-with-a-partner",
      label: "Ristrutturare in due",
      h1: "Ristrutturare insieme, da un unico progetto condiviso",
      metaTitle: "Ristrutturare in due: app per coppie | Home Stories",
      metaDescription:
        "Condividi un progetto di ristrutturazione con partner o famiglia (Pro): stesso budget, stesse attività, articoli e foto su ogni iPhone e iPad, tramite iCloud.",
      imageAlt: "Una donna in una stanza ristrutturata a metà che guarda dei biglietti attaccati alla parete nuda",
      intro: [
        "La maggior parte dei litigi durante una ristrutturazione riguarda soldi che nessuno ha annotato e decisioni di cui l'altro non sapeva niente. Un progetto condiviso ne evita molti.",
        "Con Pro condividi un progetto in Home Stories con il tuo partner o la tua famiglia. Vedete lo stesso budget, le stesse attività, articoli e foto, e le modifiche arrivano sul telefono dell'altro tramite iCloud.",
      ],
      track: [
        { title: "Un unico budget", body: "Segnate entrambi ciò che pagate. Il totale progressivo è corretto, anche dopo un sabato al negozio di bricolage." },
        { title: "Chi fa cosa", body: "Attività con una data, così la lista è chiara per entrambi." },
        { title: "Scelte in un solo posto", body: "Condividete entrambi i prodotti da Safari nel progetto e decidete insieme, con il prezzo accanto." },
        { title: "Il vostro iCloud", body: "La condivisione passa da iCloud. Non ci sono account né nostri server in mezzo." },
      ],
      steps: [
        "Create il progetto e stabilite insieme il budget.",
        "Passate a Pro (un solo acquisto, con In famiglia inclusa).",
        "Condividete il progetto.",
        "Ognuno aggiunge articoli, pagamenti e foto man mano.",
      ],
      screenshotAlt: "Elenco attività in Home Stories con scadenze e tempo registrato",
      faq: [
        { q: "Il mio partner e io possiamo usare lo stesso progetto di ristrutturazione?", a: "Sì, con Pro. Con la condivisione del progetto inviti un partner o un familiare, e tutti vedono le stesse attività, articoli e foto tramite iCloud." },
        { q: "Dobbiamo comprare Pro entrambi?", a: "Pro è un acquisto unico compatibile con In famiglia, quindi vale anche per chi fa parte del tuo gruppo In famiglia di Apple." },
        { q: "La condivisione richiede un account?", a: "No. Non esiste un account Home Stories. Condivisione e sincronizzazione passano dal vostro iCloud." },
      ],
      howToName: "Come condividere un progetto di ristrutturazione con il tuo partner in Home Stories",
    },
  ],
};

export default it;