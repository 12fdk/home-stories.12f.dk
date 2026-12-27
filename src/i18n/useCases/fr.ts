import type { UseCaseLocaleFile } from "../useCases";

// French, formal "vous" as in the App Store. App terms follow the French app:
// "article", "tâche", "note", "document". Rules: src/i18n/useCases.ts.
const fr: UseCaseLocaleFile = {
  locale: "fr",
  ui: {
    home: "Accueil",
    useCases: "Cas d'usage",
    trackHeading: "Ce que vous suivez dans le projet",
    stepsHeading: "Comment le mettre en place dans Home Stories",
    faqHeading: "Questions fréquentes",
    proNote:
      "Gratuit sur iPhone et iPad (iOS 17 ou ultérieur). Sans compte, fonctionne hors ligne. Pro est un achat unique facultatif pour le graphique budget contre réel, les rappels de tâches, l'export PDF, la synchronisation iCloud et le partage du projet.",
    heroCta: "Télécharger Home Stories – gratuit",
    footerHeading: "Commencez le projet dès aujourd'hui",
    footerBody:
      "Home Stories est un suivi de rénovation gratuit pour iPhone et iPad. Budget, tâches, photos, notes et documents réunis dans un seul projet, sur votre propre appareil.",
    footerCta: "Télécharger Home Stories gratuitement sur l'App Store",
    otherHeading: "Autres cas d'usage",
    moreInEnglish: "Plus de cas d'usage (en anglais)",
    readingHeading: "Pour aller plus loin (en anglais)",
  },
  hub: {
    metaTitle: "Application de suivi de travaux maison | Home Stories",
    metaDescription:
      "Suivez vos travaux sur iPhone et iPad : budget, tâches et photos pour une cuisine, une salle de bain, une maison à rénover ou l'entretien du logement.",
    h1: ["Une app,", "tous vos chantiers"],
    intro:
      "Home Stories garde le budget, les tâches, les photos, les notes et les documents d'un projet au même endroit. Un projet peut être une cuisine, une salle de bain, une maison à rénover pièce par pièce, ou la longue liste des petites réparations. Choisissez le chantier qui est le vôtre.",
    imageAlt: "Des plans de construction sur un panneau de contreplaqué posé sur des tréteaux, avec un crayon, une règle d'échelle et un café",
    englishNote:
      "Les combles, la cave, l'extension, le garage, le jardin, la location et les autres cas d'usage ne sont pour l'instant disponibles qu'en anglais :",
    englishLink: "voir tous les cas d'usage",
  },
  entries: [
    {
      slug: "kitchen-renovation",
      label: "Cuisine neuve",
      h1: "Cuisine neuve : gardez le budget, les artisans et les photos en ordre",
      metaTitle: "Rénover une cuisine – budget et planning | Home Stories",
      metaDescription:
        "Suivez votre rénovation de cuisine sur iPhone : budget, prix des appareils et du plan de travail, ordre des artisans, devis et photos avant/après.",
      imageAlt: "Une cuisine avec de nouveaux meubles blancs et un plan de travail en pierre, le sol pas encore terminé",
      intro: [
        "Une cuisine est le chantier avec le plus de postes séparés : meubles, plan de travail, appareils, évier, robinetterie, carrelage et éclairage, plus le plombier, l'électricien et le cuisiniste. Dans Home Stories, chacun devient un article avec un prix, et le total en cours reste juste.",
        "L'ordre compte autant que l'argent. L'eau, l'évacuation et l'électricité doivent être prêtes avant les meubles, et le plan de travail ne se mesure qu'une fois les meubles en place. Notez chaque étape comme une tâche avec une date dans le projet : vous verrez quel artisan attend le suivant.",
        "Si vous choisissez l'induction, demandez à l'électricien si le tableau électrique doit être renforcé. Son devis doit être dans le même projet.",
      ],
      track: [
        { title: "Chaque produit avec son prix", body: "Photographiez l'évier en showroom ou partagez le four depuis Safari. Prix, magasin et une note s'ajoutent à l'article, et l'article s'ajoute au total." },
        { title: "La main-d'œuvre séparée du matériel", body: "Saisissez ce que vous payez au cuisiniste et à l'électricien comme main-d'œuvre. Vous verrez ainsi ce qui pèse dans le budget : la pose ou le matériel." },
        { title: "Le devis et la commande du plan de travail", body: "Le devis du cuisiniste, la commande du plan de travail et le bon de livraison restent comme documents dans le projet." },
        { title: "L'ordre des artisans", body: "Démolition, plomberie et électricité, enduits et peinture, meubles, prise de cotes du plan de travail, pose du plan de travail, crédence, raccordements. Une tâche par étape." },
        { title: "Avant et après", body: "Photographiez l'ancienne cuisine avant qu'elle ne parte. La comparaison côte à côte à la fin est la photo que tout le monde demande." },
      ],
      steps: [
        "Créez un projet « Cuisine », avec une date de début et le budget total en euros.",
        "Ajoutez un article pour chaque meuble, chaque appareil, le plan de travail et la robinetterie dès que vous les choisissez.",
        "Notez l'ordre des artisans comme tâches avec une échéance.",
        "Enregistrez chaque paiement comme matériel, main-d'œuvre ou artisan.",
        "Faites des photos à chaque phase. La chronologie se construit toute seule.",
      ],
      screenshotAlt: "Liste d'articles dans Home Stories : chaque produit avec son prix, additionné jusqu'au total du projet",
      faq: [
        { q: "Puis-je suivre le budget d'une cuisine neuve sur mon iPhone ?", a: "Oui. Créez un projet avec un budget et ajoutez chaque appareil, chaque meuble et chaque robinet comme article avec un prix. Home Stories tient le total en cours. L'app est gratuite, fonctionne hors ligne et ne demande pas de compte." },
        { q: "Ai-je besoin d'une autorisation pour une cuisine neuve ?", a: "Pour remplacer une cuisine, en général non. Mais si vous abattez un mur porteur pour ouvrir la pièce, il faut passer par un bureau d'études pour le calcul de structure, et demander à la mairie si une déclaration préalable ou un permis de construire est nécessaire. Gardez le calcul et la réponse comme documents dans le projet." },
        { q: "Est-ce que je vois quand la cuisine dépasse le budget ?", a: "Le total en cours est gratuit et toujours visible. Le graphique budget contre réel, qui montre le dépassement arriver, fait partie de l'achat unique Pro, facultatif." },
      ],
      howToName: "Comment mettre en place un projet de cuisine dans Home Stories",
    },
    {
      slug: "bathroom-remodel",
      label: "Rénover une salle de bain",
      h1: "Rénover une salle de bain : du démontage au dernier carreau",
      metaTitle: "Rénover une salle de bain – budget | Home Stories",
      metaDescription:
        "Planifiez votre rénovation de salle de bain sur iPhone et iPad : carrelage, sanitaire et main-d'œuvre dans un budget, étanchéité et séchage en tâches.",
      imageAlt: "Une baignoire blanche neuve dans une salle de bain en travaux, avec des montants en bois et des tuyaux de cuivre dans le mur",
      intro: [
        "Une salle de bain est une petite pièce avec un long ordre. Démolition, plomberie, chape, étanchéité, temps de séchage, carrelage et pose des équipements doivent se faire dans cet ordre, et une grande partie du coût est du travail qu'on ne voit plus une fois les carreaux posés.",
        "Home Stories garde le carrelage, les sanitaires et la main-d'œuvre dans un seul budget, et l'ordre en tâches. L'habitude la plus utile : une photo de chaque tuyau et de l'étanchéité avant de refermer le mur. Vous pourrez en avoir besoin dans cinq ans.",
      ],
      track: [
        { title: "Photos de ce qui disparaît derrière les carreaux", body: "Les canalisations, l'étanchéité, la bonde de sol, le plancher chauffant. Faites-les le jour même : elles se placent avec la date sur la chronologie." },
        { title: "Carrelage au mètre carré", body: "Carrelage, colle et joints comme articles. Notez la référence, la couleur et le numéro de bain, pour que les achats supplémentaires correspondent." },
        { title: "Sanitaires et papiers", body: "Douche, WC et lavabo comme articles, notices de montage et garanties comme documents." },
        { title: "Le temps de séchage comme tâche", body: "La chape et l'étanchéité doivent sécher. Une tâche avec une date évite que le carreleur commence un jour trop tôt." },
        { title: "Plombier et carreleur séparés", body: "Enregistrez les paiements par artisan comme main-d'œuvre ou artisan : vous saurez à la fin ce que chaque corps de métier a coûté." },
      ],
      steps: [
        "Créez un projet « Salle de bain » avec une date de début et un budget.",
        "Photographiez la salle de bain avant la démolition.",
        "Ajoutez le carrelage, les sanitaires et le matériel comme articles avec des prix.",
        "Notez l'ordre en tâches, avec le temps de séchage comme tâche à part.",
        "Photographiez les tuyaux et l'étanchéité avant que les murs se referment.",
      ],
      screenshotAlt: "Écran de projet dans Home Stories avec la chronologie photo et des tâches avec le temps passé",
      faq: [
        { q: "Que dois-je photographier pendant une rénovation de salle de bain ?", a: "Tout ce que les carreaux vont cacher : les arrivées d'eau et les évacuations, l'étanchéité, la bonde de sol et l'électricité près de la douche. Ces photos vous serviront en cas de fuite plus tard." },
        { q: "Puis-je garder le numéro de bain du carrelage dans l'app ?", a: "Oui. Ajoutez les carreaux comme article et écrivez la référence, la couleur et le numéro de bain dans la note. Vous en aurez besoin si un carreau se fêle et qu'il faut en racheter." },
        { q: "Home Stories est-il gratuit pour une seule salle de bain ?", a: "Oui. Projets, articles, photos, notes, documents et tâches sont gratuits et illimités. Pro est un achat unique facultatif pour le graphique, les rappels, l'export PDF, la synchronisation iCloud et le partage." },
      ],
      howToName: "Comment mettre en place une rénovation de salle de bain dans Home Stories",
    },
    {
      slug: "fixer-upper",
      label: "Maison à rénover",
      h1: "Vous avez acheté une maison à rénover ? Remettez-la à niveau projet par projet",
      metaTitle: "Rénover une maison ancienne – plan | Home Stories",
      metaDescription:
        "Remettez une maison à niveau tout en y habitant : photos de chaque pièce dès le premier jour, d'abord toiture et chauffage, puis un budget par pièce.",
      imageAlt: "Une pièce vide d'une ancienne maison fraîchement achetée, dans la lumière du matin, murs nus et un seul carton de déménagement",
      intro: [
        "Une maison à rénover n'est pas un seul chantier. Ce sont beaucoup de petits chantiers, étalés sur quelques années, pendant que vous y habitez. L'ordre compte : les fuites, la sécurité et le chauffage d'abord, les belles pièces plus tard.",
        "Les diagnostics remis à l'achat sont un bon point de départ : les anomalies signalées comme urgentes vont dans le premier projet. Dans Home Stories, chaque lot de travaux devient un projet à part, avec son propre budget et ses propres photos.",
        "Si la maison date d'avant le 1er juillet 1997, elle peut contenir de l'amiante. Faites-le vérifier avant toute démolition, et gardez le rapport dans le projet.",
      ],
      track: [
        { title: "L'état des lieux au premier jour", body: "Photographiez chaque pièce avant de déballer les cartons. Vous verrez toujours dans quel état vous avez acheté la maison." },
        { title: "À faire maintenant, ou plus tard", body: "Un projet pour les travaux urgents, des projets séparés pour les pièces qui peuvent attendre." },
        { title: "Ce qu'il y a dans les murs", body: "Quand un artisan ouvre un mur ou un sol, photographiez ce qu'il y a dedans et ajoutez les nouveaux frais comme article." },
        { title: "Des années de reçus", body: "Chaque réparation et chaque amélioration avec son reçu, dans le projet qui lui correspond. Pratique si vous revendez un jour la maison." },
      ],
      steps: [
        "Créez un projet « Premier jour » et photographiez chaque pièce.",
        "Gardez les diagnostics remis à l'achat comme documents.",
        "Créez un projet « À faire maintenant » pour la toiture, l'humidité, l'électricité et le chauffage.",
        "Créez un projet par pièce pour les travaux qui peuvent attendre.",
        "Ajoutez chaque surprise comme article avec une photo.",
      ],
      screenshotAlt: "Liste de projets dans Home Stories, chaque projet avec son propre budget",
      faq: [
        { q: "Par où commencer dans une maison à rénover ?", a: "Par ce qui est dangereux ou laisse passer l'eau : fuites, électricité, chauffage, toiture. La décoration vient ensuite." },
        { q: "Chaque pièce doit-elle avoir son propre projet ?", a: "Oui, si les pièces sont traitées à des moments différents. Chaque projet a alors son budget, ses tâches et sa chronologie photo." },
        { q: "Puis-je sauvegarder des années de données de chantier ?", a: "Oui. Les sauvegardes locales et l'export complet des données sont gratuits. La synchronisation iCloud (Pro) place aussi les projets sur vos autres appareils." },
      ],
      howToName: "Comment mettre en place la rénovation d'une maison à rénover dans Home Stories",
    },
    {
      slug: "home-repairs-and-maintenance",
      label: "Entretien de la maison",
      h1: "Tenez un journal des réparations et de l'entretien de votre maison",
      metaTitle: "Suivre l'entretien de la maison – app | Home Stories",
      metaDescription:
        "Notez chaque réparation et entretien de la maison : ce qui a été fait, par qui, le coût et la date à refaire. Avec photos et factures.",
      imageAlt: "La porte d'entrée d'une maison enduite avec une échelle en bois appuyée contre le mur, une caisse à outils et des gants de travail sur le trottoir",
      intro: [
        "Chaque maison accumule une longue liste de petits travaux : un robinet qui goutte, la gouttière, l'entretien de la chaudière, une porte qui frotte. Chacun est petit, mais ensemble ils forment une grande partie de ce que coûte une maison par an.",
        "Dans Home Stories, vous créez un projet d'entretien pour la maison, chaque réparation comme tâche et chaque dépense comme article. Si quelque chose tombe à nouveau en panne, vous verrez qui s'en est occupé la dernière fois et ce que cela a coûté.",
      ],
      track: [
        { title: "Chaque petit travail comme tâche", body: "Ce qu'il faut faire, avec une date. Les tâches terminées restent dans le journal." },
        { title: "Qui l'a fait", body: "Une note avec le nom et le numéro de l'artisan, sur le travail qu'il a fait." },
        { title: "Ce qui revient", body: "Entretien de la chaudière, nettoyage des gouttières, test des détecteurs de fumée. Dès que vous terminez l'un, créez la tâche pour le suivant." },
        { title: "Les frais de l'année", body: "Chaque réparation comme article, pour avoir le total annuel quand vous préparez le budget d'entretien de l'année suivante." },
      ],
      steps: [
        "Créez un projet « Entretien » pour la maison.",
        "Ajoutez chaque réparation ou entretien comme tâche avec une date.",
        "Enregistrez les frais comme article.",
        "Gardez la facture comme document et l'artisan dans une note.",
      ],
      screenshotAlt: "Liste de tâches dans Home Stories avec des échéances et le temps passé",
      faq: [
        { q: "Comment faire un plan d'entretien pour ma maison ?", a: "Créez un projet pour la maison. Notez-y l'entretien régulier comme tâches avec une date, par exemple la chaudière, les gouttières et les détecteurs de fumée, et chaque réparation avec son prix comme article. La facture reste comme document." },
        { q: "L'app peut-elle me rappeler le prochain entretien ?", a: "Les tâches avec une échéance sont gratuites. Les rappels de ces tâches font partie de l'achat unique Pro, facultatif." },
        { q: "Puis-je voir ce qui vient ensuite sans ouvrir l'app ?", a: "Oui. Les widgets gratuits de l'écran d'accueil montrent l'avancement du budget et ce qui vient ensuite." },
      ],
      howToName: "Comment mettre en place un journal d'entretien pour votre maison dans Home Stories",
    },
    {
      slug: "renovating-with-a-partner",
      label: "Rénover à deux",
      h1: "Rénover à deux avec un seul projet partagé",
      metaTitle: "Rénover à deux – app pour couples | Home Stories",
      metaDescription:
        "Partagez un projet de rénovation avec votre conjoint (Pro) : même budget, mêmes tâches, articles et photos sur chaque iPhone et iPad, via iCloud.",
      imageAlt: "Une femme dans une pièce à moitié rénovée, regardant des papiers épinglés au mur nu",
      intro: [
        "La plupart des disputes pendant une rénovation portent sur de l'argent que personne n'a noté et sur des décisions dont l'autre n'a rien su. Un projet partagé en évite beaucoup.",
        "Avec Pro, vous partagez un projet Home Stories avec votre conjoint ou votre famille. Vous voyez le même budget, les mêmes tâches, articles et photos, et les modifications arrivent sur le téléphone de l'autre via iCloud.",
      ],
      track: [
        { title: "Un seul budget", body: "Vous notez tous les deux ce que vous payez. Le total en cours reste juste, même après un samedi au magasin de bricolage." },
        { title: "Qui fait quoi", body: "Des tâches avec une date, pour que la liste soit claire pour vous deux." },
        { title: "Les choix au même endroit", body: "Vous partagez tous les deux des produits depuis Safari vers le projet et décidez ensemble, le prix à côté." },
        { title: "Votre iCloud à vous", body: "Le partage passe par iCloud. Il n'y a pas de compte et pas de serveur de notre côté entre vous." },
      ],
      steps: [
        "Créez le projet et fixez le budget ensemble.",
        "Passez à Pro (un seul achat, partage familial inclus).",
        "Partagez le projet avec votre conjoint.",
        "Chacun ajoute en cours de route des articles, des paiements et des photos.",
      ],
      screenshotAlt: "Liste de tâches dans Home Stories avec des échéances et le temps passé",
      faq: [
        { q: "Mon conjoint et moi pouvons-nous utiliser le même projet de rénovation ?", a: "Oui, avec Pro. Le partage du projet invite un conjoint ou un proche, et chacun voit via iCloud les mêmes tâches, articles et photos." },
        { q: "Devons-nous acheter Pro tous les deux ?", a: "Pro est un achat unique avec le partage familial, donc les membres du groupe de famille Apple y ont aussi accès." },
        { q: "Le partage demande-t-il un compte ?", a: "Non. Il n'existe pas de compte Home Stories. Le partage et la synchronisation passent par votre iCloud à vous." },
      ],
      howToName: "Comment partager un projet de rénovation avec votre conjoint dans Home Stories",
    },
  ],
};

export default fr;