import type { UseCaseLocaleFile } from "../useCases";

// Polski, w formie "ty" jak w App Store. Terminologia aplikacji zgodna z polską wersją:
// "przedmiot", "zadanie", "notatka", "dokument". Reguły: src/i18n/useCases.ts.
const pl: UseCaseLocaleFile = {
  locale: "pl",
  ui: {
    home: "Strona główna",
    useCases: "Zastosowania",
    trackHeading: "Co śledzisz w projekcie",
    stepsHeading: "Jak skonfigurować to w Home Stories",
    faqHeading: "Częste pytania",
    proNote:
      "Za darmo na iPhone'a i iPada (iOS 17 lub nowszy). Bez konta, działa offline. Pro to opcjonalny jednorazowy zakup: wykres budżetu i rzeczywistych kosztów, przypomnienia o zadaniach, eksport do PDF, synchronizacja iCloud i udostępnianie projektu.",
    heroCta: "Pobierz Home Stories za darmo",
    footerHeading: "Zacznij projekt już dziś",
    footerBody:
      "Home Stories to darmowa aplikacja do remontu na iPhone'a i iPada. Budżet, zadania, zdjęcia, notatki i dokumenty w jednym projekcie, na Twoim urządzeniu.",
    footerCta: "Pobierz Home Stories za darmo w App Store",
    otherHeading: "Inne zastosowania",
    moreInEnglish: "Więcej zastosowań (po angielsku)",
    readingHeading: "Czytaj dalej (po angielsku)",
  },
  hub: {
    metaTitle: "Aplikacja do remontu mieszkania i domu | Home Stories",
    metaDescription:
      "Prowadź remont na iPhonie i iPadzie: budżet, zadania i zdjęcia w jednym projekcie. Kuchnia, łazienka, dom do remontu i bieżące naprawy.",
    h1: ["Jedna aplikacja,", "każdy remont"],
    intro:
      "Home Stories trzyma budżet, zadania, zdjęcia, notatki i dokumenty projektu w jednym miejscu. Projekt może być kuchnią, łazienką, domem do generalnego remontu albo długą listą drobnych napraw. Wybierz remont, który Cię czeka.",
    imageAlt: "Rysunki budowlane na arkuszu sklejki opartym na koźle, obok ołówek, skalówka i kubek kawy",
    englishNote:
      "Poddasze, piwnica, dobudówka, garaż, ogród, wynajem i pozostałe zastosowania są na razie dostępne tylko po angielsku:",
    englishLink: "zobacz wszystkie zastosowania",
  },
  entries: [
    {
      slug: "kitchen-renovation",
      label: "Remont kuchni",
      h1: "Remont kuchni: budżet, fachowcy i zdjęcia w jednym miejscu",
      metaTitle: "Remont kuchni – budżet i planowanie | Home Stories",
      metaDescription:
        "Śledź remont kuchni na iPhonie: budżet, ceny sprzętu i blatu, kolejność prac, wyceny fachowców oraz zdjęcia przed remontem i po nim.",
      imageAlt: "Kuchnia z nowymi białymi szafkami i kamiennym blatem, podłoga jeszcze niewykończona",
      intro: [
        "Kuchnia to remont z największą liczbą osobnych pozycji: szafki, blat, sprzęt, zlew, baterie, płytki, oświetlenie, plus hydraulik, elektryk i monter kuchni. W Home Stories każda z nich staje się przedmiotem z ceną, więc suma bieżąca zawsze się zgadza.",
        "Kolejność jest równie ważna jak pieniądze. Woda, odpływ i prąd muszą być gotowe, zanim przyjdą szafki, a blat można zmierzyć dopiero, gdy szafki stoją. Ustaw każdy etap jako zadanie z datą w projekcie, a zobaczysz, który fachowiec czeka na poprzedniego.",
        "Jeśli wybierasz indukcję, zapytaj elektryka, czy potrzebny jest dodatkowy obwód. Jego wycena trafia do tego samego projektu.",
      ],
      track: [
        { title: "Każdy produkt z ceną", body: "Zrób zdjęcie zlewu w salonie lub udostępnij piekarnik z Safari. Cena, sklep i notatka trafiają do przedmiotu, a jego cena do sumy." },
        { title: "Robocizna osobno od materiałów", body: "Zapisz, co płacisz monterowi i elektrykowi, jako robociznę. Wtedy zobaczysz, co bardziej obciąża budżet: montaż czy materiały." },
        { title: "Wycena i zamówienie blatu", body: "Wycenę ze studia kuchennego, zamówienie blatu i dokument dostawy zapisujesz jako dokumenty w projekcie." },
        { title: "Kolejność fachowców", body: "Demontaż, instalacje wodne i elektryczne, tynkowanie i malowanie, szafki, pomiar blatu, montaż blatu, panel nad blatem, podłączenie. Jedno zadanie na etap." },
        { title: "Przed remontem i po nim", body: "Sfotografuj starą kuchnię, zanim ją zdemontujesz. Porównanie obok siebie na końcu to zdjęcie, które każdy chce zobaczyć." },
      ],
      steps: [
        "Utwórz projekt \"Kuchnia\" z datą rozpoczęcia i całym budżetem.",
        "Dodaj przedmiot dla każdej szafki, każdego sprzętu, blatu i baterii, gdy tylko je wybierzesz.",
        "Ustaw kolejność fachowców jako zadania z terminami.",
        "Zapisz każdą płatność jako materiał, robociznę lub wykonawcę.",
        "Rób zdjęcia na każdym etapie. Oś czasu buduje się sama.",
      ],
      screenshotAlt: "Lista przedmiotów w Home Stories: każdy produkt z ceną, razem z sumą projektu",
      faq: [
        { q: "Czy mogę śledzić budżet nowej kuchni na iPhonie?", a: "Tak. Utwórz projekt z budżetem i dodaj każdy sprzęt, szafkę i baterię jako przedmiot z ceną. Home Stories prowadzi sumę bieżącą. Aplikacja jest darmowa, działa offline i nie wymaga konta." },
        { q: "Czy potrzebuję pozwolenia na nową kuchnię?", a: "Przy samej wymianie mebli i sprzętu zwykle nie. Jeśli chcesz usunąć ścianę nośną, żeby otworzyć kuchnię, zleć obliczenia konstruktorowi i zapytaj w starostwie lub urzędzie miasta, czy potrzebne jest zgłoszenie czy pozwolenie. Zapisz obliczenia i odpowiedź jako dokumenty w projekcie." },
        { q: "Czy zobaczę, że kuchnia przekracza budżet?", a: "Suma bieżąca jest darmowa i zawsze widoczna. Wykres budżetu i rzeczywistych kosztów, który pokazuje nadchodzące przekroczenie, należy do opcjonalnego jednorazowego zakupu Pro." },
      ],
      howToName: "Jak skonfigurować projekt kuchni w Home Stories",
    },
    {
      slug: "bathroom-remodel",
      label: "Remont łazienki",
      h1: "Remont łazienki: od demontażu do ostatniej płytki",
      metaTitle: "Remont łazienki – planowanie i budżet | Home Stories",
      metaDescription:
        "Planuj remont łazienki na iPhonie i iPadzie: płytki, armatura i robocizna w jednym budżecie, hydroizolacja i czas schnięcia jako zadania, zdjęcia rur.",
      imageAlt: "Nowa biała wanna w remontowanej łazience, odsłonięte drewniane stelaże i miedziane rury w ścianie",
      intro: [
        "Łazienka to małe pomieszczenie z długą kolejnością. Demontaż, instalacja wodna, wylewka, hydroizolacja, schnięcie, układanie płytek i montaż muszą iść w tej kolejności, a duża część kosztów to praca, której nie widać, gdy płytki są już ułożone.",
        "Home Stories trzyma płytki, armaturę i robociznę w jednym budżecie, a kolejność jako zadania. Najważniejszy nawyk: zdjęcie każdej rury i hydroizolacji, zanim ściana zostanie zakryta. To zdjęcie może się przydać za pięć lat.",
      ],
      track: [
        { title: "Zdjęcia tego, co znika za płytkami", body: "Rury, hydroizolacja, odpływ podłogowy, ogrzewanie podłogowe. Rób je tego samego dnia, a trafią z datą na oś czasu." },
        { title: "Płytki w metrach kwadratowych", body: "Płytki, klej i fuga jako przedmioty. Zapisz nazwę, kolor i numer partii, żeby dokupione płytki pasowały." },
        { title: "Armatura i dokumenty", body: "Prysznic, toaleta i umywalka jako przedmioty, instrukcje i gwarancje jako dokumenty." },
        { title: "Czas schnięcia jako zadanie", body: "Wylewka i hydroizolacja muszą wyschnąć. Zadanie z datą pilnuje, żeby glazurnik nie zaczął o dzień za wcześnie." },
        { title: "Hydraulik i glazurnik osobno", body: "Zapisuj płatności dla każdego fachowca jako robociznę lub wykonawcę, a na końcu będziesz wiedzieć, ile kosztował każdy z nich." },
      ],
      steps: [
        "Utwórz projekt \"Łazienka\" z datą rozpoczęcia i budżetem.",
        "Sfotografuj łazienkę, zanim zacznie się demontaż.",
        "Dodaj płytki, armaturę i materiały jako przedmioty z cenami.",
        "Ustaw kolejność jako zadania, z czasem schnięcia jako osobnym zadaniem.",
        "Sfotografuj rury i hydroizolację, zanim ściany zostaną zakryte.",
      ],
      screenshotAlt: "Ekran projektu w Home Stories z osią czasu zdjęć i zadaniami z zapisanym czasem",
      faq: [
        { q: "Co fotografować podczas remontu łazienki?", a: "Wszystko, co przykryją płytki: rury wodne i kanalizacyjne, hydroizolację, odpływ podłogowy i kable w pobliżu prysznica. Te zdjęcia przydadzą się, jeśli później pojawi się wyciek." },
        { q: "Czy mogę zapisać numer partii płytek w aplikacji?", a: "Tak. Dodaj płytki jako przedmiot i wpisz nazwę, kolor i numer partii w notatce. Będziesz tego potrzebować, jeśli pęknie płytka i trzeba będzie dokupić nowe." },
        { q: "Czy Home Stories jest darmowe dla jednej łazienki?", a: "Tak. Projekty, przedmioty, zdjęcia, notatki, dokumenty i zadania są darmowe i bez limitu. Pro to opcjonalny jednorazowy zakup dla wykresu, przypomnień, eksportu PDF, synchronizacji iCloud i udostępniania." },
      ],
      howToName: "Jak skonfigurować remont łazienki w Home Stories",
    },
    {
      slug: "fixer-upper",
      label: "Dom do remontu",
      h1: "Dom do remontu? Remontuj go projekt po projekcie",
      metaTitle: "Remont domu – planowanie pokój po pokoju | Home Stories",
      metaDescription:
        "Remontuj dom, mieszkając w nim: zdjęcia każdego pokoju pierwszego dnia, najpierw dach, wilgoć i ogrzewanie, potem osobny budżet na każdy pokój.",
      imageAlt: "Pusty pokój w nowo kupionym starszym domu, poranne światło, gołe ściany i jeden karton",
      intro: [
        "Dom do remontu to nie jeden remont. To wiele małych, rozłożonych na kilka lat, podczas gdy w nim mieszkasz. Kolejność ma znaczenie: najpierw przecieki, bezpieczeństwo i ogrzewanie, a ładne pokoje później.",
        "Starsze budynki mogą zawierać azbest, na przykład w płytach eternitowych. Sprawdź to przed rozbiórką i zachowaj wynik w projekcie. Jeśli przed zakupem dom oglądał rzeczoznawca, jego raport to dobra lista na pierwszy projekt.",
        "W Home Stories każdy remont dostaje własny projekt, z własnym budżetem i zdjęciami.",
      ],
      track: [
        { title: "Zdjęcia pierwszego dnia", body: "Sfotografuj każdy pokój, zanim zaczniesz wypakowywać. Zawsze sprawdzisz, w jakim stanie był dom po zakupie." },
        { title: "Pilne, a co może poczekać", body: "Jeden projekt na pilne prace, osobne projekty na pokoje, które mogą poczekać." },
        { title: "Co jest w ścianach", body: "Gdy fachowiec otwiera ścianę lub podłogę, sfotografuj, co jest w środku, i dodaj nowy koszt jako przedmiot." },
        { title: "Lata paragonów", body: "Każda naprawa i ulepszenie z paragonem, w projekcie, do którego należy. Przydatne, gdy kiedyś sprzedasz dom." },
      ],
      steps: [
        "Utwórz projekt \"Pierwszy dzień\" i ufotografuj każdy pokój.",
        "Zapisz raport z inspekcji jako dokument.",
        "Utwórz projekt \"Pilne\" na dach, wilgoć, instalacje i ogrzewanie.",
        "Utwórz projekt na każdy pokój dla prac, które mogą poczekać.",
        "Dodaj każdą niespodziankę jako przedmiot ze zdjęciem.",
      ],
      screenshotAlt: "Lista projektów w Home Stories, każdy projekt z własnym budżetem",
      faq: [
        { q: "Od czego zacząć remont domu?", a: "Od tego, co jest niebezpieczne albo wpuszcza wodę: przecieki, instalacja elektryczna, ogrzewanie, dach. Wykończenie później." },
        { q: "Czy każdy pokój powinien mieć własny projekt?", a: "Tak, jeśli pokoje będą remontowane w różnych momentach. Każdy projekt ma wtedy własny budżet, zadania i oś czasu zdjęć." },
        { q: "Czy mogę zachować dane z wielu lat remontów?", a: "Tak. Lokalne kopie zapasowe i pełny eksport danych są darmowe. Synchronizacja iCloud (Pro) przenosi też projekty na Twoje inne urządzenia." },
      ],
      howToName: "Jak skonfigurować remont domu w Home Stories",
    },
    {
      slug: "home-repairs-and-maintenance",
      label: "Konserwacja domu",
      h1: "Prowadź rejestr napraw i konserwacji domu",
      metaTitle: "Rejestr konserwacji domu – aplikacja | Home Stories",
      metaDescription:
        "Zapisz każdą naprawę i konserwację domu: co zrobiono, przez kogo, za ile i kiedy trzeba to powtórzyć. Ze zdjęciami i fakturami.",
      imageAlt: "Wejście do otynkowanego domu z drewnianą drabiną opartą o ścianę, skrzynką narzędziową i rękawicami roboczymi na schodach",
      intro: [
        "Każdy dom gromadzi długą listę drobnych zadań: cieknąca bateria, rynna, przegląd kotła, drzwi, które się zacinają. Każde z osobna jest małe, ale razem stanowią dużą część tego, co dom kosztuje rocznie.",
        "W Home Stories tworzysz jeden projekt dla domu: każda naprawa to zadanie, a każdy wydatek to przedmiot. Gdy coś znów się zepsuje, sprawdzisz, kto to ostatnio naprawiał i ile to kosztowało.",
      ],
      track: [
        { title: "Każda drobna praca jako zadanie", body: "Co trzeba zrobić, z datą. Ukończone zadania zostają w rejestrze." },
        { title: "Kto to zrobił", body: "Notatka z nazwiskiem i numerem fachowca, przy zadaniu, które zrobił." },
        { title: "Co wraca cyklicznie", body: "Przegląd kotła, czyszczenie rynien, test czujek dymu. Utwórz zadanie na następny raz, gdy kończysz ten." },
        { title: "Koszty w ciągu roku", body: "Każda naprawa jako przedmiot, więc masz sumę za rok, gdy planujesz budżet na następny." },
      ],
      steps: [
        "Utwórz projekt \"Konserwacja\" dla domu.",
        "Dodaj każdą naprawę lub przegląd jako zadanie z datą.",
        "Zapisz koszt jako przedmiot.",
        "Zachowaj fakturę jako dokument i fachowca w notatce.",
      ],
      screenshotAlt: "Lista zadań w Home Stories z terminami i zapisanym czasem",
      faq: [
        { q: "Jak stworzyć plan konserwacji domu?", a: "Utwórz jeden projekt dla domu. Wpisz stałe prace jako zadania z datami, na przykład kocioł, rynny i czujki dymu, a każdą naprawę z ceną jako przedmiot. Fakturę zachowujesz jako dokument." },
        { q: "Czy aplikacja przypomni o kolejnym przeglądzie?", a: "Zadania z terminem są darmowe. Przypomnienia dla tych zadań należą do opcjonalnego jednorazowego zakupu Pro." },
        { q: "Czy widzę, co jest następne, bez otwierania aplikacji?", a: "Tak. Darmowe widżety na ekranie głównym pokazują postęp budżetu i co jest dalej." },
      ],
      howToName: "Jak stworzyć rejestr konserwacji domu w Home Stories",
    },
    {
      slug: "renovating-with-a-partner",
      label: "Remont we dwoje",
      h1: "Remont we dwoje w jednym wspólnym projekcie",
      metaTitle: "Remont we dwoje – aplikacja dla par | Home Stories",
      metaDescription:
        "Udostępnij projekt remontowy partnerowi lub rodzinie (Pro): ten sam budżet, zadania, przedmioty i zdjęcia na każdym iPhonie i iPadzie, przez iCloud.",
      imageAlt: "Kobieta w na wpół wyremontowanym pokoju, patrząca na kartki przyklejone do gołej ściany",
      intro: [
        "Większość kłótni przy remoncie dotyczy wydatków, których nikt nie zapisał, i decyzji, o których druga osoba nie wiedziała. Wspólny projekt pozwala uniknąć wielu z nich.",
        "Z Pro udostępniasz projekt w Home Stories partnerowi lub rodzinie. Oboje widzicie ten sam budżet, zadania, przedmioty i zdjęcia, a zmiany trafiają przez iCloud na telefon drugiej osoby.",
      ],
      track: [
        { title: "Jeden budżet", body: "Oboje wpisujecie, co płacicie. Suma bieżąca się zgadza, nawet po sobocie w markecie budowlanym." },
        { title: "Kto co robi", body: "Zadania z datami, żeby lista była jasna dla obojga." },
        { title: "Wybory w jednym miejscu", body: "Oboje udostępniacie produkty z Safari do projektu i decydujecie razem, widząc cenę." },
        { title: "Wasz własny iCloud", body: "Udostępnianie działa przez iCloud. Nie ma konta ani naszego serwera po drodze." },
      ],
      steps: [
        "Utwórzcie projekt i wspólnie ustawcie budżet.",
        "Kupcie Pro (jeden zakup, obejmuje Chmurę rodzinną).",
        "Udostępnijcie sobie projekt.",
        "Dodawajcie po drodze przedmioty, płatności i zdjęcia.",
      ],
      screenshotAlt: "Lista zadań w Home Stories z terminami i zapisanym czasem",
      faq: [
        { q: "Czy możemy z partnerem korzystać z tego samego projektu?", a: "Tak, z Pro. Udostępnianie projektu pozwala zaprosić partnera lub członka rodziny, a wszyscy widzą przez iCloud te same zadania, przedmioty i zdjęcia." },
        { q: "Czy oboje musimy kupić Pro?", a: "Pro to jeden zakup objęty Chmurą rodzinną, więc skorzystają z niego też osoby z Twojej grupy rodzinnej Apple." },
        { q: "Czy udostępnianie wymaga konta?", a: "Nie. Nie ma konta Home Stories. Udostępnianie i synchronizacja działają przez Wasz iCloud." },
      ],
      howToName: "Jak udostępniać projekt remontowy partnerowi w Home Stories",
    },
  ],
};

export default pl;