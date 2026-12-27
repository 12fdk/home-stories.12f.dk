/**
 * Polish calculator forms, and the native pages (#206). Same rules as de.ts:
 * written for local searches, metric, decimal comma, and no figure stated as a
 * fact unless its source is listed under `sources`.
 */
import type { LocalToolPage, ToolLocale } from "./types";

const flooringPage: LocalToolPage = {
  lang: "pl",
  tool: "flooring-calculator",
  calc: "flooring",
  path: "/pl/kalkulatory/kalkulator-paneli/",
  keyword: "kalkulator paneli podłogowych",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Kalkulator paneli",
  h1: "Kalkulator paneli podłogowych: ile paczek kupić?",
  metaTitle: "Kalkulator paneli podłogowych: ile paczek kupić?",
  metaDescription: "Oblicz, ile paczek paneli potrzebujesz: zmierz pokój, dodaj zapas na docinki i podziel przez m² w paczce. Z przykładem i źródłami.",
  summary: "Liczba paczek paneli laminowanych, winylowych lub parkietu na podstawie powierzchni, zapasu i m² w paczce.",
  imageAlt: "Pokój, w którym układana jest jasna drewniana podłoga, z ułożonymi w stos paczkami paneli i rozwiniętym podkładem",
  intro: [
    "Panele kupuje się w całych paczkach: liczba paczek = powierzchnia podłogi × (1 + zapas) ÷ m² w paczce, zaokrąglona w górę. Salon 5,3 × 3,9 m z wnęką 1,2 m² ma 21,87 m². Z zapasem 10% potrzeba 24,06 m², a przy 2,397 m² w paczce to 11 paczek.",
    "Ile m² jest w paczce, znajdziesz na etykiecie i na stronie produktu. Ta liczba zależy od modelu, więc wpisz wartość dla paneli, które chcesz kupić.",
  ],
  formula: [
    "Powierzchnia podłogi = długość × szerokość + dodatkowa powierzchnia",
    "Powierzchnia z zapasem = powierzchnia podłogi × (1 + zapas w % ÷ 100)",
    "Paczki = powierzchnia z zapasem ÷ m² w paczce, zaokrąglone w górę",
  ],
  assumptions: [
    { title: "m² w paczce podaje producent", body: "To powierzchnia, którą pokrywają panele z jednej paczki. Wartość początkowa 2,397 m² dotyczy paneli Swiss Krono Dąb Verceli. Zmień ją na wartość swoich paneli." },
    { title: "Zapas zależy od sposobu układania", body: "Sklep panele.sklep.pl podaje od 5 do 15% zależnie od sposobu układania. Kalkulator zaczyna od 10%, czyli od środka tego zakresu." },
    { title: "Podkład i listwy liczy się osobno", body: "Podkład też kupuje się na metry kwadratowe, więc sprawdź, ile m² ma rolka. Listwy przypodłogowe i progowe kupuje się na długość." },
    { title: "Dylatacji się nie odejmuje", body: "Podłoga pływająca wymaga wąskiej szczeliny przy ścianie, którą zakrywa listwa. Panele.sklep.pl radzi liczyć pełne wymiary od ściany do ściany." },
  ],
  sources: [
    { label: "OBI, Swiss Krono Dąb Verceli 8 mm AC4: 2,397 m² w paczce", url: "https://www.obi.pl/p/7236110/swiss-krono-panele-podlogowe-dab-verceli-8-mm-ac4" },
    { label: "panele.sklep.pl: zapas na docinki od 5 do 15% zależnie od sposobu układania; licz pełne wymiary od ściany do ściany, bez odejmowania dylatacji", url: "https://panele.sklep.pl/jak-odmierzyc-panele-podlogowe/" },
  ],
  explainer: [
    {
      heading: "Jak zmierzyć pokój",
      body: [
        "Zmierz długość i szerokość od ściany do ściany, w najszerszym miejscu. W starszych domach ściany rzadko są proste, więc przyjmij większy wymiar.",
        "Jeśli pokój nie jest prostokątem, podziel go na prostokąty. Pokój w kształcie litery L to dwa prostokąty. Największy wpisz jako długość i szerokość, a pozostałe dodaj jako dodatkową powierzchnię. Tak samo policz przejście w drzwiach i korytarz, jeśli podłoga ma tam sięgać.",
        "Pod grzejnikami podłoga zwykle biegnie dalej, więc dolicz to miejsce. Powierzchnię pod szafkami kuchennymi i w szafach wnękowych licz tylko wtedy, gdy będą tam panele.",
      ],
    },
    {
      heading: "Przykład: salon z wnęką",
      body: [
        "Salon ma 5,3 m długości i 3,9 m szerokości, czyli 20,67 m². Wnęka dodaje 1,2 m², więc podłoga ma 21,87 m².",
        "Z zapasem 10% wychodzi 24,06 m². Dzielimy przez 2,397 m² w paczce i otrzymujemy 10,04, więc trzeba kupić 11 paczek. Pokryją 26,37 m², czyli o 4,5 m² więcej niż podłoga.",
        "Przy układaniu po skosie i zapasie 15% potrzeba 25,15 m². To nadal 11 paczek.",
      ],
    },
    {
      heading: "Jaki zapas na docinki przyjąć?",
      body: [
        "Zapas to odcięte kawałki, których nie da się już użyć. Przy układaniu prostym kawałek z końca jednego rzędu często pasuje na początek następnego.",
        "Przy układaniu po skosie lub w jodełkę prawie każdy panel trzeba przyciąć przy ścianie, więc odpadów jest więcej. Sprawdź instrukcję producenta albo zapytaj fachowca, jaki zapas przyjmuje.",
      ],
    },
    {
      heading: "Zanim zamówisz",
      body: [
        "Sprawdź m² w paczce dla dokładnie tego modelu, bo wartości różnią się nawet w ofercie jednej marki. Kup wszystkie paczki naraz, żeby pochodziły z jednej partii.",
        "Zapytaj, czy sklep przyjmuje zwrot nieotwartych paczek. Uwzględnij w budżecie także podkład oraz listwy przypodłogowe i progowe.",
      ],
    },
  ],
  faq: [
    { q: "Ile procent zapasu na panele podłogowe?", a: "Panele.sklep.pl podaje od 5 do 15% zależnie od sposobu układania. Najwięcej odpadów jest przy układaniu po skosie i w jodełkę." },
    { q: "Ile paczek paneli potrzeba na 20 m²?", a: "Z zapasem 10% potrzeba 22 m². Przy 2,397 m² w paczce wychodzi 9,18, czyli 10 paczek. Wpisz w kalkulatorze m² w paczce swoich paneli." },
    { q: "Jak obliczyć powierzchnię podłogi?", a: "Pomnóż długość przez szerokość, mierząc od ściany do ściany. Jeśli pokój nie jest prostokątem, policz każdą część osobno i dodaj wyniki. Zapas dolicz na końcu." },
    { q: "Gdzie sprawdzić, ile m² jest w paczce?", a: "Na etykiecie lub na stronie produktu. Możesz też pomnożyć długość panelu przez jego szerokość w metrach, a wynik przez liczbę paneli w paczce." },
    { q: "Czy trzeba odjąć dylatację przy ścianie?", a: "Nie. Szczelina jest wąska i rzadko zmienia liczbę paczek. Licz pełny wymiar od ściany do ściany." },
    { q: "Czy kalkulator działa też dla paneli winylowych i parkietu?", a: "Tak, dla każdej podłogi sprzedawanej w paczkach z podaną liczbą m². Nie nadaje się do wykładzin z rolki, bo tam liczy się szerokość rolki i układ łączeń." },
    { q: "Czy warto zostawić paczkę na zapas?", a: "Tak, to dobry pomysł. Jeśli panel się później uszkodzi, tego modelu może już nie być w sprzedaży." },
  ],
  appNote: "W Home Stories zapiszesz wybrane panele jako przedmiot z ceną i zdjęciem. Cena doliczy się do sumy projektu, a zdjęcia przed i po możesz porównać.",
  values: { length: 5.3, width: 3.9, extraArea: 1.2, wastePct: 10, packCoverage: 2.397 },
  published: "2026-12-27",
};

const paintPage: LocalToolPage = {
  lang: "pl",
  tool: "paint-calculator",
  calc: "paint",
  path: "/pl/kalkulatory/kalkulator-farby/",
  keyword: "kalkulator farby",
  keywordNote: "Chosen from GSC demand for the German, Dutch and Italian twins (#206); no local volume data.",
  label: "Kalkulator farby",
  h1: "Kalkulator farby: ile farby na pokój?",
  metaTitle: "Kalkulator farby: ile litrów farby na pokój?",
  metaDescription: "Oblicz, ile farby potrzebujesz na pokój: wymiary ścian, drzwi i okna, liczba warstw i wydajność farby. Ze wzorem i przykładem.",
  summary: "Ściany i sufit, liczba warstw i wydajność przeliczone na litry i opakowania.",
  imageAlt: "Pusty salon w trakcie malowania, z wiadrami farby, wałkiem i folią na podłodze oraz jedną ścianą w jasnej zieleni",
  intro: [
    "Ilość farby w litrach = powierzchnia × liczba warstw ÷ wydajność w m² z litra. Sypialnia 4,5 × 3,4 m o wysokości 2,6 m ma 37,48 m² ścian po odjęciu drzwi i okna. Dwie warstwy przy 12 m² z litra to 6,2 litra, czyli dwa opakowania po 5 litrów.",
    "Najbardziej zmienia się wydajność. Znajdziesz ją na opakowaniu lub w karcie technicznej. Szorstka lub chłonna ściana zużyje więcej farby niż gładka, już malowana.",
  ],
  formula: [
    "Powierzchnia ścian = 2 × (długość + szerokość) × wysokość − drzwi i okna",
    "Powierzchnia do malowania = ściany + sufit (długość × szerokość, jeśli go malujesz)",
    "Litry = powierzchnia do malowania × liczba warstw ÷ wydajność",
    "Opakowania = litry ÷ pojemność opakowania, zaokrąglone w górę",
  ],
  assumptions: [
    { title: "Wydajność dotyczy jednej warstwy", body: "Karta techniczna farby Śnieżka Eko podaje do 13 m² z litra, a Śnieżka beColour do 14 m². To górna granica, dlatego kalkulator zaczyna od 12. Wpisz wartość ze swojego opakowania." },
    { title: "Pokój jest prostokątny", body: "Pokój w kształcie litery L policz w częściach i zsumuj litry. Skosy i klatkę schodową zmierz osobno." },
    { title: "Grunt nie jest wliczony", body: "Nowy tynk i nowe płyty gipsowo-kartonowe często trzeba najpierw zagruntować, a grunt ma własną wydajność. Policz go osobno, z jedną warstwą." },
    { title: "Zapas nie jest doliczony", body: "Po zaokrągleniu do całych opakowań zwykle trochę farby zostaje. Zachowaj ją i zapisz na wieczku kolor oraz pokój." },
  ],
  sources: [
    { label: "Śnieżka Eko, karta techniczna (22.07.2024): do 13 m²/L przy jednokrotnym malowaniu; opakowania 1, 3, 5, 10 i 15 L", url: "https://karty-techniczne.sniezka.pl/pl/%C5%9ANIE%C5%BBKA_EKO_MATOWA_AKRYLOWA_FARBA_DO_%C5%9ACIAN_I_SUFIT%C3%93W.pdf" },
    { label: "Śnieżka beColour, karta techniczna (02.06.2025): do 14 m²/l przy jednokrotnym malowaniu", url: "https://karty-techniczne.sniezka.pl/pl/_BECOLOUR.pdf" },
  ],
  explainer: [
    {
      heading: "Jak zmierzyć ściany",
      body: [
        "Zmierz długość i szerokość pokoju oraz wysokość od podłogi do sufitu. Nie musisz mierzyć co do milimetra.",
        "Potem zmierz każde drzwi i każde okno: szerokość × wysokość. Dodaj powierzchnie i wpisz sumę. Jeśli nie masz pewności, zostaw zero. Lepiej, żeby farby trochę zostało, niż żeby jej zabrakło.",
        "Jeśli w pokoju jest wnęka lub skos, podziel ściany na prostokąty i policz każdą część osobno.",
      ],
    },
    {
      heading: "Przykład: sypialnia 15 m²",
      body: [
        "Pokój 4,5 × 3,4 m o wysokości 2,6 m ma 2 × (4,5 + 3,4) × 2,6 = 41,08 m² ścian. Drzwi i okno mają razem 3,6 m², więc do pomalowania zostaje 37,48 m².",
        "Dwie warstwy przy 12 m² z litra: 37,48 × 2 ÷ 12 = 6,2 litra. To dwa opakowania po 5 litrów.",
        "Jeśli malujesz też sufit, dodaj 4,5 × 3,4 = 15,3 m². Powierzchnia rośnie do 52,78 m², a farby potrzeba 8,8 litra, czyli nadal dwa opakowania. Jeśli na sufit używasz innej farby, policz go osobno.",
      ],
    },
    {
      heading: "Jak czytać wydajność farby",
      body: [
        "Wydajność podaje się zwykle w m² z litra: im wyższa, tym większą powierzchnię pomalujesz. Jeśli na opakowaniu jest zużycie w ml na m², podziel 1000 przez tę liczbę. 125 ml na m² to 8 m² z litra.",
        "Słowo „do” oznacza górną granicę. Przy szorstkiej, chłonnej lub ciemnej ścianie przyjmij niższą wartość albo dodatkową warstwę. Sprawdź oba warianty w kalkulatorze.",
      ],
    },
    {
      heading: "Zanim kupisz",
      body: [
        "Sprawdź wydajność dokładnie tej farby, którą kupujesz, a nie innej tej samej marki. Porównaj cenę za litr w dużym i małym opakowaniu.",
        "Jeśli zamawiasz kolor z mieszalnika, kup wszystkie opakowania naraz. Zapisz na wieczku kolor, jego kod i pokój, żeby łatwo znaleźć farbę do poprawek.",
      ],
    },
  ],
  faq: [
    { q: "Ile farby potrzeba na 20 m²?", a: "Na 20 m² ścian i dwie warstwy przy 12 m² z litra potrzeba 20 × 2 ÷ 12 = 3,3 litra. Jeśli 20 m² ma podłoga pokoju, najpierw policz ściany. Ich powierzchnia jest zwykle dużo większa." },
    { q: "Ile m² pomaluję 1 litrem farby?", a: "To zależy od farby. Karta techniczna Śnieżki Eko podaje do 13 m² przy jednej warstwie, a Śnieżki beColour do 14 m². Przy dwóch warstwach wychodzi połowa." },
    { q: "Jak obliczyć powierzchnię ścian?", a: "Dodaj długość i szerokość, pomnóż przez dwa, a potem przez wysokość. Odejmij drzwi i okna. Pokój 4,5 × 3,4 m o wysokości 2,6 m ma 41,08 m² ścian przed odjęciem." },
    { q: "Czy wystarczy jedna warstwa farby?", a: "Często tak, jeśli odświeżasz ten sam kolor na ścianie w dobrym stanie. Przy zmianie koloru lub na nowym podłożu przyjmij dwie." },
    { q: "Ile farby potrzeba na sufit?", a: "Ustaw wysokość na zero i zaznacz sufit. 4,5 × 3,4 m to 15,3 m², a dwie warstwy przy 12 m² z litra wymagają 2,6 litra." },
    { q: "Czy szorstka ściana zużywa więcej farby?", a: "Tak. Szorstka lub chłonna ściana zużywa więcej farby. Przyjmij wydajność niższą niż na opakowaniu albo pomaluj na próbę jeden metr kwadratowy i policz na tej podstawie." },
    { q: "Co malować najpierw: sufit czy ściany?", a: "Najpierw sufit, potem ściany, a na końcu listwy i drzwi. Krople spadną wtedy na powierzchnie, które i tak będziesz malować." },
  ],
  appNote: "W Home Stories zapiszesz kolor i jego kod dla każdego pokoju w notatce. Każde opakowanie farby możesz dodać jako przedmiot z ceną i zdjęciem, a cena doliczy się do sumy projektu.",
  values: { length: 4.5, width: 3.4, height: 2.6, openings: 3.6, coats: 2, coverage: 12, tinSize: 5 },
  published: "2026-12-27",
};

export const pl: ToolLocale = {
  lang: "pl",
  ui: {
    numberLocale: "pl-PL",
    units: "Jednostki",
    metric: "Metryczne (m, cm, L)",
    imperial: "Imperialne (ft, in, US gal)",
    result: "Wynik",
    reset: "Przywróć wartości początkowe",
    invalid: "Wpisz w każde pole liczbę równą zero lub większą.",
    zero: "Wydajność, rozmiar płytki, liczba sztuk w opakowaniu i m² w paczce muszą być większe od zera.",
    presets: "Szybki wybór: {label}",
    rangeSep: " – ",
  },
  forms: {
    paint: {
      label: "Farba do pokoju",
      legends: ["Pokój", "Farba"],
      fields: {
        length: { label: "Długość pokoju" },
        width: { label: "Szerokość pokoju" },
        height: { label: "Wysokość ścian" },
        openings: { label: "Drzwi i okna do odjęcia", hint: "Ich łączna powierzchnia. Zostaw zero, żeby mieć zapas." },
        includeCeiling: { label: "Maluj też sufit" },
        coats: { label: "Liczba warstw", suffix: "warstwy" },
        coverage: { label: "Wydajność na jedną warstwę", hint: "Podana na puszce lub w karcie technicznej, w m² z litra." },
        tinSize: {
          label: "Pojemność opakowania",
          presets: [{ value: 3, label: "3 L" }, { value: 5, label: "5 L" }, { value: 10, label: "10 L" }],
        },
      },
      outputs: { walls: "Powierzchnia ścian", ceiling: "Powierzchnia sufitu (jeśli zaznaczona)", litres: "Potrzebna farba", tins: "Opakowania" },
    },
    flooring: {
      label: "Podłoga w paczkach",
      legends: ["Pokój", "Podłoga"],
      fields: {
        length: { label: "Długość pokoju" },
        width: { label: "Szerokość pokoju" },
        extraArea: { label: "Dodatkowa powierzchnia", hint: "Korytarz, wnęka lub szafa, zmierzone osobno." },
        wastePct: { label: "Zapas na docinki", suffix: "%", hint: "Większy przy jodełce, układaniu po skosie i wielu narożnikach." },
        packCoverage: { label: "m² w paczce", hint: "Podane na paczce lub na stronie produktu." },
      },
      outputs: {
        area: "Powierzchnia podłogi",
        areaWithWaste: "Powierzchnia z zapasem",
        packs: "Paczki",
        areaBought: "Paczki pokrywają",
        spare: "Zostaje",
      },
    },
  },
  page: {
    home: "Strona główna",
    hub: "Kalkulatory",
    breadcrumb: "Ścieżka nawigacji",
    toCalculator: "Przejdź do kalkulatora",
    formula: "Wzór",
    formulaNote: "Kalkulator liczy w Twojej przeglądarce. Niczego nie wysyła ani nie zapisuje.",
    assumptions: "Założenia, które możesz zmienić",
    sources: "Źródła",
    faq: "Częste pytania",
    otherCalculators: "Inne kalkulatory",
    moreInEnglish: "Więcej kalkulatorów po angielsku",
    ctaHeading: "Miej remont pod kontrolą",
    ctaBody: "Home Stories jest bezpłatne na iPhone'a i iPada i nie wymaga konta. Pro to opcjonalny jednorazowy zakup.",
    ctaButton: "Zobacz Home Stories",
  },
  hub: {
    path: "/pl/kalkulatory/",
    h1: "Kalkulatory do remontu",
    metaTitle: "Kalkulatory paneli i farby | Home Stories",
    metaDescription: "Bezpłatne kalkulatory do remontu: paczki paneli z zapasem na docinki oraz litry i opakowania farby na pokój. Ze wzorem, przykładem i źródłami.",
    intro: [
      "Dwa kalkulatory na pytania przed wyjazdem do sklepu: ile paczek paneli i ile farby kupić? Każdy pokazuje wzór, przykład i źródła.",
      "Wartości początkowe to przykłady. Wpisz liczby ze swojej paczki lub opakowania, a wynik będzie pasował do Twojego produktu.",
    ],
  },
  pages: [flooringPage, paintPage],
};
