/**
 * French calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const flooringPage: LocalToolPage = {
  lang: "fr",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/fr/calculatrices/calcul-parquet-stratifie/",
  keyword: "calcul parquet stratifié",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Calcul de parquet stratifié",
  h1: "Calcul de parquet stratifié : combien de paquets faut-il ?",
  metaTitle: "Calcul parquet stratifié : paquets et chutes",
  metaDescription: "Calculez combien de paquets de parquet il vous faut : mesurez la pièce, ajoutez les chutes et divisez par les m² par paquet. Avec un exemple.",
  summary: "Le nombre de paquets de stratifié, de vinyle clipsable ou de parquet, à partir de la surface, des chutes et des m² par paquet.",
  imageAlt: "Une pièce où l'on pose un parquet clair, avec des paquets de lames empilés et une sous-couche déroulée",
  intro: [
    "Le parquet stratifié se vend par paquets entiers : nombre de paquets = surface au sol × (1 + chutes) ÷ m² par paquet, arrondi au-dessus. Un séjour de 5,5 × 3,6 m avec un renfoncement de 1,8 m² fait 21,6 m². Avec 10 % de chutes, il faut 23,76 m², soit 14 paquets de 1,722 m².",
    "La surface couverte par un paquet figure sur l'étiquette et sur la fiche produit. Elle change d'un sol à l'autre : prenez la valeur de celui que vous allez acheter.",
  ],
  formula: [
    "Surface au sol = longueur × largeur + surface supplémentaire",
    "Surface avec chutes = surface au sol × (1 + chutes en % ÷ 100)",
    "Paquets = surface avec chutes ÷ m² par paquet, arrondi au-dessus",
  ],
  assumptions: [
    { title: "Les m² par paquet viennent du fabricant", body: "C'est la surface que couvrent les lames d'un paquet. La valeur de départ, 1,722 m², est celle d'un stratifié Quick-Step Eligna de 8 lames. Remplacez-la par celle de votre sol." },
    { title: "Les chutes dépendent de la pose", body: "Le calcul part de 10 %, la marge que L'Entrepôt du Bricolage conseille pour une pose droite dans une pièce carrée ou rectangulaire. Pour une pose en diagonale, à bâton rompu ou en chevron, il conseille 12 à 15 %." },
    { title: "Sous-couche et plinthes à part", body: "La sous-couche s'achète aussi à la surface : comptez en m² par rouleau. Les plinthes et les barres de seuil s'achètent à la longueur." },
    { title: "Le joint de dilatation n'est pas déduit", body: "Une pose flottante demande un joint étroit le long des murs, caché par la plinthe. Il change rarement le nombre de paquets : le calcul garde donc toute la surface." },
  ],
  sources: [
    { label: "L'Entrepôt du Bricolage : 10 % de marge pour une pose droite dans une pièce carrée ou rectangulaire, 12 à 15 % pour une pose en diagonale, à bâton rompu ou en chevron", url: "https://blog.entrepot-du-bricolage.fr/calculatrice/ok-quel-calcul-pour-une-surface-de-parquet/" },
    { label: "Avenue du Sol, Quick-Step Eligna EL1491 : 8 lames par carton, soit 1,722 m²", url: "https://www.avenuedusol.com/quick-step-eligna-el1491-chene-blanc-clair.html" },
  ],
  explainer: [
    {
      heading: "Comment mesurer la pièce",
      body: [
        "Mesurez la longueur et la largeur de mur à mur, à l'endroit le plus large. Dans une maison ancienne, les murs sont rarement droits : gardez la plus grande mesure.",
        "Si la pièce n'est pas rectangulaire, divisez-la en rectangles. Une pièce en L en donne deux. Indiquez le plus grand en longueur et largeur, puis additionnez les autres dans la surface supplémentaire. Faites de même pour l'embrasure des portes et le couloir si le sol continue.",
        "Le sol passe en général sous les radiateurs : comptez cette surface. Sous les meubles de cuisine et dans les placards, comptez-la seulement si vous y posez le parquet.",
      ],
    },
    {
      heading: "Exemple : un séjour avec un renfoncement",
      body: [
        "Le séjour mesure 5,5 m sur 3,6 m, soit 19,8 m². Le renfoncement ajoute 1,8 m² : la surface au sol est de 21,6 m².",
        "Avec 10 % de chutes, on arrive à 23,76 m². Divisé par 1,722 m² par paquet, cela donne 13,8 : il faut 14 paquets. Ils couvrent 24,11 m², soit environ 2,5 m² de plus que le sol.",
        "Pour une pose en diagonale avec 15 % de chutes, il faut 24,84 m², donc 15 paquets.",
      ],
    },
    {
      heading: "Quel pourcentage de chutes prévoir ?",
      body: [
        "Les chutes sont les morceaux coupés que vous ne pouvez pas réutiliser. En pose droite, le morceau qui reste au bout d'une rangée sert souvent à commencer la suivante.",
        "En diagonale ou à bâton rompu, presque chaque lame est coupée contre le mur, et la perte augmente. Suivez la notice de pose du fabricant ou demandez à votre poseur quel pourcentage il retient.",
      ],
    },
    {
      heading: "Avant de commander",
      body: [
        "Vérifiez les m² par paquet du modèle exact, car ils peuvent changer dans une même marque. Achetez tous les paquets en une fois, pour qu'ils viennent du même lot.",
        "Demandez si le magasin reprend les paquets non ouverts. Pensez aussi à la sous-couche, aux plinthes et aux barres de seuil dans le budget.",
      ],
    },
  ],
  faq: [
    { q: "Quel pourcentage de chutes pour un parquet stratifié ?", a: "L'Entrepôt du Bricolage conseille 10 % pour une pose droite dans une pièce carrée ou rectangulaire, et 12 à 15 % pour une pose en diagonale, à bâton rompu ou en chevron." },
    { q: "Combien de paquets de parquet pour 20 m² ?", a: "Avec 10 % de chutes, il faut 22 m². À 1,722 m² par paquet, cela fait 12,78, donc 13 paquets. Indiquez les m² par paquet de votre sol dans le calculateur." },
    { q: "Comment calculer la surface au sol ?", a: "Multipliez la longueur par la largeur, de mur à mur. Si la pièce n'est pas rectangulaire, calculez chaque partie et additionnez-les. Ajoutez les chutes à la fin." },
    { q: "Où trouver les m² par paquet ?", a: "Sur le paquet ou la fiche produit. Sinon, multipliez la longueur d'une lame par sa largeur, en mètres, puis par le nombre de lames du paquet." },
    { q: "Faut-il déduire le joint de dilatation ?", a: "Non. Le joint est étroit et change rarement le nombre de paquets. Gardez la mesure complète, de mur à mur." },
    { q: "Le calcul marche-t-il pour le vinyle clipsable et le parquet massif ?", a: "Oui, pour tout sol vendu en paquets avec une surface indiquée. Il ne convient pas à la moquette ni au vinyle en rouleau, où la largeur du rouleau et les raccords décident." },
    { q: "Faut-il garder un paquet en réserve ?", a: "C'est une bonne idée. Si une lame s'abîme plus tard, le modèle ne sera peut-être plus en vente." },
  ],
  appNote: "Dans Home Stories, enregistrez le sol choisi comme article, avec son prix et une photo. Le prix s'ajoute au total du projet, et vous pouvez comparer les photos avant et après.",
  values: { length: 5.5, width: 3.6, extraArea: 1.8, wastePct: 10, packCoverage: 1.722 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "fr",
  tool: "paint-calculator",
  calc: "paint",
  path: "/fr/calculatrices/calcul-peinture/",
  keyword: "calcul peinture",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Calcul de peinture",
  h1: "Calcul peinture : combien de litres pour une pièce ?",
  metaTitle: "Calcul peinture : combien de litres faut-il ?",
  metaDescription: "Calculez combien de litres de peinture il faut selon les mesures de la pièce, les portes et fenêtres, le nombre de couches et le rendement.",
  summary: "Murs et plafond, nombre de couches et rendement convertis en litres et en pots.",
  imageAlt: "Un séjour vide en train d'être peint, avec des pots de peinture, un rouleau et une bâche au sol et un mur déjà vert clair",
  intro: [
    "Litres de peinture = surface × nombre de couches ÷ rendement en m² par litre. Une chambre de 4,4 × 3,3 m, haute de 2,5 m, a 34,9 m² de murs une fois la porte et la fenêtre déduites. Deux couches à 10 m² par litre demandent 7 litres, soit trois pots de 2,5 litres.",
    "Le rendement est la valeur qui varie le plus. Il figure sur le pot ou sur la fiche technique. Un mur rugueux ou poreux demande plus de peinture qu'un mur lisse déjà peint.",
  ],
  formula: [
    "Surface des murs = 2 × (longueur + largeur) × hauteur − portes et fenêtres",
    "Surface à peindre = murs + plafond (longueur × largeur, si vous le peignez)",
    "Litres = surface à peindre × nombre de couches ÷ rendement",
    "Pots = litres ÷ taille du pot, arrondi au-dessus",
  ],
  assumptions: [
    { title: "Le rendement vaut pour une couche", body: "Tollens indique en moyenne 1 litre pour 10 à 12 m² par couche. Le calcul part de 10, la valeur prudente. Remplacez-la par celle de votre pot." },
    { title: "La pièce est rectangulaire", body: "Pour une pièce en L, calculez chaque partie et additionnez les litres. Mesurez à part les murs sous pente et les cages d'escalier." },
    { title: "La sous-couche n'est pas comprise", body: "Un enduit neuf ou des plaques de plâtre neuves demandent souvent une sous-couche, qui a son propre rendement. Calculez-la à part, avec une couche." },
    { title: "Aucune réserve n'est ajoutée", body: "En arrondissant au pot entier, il en reste en général un peu. Gardez-le et notez la teinte et la pièce sur le couvercle." },
  ],
  sources: [
    { label: "Tollens : en moyenne 1 litre pour 10 à 12 m² par couche", url: "https://www.tollens.com/calculateur-de-peinture" },
    { label: "Tollens : quantité = surface ÷ rendement × nombre de couches ; exemple 20 m² ÷ 10 × 2 = 4 litres", url: "https://www.tollens.com/conseils/conseils-travaux/comment-calculer-ma-quantite-de-peinture" },
  ],
  explainer: [
    {
      heading: "Comment mesurer les murs",
      body: [
        "Mesurez la longueur et la largeur de la pièce, puis la hauteur du sol au plafond. Inutile de mesurer au millimètre.",
        "Mesurez ensuite chaque porte et chaque fenêtre : largeur × hauteur. Additionnez les surfaces et indiquez le total. Dans le doute, laissez zéro : mieux vaut un peu trop de peinture que pas assez.",
        "Si la pièce a une niche ou un mur sous pente, divisez les murs en rectangles et calculez chaque partie.",
      ],
    },
    {
      heading: "Exemple : une chambre de 14,5 m²",
      body: [
        "Une chambre de 4,4 × 3,3 m, haute de 2,5 m, a 2 × (4,4 + 3,3) × 2,5 = 38,5 m² de murs. La porte et la fenêtre font 3,6 m² : il reste 34,9 m² à peindre.",
        "Deux couches à 10 m² par litre : 34,9 × 2 ÷ 10 = 7 litres environ, soit trois pots de 2,5 litres.",
        "Avec le plafond, ajoutez 4,4 × 3,3 = 14,52 m². La surface passe à 49,42 m² et il faut 9,9 litres, donc quatre pots. Si vous prenez une peinture spéciale plafond, calculez les deux séparément.",
      ],
    },
    {
      heading: "Bien lire le rendement",
      body: [
        "Le rendement s'exprime en général en m² par litre : plus il est élevé, plus la peinture couvre de surface. Si le pot donne une consommation en ml par m², divisez 1 000 par ce nombre. 125 ml par m² correspondent à 8 m² par litre.",
        "Pour un mur rugueux, poreux ou foncé, prenez une valeur plus basse ou ajoutez une couche. Essayez les deux dans le calculateur et comparez.",
      ],
    },
    {
      heading: "Avant d'acheter",
      body: [
        "Lisez le rendement de la peinture exacte que vous achetez, pas celui d'une autre de la même marque. Comparez le prix au litre du grand et du petit pot avant de choisir.",
        "Pour une teinte préparée en magasin, achetez tous les pots en une fois. Notez la teinte, sa référence et la pièce sur le couvercle, pour les retouches.",
      ],
    },
  ],
  faq: [
    { q: "Combien de litres de peinture pour 20 m² ?", a: "Pour 20 m² de murs et deux couches à 10 m² par litre : 20 × 2 ÷ 10 = 4 litres. Si votre pièce fait 20 m² au sol, calculez d'abord les murs : leur surface est en général bien plus grande." },
    { q: "Quelle surface couvre 1 litre de peinture ?", a: "Tollens indique en moyenne 10 à 12 m² par couche. La valeur de votre peinture figure sur le pot." },
    { q: "Comment calculer la surface des murs ?", a: "Additionnez la longueur et la largeur, multipliez par deux, puis par la hauteur. Déduisez les portes et les fenêtres. Une pièce de 4,4 × 3,3 m, haute de 2,5 m, a 38,5 m² de murs avant déduction." },
    { q: "Une seule couche suffit-elle ?", a: "Souvent, si vous repeignez un mur en bon état dans la même teinte. Pour changer de couleur ou peindre un support neuf, comptez deux couches." },
    { q: "Combien de peinture pour le plafond ?", a: "Mettez la hauteur à zéro et cochez le plafond. 4,4 × 3,3 m font 14,52 m², et deux couches à 10 m² par litre demandent 2,9 litres." },
    { q: "Faut-il plus de peinture sur un mur rugueux ?", a: "Oui. Un mur rugueux ou poreux absorbe plus de peinture. Prenez un rendement plus bas que celui du pot, ou peignez un mètre carré pour essayer et calculez à partir de là." },
    { q: "Faut-il commencer par le plafond ou par les murs ?", a: "Par le plafond, puis les murs, et enfin les boiseries. Les éclaboussures tombent ainsi sur des surfaces encore à peindre." },
  ],
  appNote: "Dans Home Stories, notez la teinte et sa référence pour chaque pièce. Chaque pot peut devenir un article avec son prix et une photo, et s'ajoute ainsi au total du projet.",
  values: { length: 4.4, width: 3.3, height: 2.5, openings: 3.6, coats: 2, coverage: 10, tinSize: 2.5 },
  published: "2026-12-27",
};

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
        tinSize: {
          label: "Taille du pot",
          presets: [{ value: 1, label: "1 L" }, { value: 2.5, label: "2,5 L" }, { value: 10, label: "10 L" }],
        },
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
  page: {
    home: "Accueil",
    hub: "Calculatrices",
    breadcrumb: "Fil d'Ariane",
    toCalculator: "Aller au calcul",
    formula: "La formule",
    formulaNote: "Le calcul se fait dans votre navigateur. Rien n'est envoyé ni enregistré.",
    assumptions: "Hypothèses à adapter",
    sources: "Sources",
    faq: "Questions fréquentes",
    otherCalculators: "Autres calculatrices",
    moreInEnglish: "Autres calculatrices en anglais",
    ctaHeading: "Suivez vos travaux",
    ctaBody: "Home Stories est gratuit sur iPhone et iPad, sans compte. Pro est un achat unique facultatif.",
    ctaButton: "Voir Home Stories",
  },
  hub: {
    path: "/fr/calculatrices/",
    h1: "Calculatrices pour vos travaux",
    metaTitle: "Calcul de parquet et de peinture | Home Stories",
    metaDescription: "Calculatrices gratuites pour vos travaux : paquets de parquet stratifié avec les chutes, litres et pots de peinture pour une pièce. Avec les sources.",
    intro: [
      "Deux calculatrices pour les questions à régler avant d'aller au magasin : combien de paquets de parquet, et combien de litres de peinture ? Chacune montre la formule, un exemple et ses sources.",
      "Les valeurs de départ sont des exemples. Indiquez celles de votre paquet ou de votre pot pour un résultat adapté à votre produit.",
    ],
  },
  pages: [flooringPage, paintPage],
};
