import type { Coffee, BlogPost, RoastingStep, Stat } from './types'

export const coffees: Coffee[] = [
  {
    id: '1',
    slug: 'etiopia-yirgacheffe-naturalna',
    name: 'Yirgacheffe Naturalna',
    origin: 'Etiopia',
    region: 'Yirgacheffe',
    altitude: '1800–2200 m n.p.m.',
    process: 'Naturalna',
    roast: 'Jasne',
    flavorNotes: ['jagoda', 'kwiat jaśminu', 'truskawka', 'ciemna czekolada'],
    description: 'Ikoniczna kawa z regionu Yirgacheffe, przetworzona metodą naturalną. Intensywny owocowy charakter z wyraźnymi nutami jagód i świeżo zrywanych kwiatów. Jedna z najbardziej rozpoznawalnych kaw specialty na świecie.',
    price: 72,
    inStock: true,
    featured: true,
    imageSrc: '/images/coffees/etiopia-yirgacheffe.jpg',
    acidity: 4,
    body: 3,
    sweetness: 5,
  },
  {
    id: '2',
    slug: 'kolumbia-huila-honey',
    name: 'Huila Honey',
    origin: 'Kolumbia',
    region: 'Huila',
    altitude: '1600–1900 m n.p.m.',
    process: 'Honey',
    roast: 'Jasno-Średnie',
    flavorNotes: ['morela', 'brązowy cukier', 'herbata czarna', 'migdał'],
    description: 'Kawa z departamentu Huila, przetworzona metodą honey. Złożony profil smakowy łączący słodycz dojrzałych owoców z delikatną kwasowością. Długie, miodowe zakończenie.',
    price: 68,
    inStock: true,
    featured: true,
    imageSrc: '/images/coffees/kolumbia-huila.jpg',
    acidity: 3,
    body: 3,
    sweetness: 4,
  },
  {
    id: '3',
    slug: 'kenia-nyeri-myta',
    name: 'Nyeri Washed',
    origin: 'Kenia',
    region: 'Nyeri',
    altitude: '1700–2000 m n.p.m.',
    process: 'Myta',
    roast: 'Jasne',
    flavorNotes: ['czarna porzeczka', 'pomelo', 'czarna herbata', 'marakuja'],
    description: 'Klasyczna kenia z okolic Nyeri — farmy na zboczach Mount Kenya. Charakterystyczna wielowymiarowa kwasowość z intensywnymi owocowymi aromatami. Czyste, precyzyjne i elektryzujące.',
    price: 78,
    inStock: true,
    featured: true,
    imageSrc: '/images/coffees/kenia-nyeri.jpg',
    acidity: 5,
    body: 2,
    sweetness: 3,
  },
  {
    id: '4',
    slug: 'etiopia-sidamo-anaerobowa',
    name: 'Sidamo Anaerobowa',
    origin: 'Etiopia',
    region: 'Sidamo',
    altitude: '1750–2100 m n.p.m.',
    process: 'Anaerobowa',
    roast: 'Jasne',
    flavorNotes: ['tropikalne owoce', 'ananans', 'mango', 'różowy pieprz'],
    description: 'Eksperymentalna fermentacja beztlenowa wydobywa z tej kawy intensywne tropikalne aromaty. Kawa dla poszukiwaczy wyjątkowych doznań smakowych. Śmiała, ekspresyjna, niezapomniana.',
    price: 85,
    inStock: true,
    featured: false,
    imageSrc: '/images/coffees/etiopia-sidamo.jpg',
    acidity: 4,
    body: 4,
    sweetness: 4,
  },
  {
    id: '5',
    slug: 'gwatemala-antigua-myta',
    name: 'Antigua Washed',
    origin: 'Gwatemala',
    region: 'Antigua',
    altitude: '1500–1800 m n.p.m.',
    process: 'Myta',
    roast: 'Jasno-Średnie',
    flavorNotes: ['karmel', 'orzech laskowy', 'jabłko', 'kakao'],
    description: 'Kawa z doliny Antigua — jednego z najbardziej znanych regionów kawowych. Wulkaniczna gleba nadaje jej wyjątkową mineralność. Zrównoważona, elegancka i bardzo przystępna.',
    price: 62,
    inStock: true,
    featured: false,
    imageSrc: '/images/coffees/gwatemala-antigua.jpg',
    acidity: 3,
    body: 3,
    sweetness: 4,
  },
  {
    id: '6',
    slug: 'brazylia-cerrado-naturalna',
    name: 'Cerrado Naturalna',
    origin: 'Brazylia',
    region: 'Cerrado',
    altitude: '900–1200 m n.p.m.',
    process: 'Naturalna',
    roast: 'Średnie',
    flavorNotes: ['mleczna czekolada', 'orzechy', 'rodzynki', 'karmel'],
    description: 'Brazylijska klasyka w najlepszym wydaniu. Doskonała jako espresso — kremowe body, niska kwasowość, intensywna słodycz. Kawa, która sprawdza się o każdej porze dnia.',
    price: 58,
    inStock: true,
    featured: false,
    imageSrc: '/images/coffees/brazylia-cerrado.jpg',
    acidity: 2,
    body: 5,
    sweetness: 4,
  },
  {
    id: '7',
    slug: 'kolumbia-nariño-myta',
    name: 'Nariño Washed',
    origin: 'Kolumbia',
    region: 'Nariño',
    altitude: '2000–2300 m n.p.m.',
    process: 'Myta',
    roast: 'Jasne',
    flavorNotes: ['brzoskwinia', 'żółta śliwka', 'miód', 'zielona herbata'],
    description: 'Jedna z najwyżej uprawianych kaw w Kolumbii. Ekstremalna wysokość uprawy spowalnia dojrzewanie ziaren, co skutkuje niezwykłą złożonością i delikatnością. Kawa dla koneserów.',
    price: 80,
    inStock: false,
    featured: false,
    imageSrc: '/images/coffees/kolumbia-narino.jpg',
    acidity: 4,
    body: 2,
    sweetness: 4,
  },
  {
    id: '8',
    slug: 'kenia-kirinyaga-honey',
    name: 'Kirinyaga Honey',
    origin: 'Kenia',
    region: 'Kirinyaga',
    altitude: '1600–1850 m n.p.m.',
    process: 'Honey',
    roast: 'Jasno-Średnie',
    flavorNotes: ['śliwka', 'tamaryndowiec', 'czarna herbata', 'wanilia'],
    description: 'Rzadko spotykana kenia przetworzona metodą honey. Zachowuje charakterystyczną kenijską intensywność, wzbogaconą o dodatkową słodycz i złożoność. Wyjątkowe i wielowymiarowe.',
    price: 82,
    inStock: true,
    featured: false,
    imageSrc: '/images/coffees/kenia-kirinyaga.jpg',
    acidity: 4,
    body: 3,
    sweetness: 4,
  },
]

export const featuredCoffees = coffees.filter(c => c.featured)

export const blogPosts: BlogPost[] = [
  {
    slug: 'co-to-jest-kawa-specialty',
    title: 'Co to jest kawa specialty i dlaczego warto ją pić?',
    excerpt: 'Kawa specialty to coś więcej niż napój — to historia konkretnego miejsca, farmy i człowieka, który ją uprawia. Dowiedz się, co wyróżnia specialty od masowej produkcji.',
    content: `
# Co to jest kawa specialty?

Specialty coffee, czyli kawa specialty, to termin określający kawę najwyższej jakości, która uzyska minimum 80 punktów w 100-punktowej skali oceny SCA (Specialty Coffee Association).

## Skąd pochodzi ta kawa?

Kawa specialty pochodzi ze ściśle określonych regionów geograficznych, często z pojedynczych farm lub kooperatyw. Każde ziarno można prześledzić — od krzewu przez procesowanie, aż po filiżankę.

## Co wyróżnia specialty od masowej produkcji?

Masowa produkcja kawy opiera się na mieszankach z wielu krajów, celując w jednorodny, przewidywalny smak. Specialty idzie w przeciwnym kierunku: celebruje różnorodność, terroir i wyjątkowość.

W Kavka pracujemy bezpośrednio z farmerami i importerami, którzy podzielają naszą filozofię. Każda partia jest oceniana i pal..."
    `,
    coverImage: '/images/blog/co-to-specialty.jpg',
    publishedAt: '2024-11-15',
    readingTime: 5,
    category: 'Pochodzenie',
    author: { name: 'Marta Kowalska', role: 'Head Roaster' },
  },
  {
    slug: 'metody-parzenia-porownanie',
    title: 'Pour over, Aeropress, French press — która metoda dla Ciebie?',
    excerpt: 'Każda metoda parzenia kawy wydobywa z niej inne cechy. Pomagamy wybrać tę, która najlepiej pasuje do Twojego stylu życia i ulubionych smaków.',
    content: `
# Metody parzenia kawy — przewodnik

Wybór metody parzenia to jedna z najważniejszych decyzji kawowych. Każda z nich wydobywa inny profil smakowy z tych samych ziaren.

## Pour Over (V60, Chemex)

Metoda przelewowa pozwala na pełną kontrolę procesu. Wymaga nieco wprawy, ale nagradza czystym, klarownym smakiem z wyraźnymi nutami owocowymi i kwiatowymi.

**Najlepsza dla:** Kaw jasno palonych, kaw z Etiopii i Kenii.

## Aeropress

Wszechstronna i wybaczająca błędy. Można parzyć szybko lub powoli, mocno lub delikatnie. Idealny podróżnik.

**Najlepsza dla:** Eksperymentowania, kaw środkowo palonych.

## French Press

Pełne body, olejki kawowe niefiltrowane — intensywny, kremowy kubek. Prosta obsługa.

**Najlepsza dla:** Kaw brazylijskich, mocniejszych profili.
    `,
    coverImage: '/images/blog/metody-parzenia.jpg',
    publishedAt: '2024-10-28',
    readingTime: 7,
    category: 'Parzenie',
    author: { name: 'Piotr Nowak', role: 'Q Grader' },
  },
  {
    slug: 'palenie-kawy-proces',
    title: 'Sztuka palenia kawy — co dzieje się podczas roastingu?',
    excerpt: 'Palenie kawy to alchemia zamieniająca zielone ziarna w aromatyczną brązową kawę. Odkryj, co się dzieje w bębnie palarni i jak wpływa to na Twój kubek.',
    content: `
# Sztuka palenia kawy

Zielona kawa to surowiec — bez charakteru i aromatu, który znamy. Palenie to kluczowy proces transformacji.

## Fazy palenia

**Suszenie (0–5 min):** Ziarna tracą wilgoć, temperatura rośnie powoli. Na tym etapie nic jeszcze nie widać, ale dużo się dzieje wewnątrz.

**Maillard (5–8 min):** Reakcje chemiczne między aminokwasami i cukrami tworzą setki związków aromatycznych. Ziarna brunatnieją.

**First Crack (ok. 9 min):** Charakterystyczny trzask — ekspansja ziaren, uwalnianie CO₂. To moment, w którym zaczyna się właściwa kawa specialty.

**Development Time:** Po first cracku decydujemy o charakterze kawy. Krótszy = więcej owoców i kwasowości. Dłuższy = więcej body i słodyczy.
    `,
    coverImage: '/images/blog/palenie-kawy.jpg',
    publishedAt: '2024-10-10',
    readingTime: 6,
    category: 'Palenie',
    author: { name: 'Marta Kowalska', role: 'Head Roaster' },
  },
  {
    slug: 'etiopia-historia-kawy',
    title: 'Etiopia — kolebka kawy i jej niesamowita historia',
    excerpt: 'Legenda Kaldiniego, dzikie lasy kawowe i pradawne ceremonie. Etiopia nie tylko dała światu kawę — wciąż robi ją najlepiej.',
    content: `
# Etiopia — ojczyzna kawy

Wszystko zaczęło się w Etiopii. Według legendy to pasterz Kaldi pierwszy zauważył, że jego kozy są wyjątkowo energiczne po zjedzeniu czerwonych owoców z pewnego krzewu.

## Dzika kawa

W Etiopii do dziś rośnie dzika kawa w lasach Kaffa — region, od którego prawdopodobnie pochodzi sama nazwa "coffee". Genetyczna różnorodność etiopskiej kawy jest niezrównana.

## Ceremonia kawowa

Etiopska ceremonia kawowa (buna) to ważny element kultury. Trwa nawet 3 godziny i obejmuje 3 rundy parzenia: "abol", "tona" i "baraka". To medytacja, nie spieszna kawa na wynos.

## Regiony

- **Yirgacheffe** — kwiatowe, owocowe, najsłynniejsze
- **Sidamo** — owocowe, złożone
- **Harrar** — naturalne, dzikie, winiarniane
- **Kaffa** — leśne nuty, kompleksowe
    `,
    coverImage: '/images/blog/etiopia-historia.jpg',
    publishedAt: '2024-09-20',
    readingTime: 8,
    category: 'Pochodzenie',
    author: { name: 'Piotr Nowak', role: 'Q Grader' },
  },
  {
    slug: 'mielenie-kawy-grubosci',
    title: 'Grubość mielenia kawy — dlaczego to ważne?',
    excerpt: 'Grubość mielenia to jeden z najważniejszych parametrów parzenia. Zbyt drobno = gorycz. Zbyt grubo = kwaśno. Dowiedz się jak to ugryźć.',
    content: `
# Grubość mielenia kawy

Grubość mielenia jest kluczowym parametrem, który decyduje o tym, jak szybko woda ekstrahuje substancje z kawy.

## Zasada ogólna

**Grubsze mielenie** = wolniejsza ekstrakcja = dobre dla metod z dłuższym kontaktem (french press, cold brew).

**Drobniejsze mielenie** = szybsza ekstrakcja = dobre dla espresso i krótkich metod.

## Tabela grubości

| Metoda | Grubość | Porównanie |
|--------|---------|------------|
| Espresso | bardzo drobne | mąka |
| Moka | drobne | cukier puder |
| V60 | średnio-drobne | sól kuchenna |
| Chemex | średnie-grubo | kawa mielona |
| French Press | grubo | sól morska |
| Cold Brew | bardzo grubo | kasza manna |
    `,
    coverImage: '/images/blog/mielenie-kawy.jpg',
    publishedAt: '2024-09-05',
    readingTime: 4,
    category: 'Parzenie',
    author: { name: 'Anna Wiśniewska', role: 'Barista Trainer' },
  },
  {
    slug: 'terroir-kawy-jak-miejsce-wplywa-na-smak',
    title: 'Terroir kawy — jak miejsce uprawy kształtuje smak',
    excerpt: 'Podobnie jak wino, kawa odzwierciedla miejsce swojego pochodzenia. Gleba, klimat, wysokość — wszystko to zostawia ślad w Twoim kubku.',
    content: `
# Terroir kawy

Terroir — słowo pożyczone od winiarzy — opisuje wpływ środowiska na smak produktu. W przypadku kawy terroir ma ogromne znaczenie.

## Wysokość uprawy

Im wyżej, tym wolniej dojrzewają ziarna. Wolniejsze dojrzewanie = więcej czasu na akumulację cukrów i aromatów = bardziej złożona kawa.

Powyżej 1800 m n.p.m. zazwyczaj znajdziemy kawy o wyraźnej kwasowości i intensywnych aromatach owocowych.

## Gleba

Wulkaniczna gleba Gwatemali i Kostaryki nadaje kawom mineralny charakter. Czerwona gleba kenijska z dużą zawartością żelaza przyczynia się do charakterystycznej "kenijskiej" intensywności.

## Klimat

Kawa potrzebuje "pasa kawowego" — strefy między 25°N a 25°S — gdzie temperatura jest stabilna, deszcze regularne, a mrozy nieobecne.
    `,
    coverImage: '/images/blog/terroir-kawy.jpg',
    publishedAt: '2024-08-18',
    readingTime: 6,
    category: 'Pochodzenie',
    author: { name: 'Marta Kowalska', role: 'Head Roaster' },
  },
]

export const roastingSteps: RoastingStep[] = [
  {
    number: '01',
    title: 'Selekcja Zielonej Kawy',
    description: 'Każda partia zaczyna się od starannego wyboru. Oceniamy próbki od zaufanych importerów, sprawdzamy raporty z farm, analizujemy wyniki cuppingu. Trafia do nas tylko kawa z wynikiem powyżej 84 punktów SCA.',
  },
  {
    number: '02',
    title: 'Profilowanie',
    description: 'Przed każdym paleniem opracowujemy indywidualny profil termiczny dla danej odmiany i procesowania. Testujemy różne krzywe temperatur i czasy development, szukając optymalnego okna ekstrakcji.',
  },
  {
    number: '03',
    title: 'Palenie',
    description: 'W bębnie palarni kawa przechodzi przez fazy suszenia, reakcji Maillarda i first cracku. Monitorujemy każdy parametr w czasie rzeczywistym. Małe partie zapewniają precyzję i powtarzalność.',
  },
  {
    number: '04',
    title: 'Degassing & Quality Control',
    description: 'Świeżo palona kawa potrzebuje czasu. Po 5-10 dniach degassingu przeprowadzamy końcowy cupping QC. Tylko kawa spełniająca nasze standardy trafia do sprzedaży.',
  },
]

export const stats: Stat[] = [
  { value: 8, suffix: '+', label: 'krajów pochodzenia' },
  { value: 3, suffix: '+', label: 'lata doświadczenia' },
  { value: 12, suffix: '', label: 'partii tygodniowo' },
  { value: 87, suffix: '+', label: 'średni wynik SCA' },
]
