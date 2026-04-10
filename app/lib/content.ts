export type Slope = {
  slug: string;
  name: string;
  location: string;
  country: string;
  region: string;
  bestFor: string;
  travelTime: string;
  atmosphere: string;
  level: string;
  lifts: string;
  parking: string;
  gastronomy: string;
  school: string;
  rental: string;
  family: string;
  lodging: string;
  opinion: string;
  intro: string;
  strengths: string[];
  dayPlan: string[];
  faq: {
    question: string;
    answer: string;
  }[];
};

export const slopes: Slope[] = [
  {
    slug: "kasprowy-start",
    name: "Kasprowy Start",
    location: "Zakopane, Polska",
    country: "Polska",
    region: "Podhale",
    bestFor: "pierwszy wyjazd, rodziny i spokojny start",
    travelTime: "latwy do zaplanowania weekend lub 2-3 dni",
    atmosphere: "spokojny, rodzinny, bez nadmiaru chaosu",
    level: "poczatkujace i srednie",
    lifts: "krzeselkowy + talerzyki",
    parking: "duzy, platny, blisko wejscia",
    gastronomy: "karczma i szybki bar",
    school: "tak, lekcje indywidualne i grupowe",
    rental: "na miejscu",
    family: "strefa nauki i lagodna gorka",
    lodging: "pensjonaty i apartamenty",
    opinion:
      "Dobre miejsce na pierwszy kontakt z osrodkiem gorskim. Logistyka i infrastruktura realnie ulatwiaja start.",
    intro:
      "Modelowy osrodek na pierwszy kontakt z wyjazdem narciarskim. Latwy do zaplanowania, przewidywalny i przyjazny dla osob, ktore nie chca zaczynac od chaosu.",
    strengths: [
      "prosta logistyka na start bez nadmiaru stresu",
      "czytelny uklad osrodka dla osob poczatkujacych",
      "zaplecze rodzinne i szkolkowe w jednym miejscu",
    ],
    dayPlan: [
      "Rano przyjazd odpowiednio wczesnie, zeby spokojnie zaparkowac i odebrac sprzet.",
      "Pierwsza czesc dnia przeznacz na lagodniejsze trasy albo lekcje z instruktorem.",
      "Srodek dnia wykorzystaj na przerwe i szybka ocene, czy grupa chce dalej cwiczyc czy ruszac wyzej.",
      "Popoludnie zostaw na powtorzenie najlepszych odcinkow zamiast chaotycznego szukania nowych miejsc.",
    ],
    faq: [
      {
        question: "Czy Kasprowy Start nadaje sie na pierwszy wyjazd na narty?",
        answer:
          "Tak. To kierunek ustawiony pod spokojne wejscie w jazde, z latwa logistyka, szkolka na miejscu i trasami, ktore nie przytlaczaja na starcie.",
      },
      {
        question: "Na ile dni najlepiej planowac wyjazd do Kasprowego Startu?",
        answer:
          "Najwygodniej traktowac go jako weekend albo 2-3 dni. To wystarcza, zeby skorzystac z osrodka bez poczucia, ze plan jest zbyt napiety.",
      },
      {
        question: "Czy ten stok jest dobry dla rodzin z dziecmi?",
        answer:
          "Tak, bo ma strefe nauki, lagodniejsza gore i infrastrukture, ktora pomaga utrzymac spokojniejszy rytm dnia.",
      },
    ],
  },
  {
    slug: "polana-pelnia",
    name: "Polana Pelnia",
    location: "Szczyrk, Polska",
    country: "Polska",
    region: "Beskid Slaski",
    bestFor: "osoby po pierwszych lekcjach i bardziej aktywny dzien na stoku",
    travelTime: "dobry kierunek na weekend lub krotszy city break w gorach",
    atmosphere: "bardziej sportowy, ale nadal wygodny i uporzadkowany",
    level: "srednie i bardziej sportowe",
    lifts: "nowoczesne kanapy",
    parking: "kilka stref, szybki dojazd",
    gastronomy: "restauracja i taras widokowy",
    school: "przy dolnej stacji",
    rental: "premium i serwis",
    family: "dobra logistyka i zaplecze",
    lodging: "hotele i apartamenty do 10 minut",
    opinion:
      "Osrodek dla ludzi, ktorzy chca juz wiecej niz tylko pierwszego zjazdu. Dobry balans miedzy komfortem, sportem i klimatem.",
    intro:
      "Kierunek dla osob, ktore maja juz za soba pierwsze dni na nartach i szukaja osrodka, gdzie da sie laczyc wygode z bardziej sportowym rytmem dnia.",
    strengths: [
      "lepszy balans miedzy komfortem a sportowym charakterem tras",
      "sprawna infrastruktura przy bardziej dynamicznym dniu",
      "mocniejsza oferta dla osob, ktore chca juz jezdzic wiecej",
    ],
    dayPlan: [
      "Przyjazd rano i szybkie wejscie na stok daja najwieksza szanse na wykorzystanie najlepszego okna warunkow.",
      "Pierwsza polowe dnia warto przeznaczyc na glowniejsze trasy i oswojenie rytmu osrodka.",
      "Przerwa w srodku dnia dobrze dziala jako moment na odpoczynek i decyzje, czy dalej isc w sportowe odcinki.",
      "Koncowke dnia mozna zamknac spokojniejszym przejazdem i posilkowac sie infrastruktura przy dolnej stacji.",
    ],
    faq: [
      {
        question: "Dla kogo Polana Pelnia jest najlepszym wyborem?",
        answer:
          "Najbardziej dla osob, ktore maja juz za soba pierwsze lekcje lub pierwsze wyjazdy i chca wejsc poziom wyzej bez przeskoku w zbyt trudny resort.",
      },
      {
        question: "Czy Polana Pelnia nadaje sie na weekend?",
        answer:
          "Tak. To dobry kierunek na intensywny weekend, bo pozwala polaczyc szybka logistyke z bardziej aktywnym planem dnia na stoku.",
      },
      {
        question: "Czy na tym stoku jest zaplecze dla rodzin?",
        answer:
          "Tak, ale jego najmocniejsza strona to raczej polaczenie wygody i bardziej sportowego charakteru niz bardzo spokojny rodzinny profil.",
      },
    ],
  },
  {
    slug: "alpejski-kadr",
    name: "Alpejski Kadr",
    location: "Tyrol, Austria",
    country: "Austria",
    region: "Tyrol",
    bestFor: "dluzszy wyjazd, rozne poziomy jazdy i pelne doswiadczenie resortu",
    travelTime: "najlepiej planowac jako wyjazd kilkudniowy lub tygodniowy",
    atmosphere: "duzy resort, mocny klimat alpejski i szersza oferta po stoku",
    level: "od easy do expert",
    lifts: "gondole, kanapy, szybki transfer",
    parking: "parkingi przy glownych stacjach",
    gastronomy: "schroniska i lokale apres-ski",
    school: "miedzynarodowi instruktorzy",
    rental: "kilka punktow w dolinie",
    family: "trasy rodzinne i strefy zabaw",
    lodging: "hotele i chalet'y",
    opinion:
      "Material na przyszle rozwiniecie projektu poza Polske. Tu wartosc zyskuje nie tylko opis tras, ale cala ocena wyjazdu.",
    intro:
      "Szablon pod przyszle rozwinięcie zagranicznych kierunkow. W tego typu osrodku liczy sie juz nie tylko sam stok, ale pelna ocena calego wyjazdu i jego logistyki.",
    strengths: [
      "szeroka oferta tras i pelne doswiadczenie resortowe",
      "mocne zaplecze dla grup o roznym poziomie jazdy",
      "duzo wiekszy potencjal na rozbudowane wyjazdy kilkudniowe",
    ],
    dayPlan: [
      "Pierwszy dzien warto potraktowac jako wejscie w uklad resortu i rozpoznanie glownych sektorow.",
      "Kolejne dni powinny byc planowane blokami, z jasnym podzialem na jazde, przerwy i logistyke transferow.",
      "Przy duzym resorcie dobrze z gory ustalic punkty spotkania i tempo dnia dla calej grupy.",
      "Wieczor warto wykorzystac na regeneracje albo apres-ski, bo w takim wyjezdzie cala otoczka ma realne znaczenie.",
    ],
    faq: [
      {
        question: "Czy Alpejski Kadr to dobry kierunek na krotki weekend?",
        answer:
          "Raczej nie jako bardzo krotki wypad. Ten typ resortu najlepiej wykorzystac podczas wyjazdu kilkudniowego albo tygodniowego.",
      },
      {
        question: "Dla kogo ten resort ma najwiekszy sens?",
        answer:
          "Dla osob, ktore chca polaczyc jazde o roznej skali trudnosci z pelnym doswiadczeniem wyjazdu, noclegami, gastronomia i klimatem duzego osrodka.",
      },
      {
        question: "Czy taki osrodek nadaje sie dla mieszanej grupy?",
        answer:
          "Tak, bo szeroka oferta tras i infrastruktury zwykle ulatwia ulozenie dnia dla osob o roznym poziomie zaawansowania.",
      },
    ],
  },
];

export const starterGuides = [
  {
    title: "Pierwszy raz na stoku",
    text: "Od czego zaczac, jaki osrodek wybrac i jak nie zniechecic sie po pierwszym dniu.",
  },
  {
    title: "Jak przygotowac sie na wyjazd",
    text: "Checklista rzeczy, plan dnia i logistyka, ktora robi roznice na miejscu.",
  },
  {
    title: "Jak ubrac sie na narty",
    text: "Warstwy, komfort termiczny i rzeczy, na ktorych nie warto oszczedzac.",
  },
  {
    title: "Jak wybrac szkolke",
    text: "Jak sprawdzic oferte, instruktora i warunki nauki zanim wydasz pieniadze.",
  },
  {
    title: "Jak dobrac sprzet",
    text: "Narty, buty, kask i gogle dobrane do poziomu, a nie do przypadkowej mody.",
  },
  {
    title: "Najczestsze bledy poczatkujacych",
    text: "Za trudny stok, zly ubior, kiepska logistyka i brak planu na pierwszy wyjazd.",
  },
];

export const newsItems = [
  {
    meta: "Zawody amatorskie",
    title: "Lokalne zawody, rodzinne weekendy i wydarzenia dla tych, ktorzy chca wejsc w klimat",
    text: "Wyselekcjonowane informacje zamiast przypadkowego szumu z internetu.",
  },
  {
    meta: "Eventy narciarskie",
    title: "Otwarcia sezonu, testy sprzetu i akcje marek w gorach",
    text: "Wydarzenia, ktore maja sens dla odbiorcy i moga wspierac rozwoj marki.",
  },
  {
    meta: "Apres-ski i klimat",
    title: "Miejsca i wydarzenia, ktore buduja pelne doswiadczenie wyjazdu",
    text: "Nie tylko jazda, ale tez atmosfera, ludzie i miejsca, do ktorych chce sie wracac.",
  },
  {
    meta: "Newsy ze stokow",
    title: "Zmiany tras, wydarzenia specjalne, warunki i ruchy partnerow",
    text: "Przyszly blok pod szybkie publikacje z wyciagow, stron osrodkow i social mediow.",
  },
];

export const roadmap = [
  "Mapa stokow",
  "Wyszukiwarka stokow",
  "Rankingi i oceny",
  "Kalendarz wydarzen",
  "Blog",
  "Strefa wspolprac i partnerow",
  "Polska",
  "Europa i swiat",
];

export function getSlopeBySlug(slug: string) {
  return slopes.find((slope) => slope.slug === slug);
}
