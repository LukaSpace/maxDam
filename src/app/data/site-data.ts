export interface Product {
  slug: string;
  name: string;
  category: 'passenger' | 'truck';
  eyebrow: string;
  shortDescription: string;
  description: string;
  image: ImageProperties;
  image2?: ImageProperties;
  features: string[];
  badge?: string;
}

export interface ImageProperties {
  path: string;
  isHorizontal: boolean;
}

export const company = {
  name: 'MAX-DAM Damian Czmok',
  tagline: 'Autoryzowany Sprzedawca i Serwis Ceccato',
  description: 'Jesteśmy autoryzowanym partnerem włoskiej firmy Ceccato. Od 2005 roku nasza firma zajmuje się sprzedażą, montażem oraz serwisem myjni automatycznych oraz urządzeń wysokociśnieniowych. Wspieramy inwestorów i przedsiębiorców w wyborze nowoczesnych systemów myjących. Pomagamy dobrać rozwiązanie do potrzeb obiektu, rodzaju pojazdów i planowanej skali działalności. Następnie oferujemy wsparcie w montażu, uruchomieniu i serwisowaniu urządzeń. Zakres naszej działalności obejmuje teren całego kraju.',
  phone: '+48 668 401 280',
  email: 'damczm@wp.pl',
  address: 'ul. Tokarska 12, 44-151 Gliwice',
};

export const products: Product[] = [
  {
    slug: 'cl-202',
    name: 'CL 202',
    category: 'passenger',
    eyebrow: 'Dolce vita zaczyna się tutaj',
    shortDescription: 'Kompaktowy i wydajny system do mycia pojazdów.',
    description: 'Model CL202 to podstawowa wersja w tej serii, zaprojektowana z myślą o osobach poszukujących kompaktowego i wydajnego systemu do mycia pojazdów.',
    image: { path: '../assets/images/cl202-main.avif', isHorizontal: true },
    image2: { path: '../assets/images/cl202-second.png', isHorizontal: true },
    features: ['Poziome suszenie z podążaniem za kształtem pojazdu',
      'Suszenie boczne',
      'Szczotkowy myjnik kół',
      'Instalacja dla 2 środków chemicznych (z możliwością rozszerzenia do 3)',
      'Szczotki piankowe typu „Carlite”'],
    badge: '' // additional badge on the product card, e.g. "Popularny wybór" or "Myjnie osobowe"
  },
  {
    slug: 'cl-203',
    name: 'CL 203',
    category: 'passenger',
    eyebrow: 'Poziom podstawowy, wygoda premium',
    shortDescription: 'Optymalna wydajność z efektownym wzornictwem.',
    description: 'Model CL203 łączy optymalną wydajność z efektownym wzornictwem, a boczne oświetlenie LED podnosi komfort korzystania z urządzenia.',
    image: { path: '../assets/images/cl203-main.avif', isHorizontal: true },
    image2: { path: '../assets/images/cl203-second.png', isHorizontal: false },
    features: ['Mycie wysokociśnieniowe oraz suszenie w płaszczyźnie poziomej i bocznej',
      'System Wheelmaster ze zintegrowaną funkcją mycia wysokociśnieniowego',
      'Wbudowana pompa wysokociśnieniowa o mocy 5,5 kW (dostępna również opcja z pompą zewnętrzną o mocy 7,5 kW)',
      'Fabrycznie przystosowany do obsługi 5 środków chemicznych',
      'Zintegrowany system oświetlenia LED'],
  },
  {
    slug: 'hydrus',
    name: 'Hydrus',
    category: 'passenger',
    eyebrow: 'Włoski design dla pełnego światła wnętrza',
    shortDescription: 'Kwintesencja niezawodności, innowacyjności.',
    description: 'Hydrus marki Ceccato to kwintesencja niezawodności, innowacyjności oraz dbałości o środowisko naturalne. Dzięki szerokiej gamie dostępnych opcji jest to najbardziej elastyczny system w ofercie firmy Ceccato, który można w pełni dostosować do indywidualnych potrzeb.',
    image: { path: '../assets/images/hydrus-main.png', isHorizontal: true },
    image2: { path: '../assets/images/hydrus-second.png', isHorizontal: true },
    features: [
      'V-STREAM — belka może odchylać się pod kątem do 90° względem tylnej szyby, umożliwiając nanoszenie chemii i mycie wysokociśnieniowe, także pod spojlerem.',
      'POWER TECH ULTRA HP — w modelu 270 system wykorzystuje do 16 rotacyjnych dysz Hydraflex na poziomej belce natryskowej oraz 16 dysz pionowych — po 8 z każdej strony.',
      'PROWADNICE KÓŁ Z PODŚWIETLENIEM LED — oświetlenie ułatwia kierowcy prawidłowe ustawienie pojazdu i podkreśla wygląd myjni.',
      'SHAPE FIT SYSTEM — dwukierunkowe wychylanie szczotek pomaga dokładnie umyć trudno dostępne miejsca w tylnej części pojazdu.',
      'RAIN FOAM — podświetlana kaskada aktywnej piany pokrywa pojazd grubą warstwą i tworzy kolorowy efekt wizualny.',
      'WHEEL MASTER HP — specjalistyczny system do mycia kół, paneli bocznych i całej dolnej części pojazdu.'
    ],
  },
  {
    slug: 'pegasus',
    name: 'Pegasus',
    category: 'passenger',
    eyebrow: 'Luksus i technologia w każdej kropli',
    shortDescription: 'System mycia z innowacyjnym skanowaniem 3D dla doskonałych efektów mycia i suszenia.',
    description: 'Dzięki innowacyjnemu systemowi skanowania 3D, który odwzorowuje profil każdego mytego pojazdu, urządzenie Pegasus firmy Ceccato zapewnia doskonałe efekty mycia i suszenia, a także wyposażone jest w niezwykle inteligentny (SMART) interfejs użytkownika.',
    image: { path: '../assets/images/pegasus-main.png', isHorizontal: true },
    image2: { path: '../assets/images/pegasus-second.png', isHorizontal: true },
    features: [
      'WHEEL MASTER HP — system przeznaczony do mycia kół, paneli bocznych oraz dolnych partii nadwozia.',
      'POWER TECH ULTRA HP — w modelu 270 wykorzystuje do 16 obrotowych dysz Hydraflex na poziomej rampie natryskowej oraz 16 dysz pionowych — po 8 z każdej strony.',
      '3D PROFILE CONTROL — fotokomórki Pegasus Galaxy wykrywają i zapisują profil pojazdu, a następnie dostosowują do niego fazy mycia i suszenia.',
      'SHAPE FIT SYSTEM — dwukierunkowe wychylanie szczotek pomaga dokładnie myć trudno dostępne miejsca na karoserii.',
      'RAIN FOAM — podświetlana diodami LED kaskada pokrywa pojazd grubą warstwą aktywnej piany i tworzy efekt wizualny.',
      'FREE TOUCH HP — system bezdotykowy wykorzystuje obrotowe, ustawione pod kątem dysze wysokociśnieniowe o ciśnieniu 70 barów.'
    ]
  },
  {
    slug: 'hyperion',
    name: 'Hyperion',
    category: 'passenger',
    eyebrow: 'Podwójny portal Ceccato',
    shortDescription: 'System z dwiema bramami, umożliwiając umycie i osuszenie pojazdu w niespełna 3 minuty.',
    description: 'Hyperion Galaxy firmy Ceccato to system z dwiema bramami, który skraca czas obsługi o 20–40%, umożliwiając umycie i osuszenie pojazdu w niespełna 3 minuty dzięki programowi dwuprzejazdowemu. To połączenie mocy, precyzji i designu w elastycznym, ultraszybkim rozwiązaniu – stworzonym z myślą o użytkownikach oczekujących maksymalnej wydajności, a jednocześnie oferującym spektakularne wrażenia wizualne. Podświetlane wyświetlacze prezentujące komunikaty oraz etapy procesu mycia, dynamiczne oświetlenie LED, które prowadzi użytkownika i przyciąga wzrok, zaawansowana technologia zapewniająca perfekcyjną czystość, aplikacja umożliwiająca zdalne zarządzanie systemem i jego monitorowanie.',
    image: { path: '../assets/images/hyperion-main.png', isHorizontal: true },
    image2: { path: '../assets/images/hyperion-second.png', isHorizontal: false },
    features: [
      'WHEEL MASTER HP — system do mycia kół, paneli bocznych oraz dolnych partii nadwozia, zapewniający kompleksowe oczyszczenie.',
      'POWER TECH ULTRA HP — w modelu 270 wykorzystuje do 16 rotacyjnych dysz Hydraflex na poziomej rampie natryskowej oraz 16 dysz pionowych — po 8 z każdej strony.',
      'PROWADNICE KÓŁ Z PODŚWIETLENIEM LED — oświetlenie ułatwia prawidłowe ustawienie pojazdu i podkreśla wygląd myjni.',
      'SYSTEM SHAPE FIT — dwukierunkowe wychylanie szczotek pomaga dokładnie myć trudno dostępne miejsca na karoserii.',
      'RAIN FOAM — kaskada piany z podświetleniem LED tworzy wyrazisty, kolorowy efekt wizualny.',
      'TURBO SIDE DRYER (TSD) — eliminuje martwe strefy suszenia i zapewnia równomierny przepływ powietrza, płynnie łącząc go z pionowymi strumieniami.'
    ]
  },
  {
    slug: 'polar',
    name: 'Polar',
    category: 'truck',
    eyebrow: 'Pojazdy ciężarowe i użytkowe',
    shortDescription: 'System mycia zaprojektowany z myślą o pojazdach ciężarowych, autobusach i flotach.',
    description: 'Polar jest synonimem niezawodności, praktyczności i solidności. Niskie koszty utrzymania oraz elastyczne opcje konfiguracji czynią go idealnym narzędziem, odpowiadającym na wymagania sektora „ciężkiego”.',
    image: { path: '../assets/images/baltic-main.png', isHorizontal: true },
    image2: { path: '../assets/images/baltic-second.png', isHorizontal: true },
    features: [
      'HP — System mycia pod wysokim/średnim ciśnieniem, dostępny w wersji do mycia bocznego lub w wariancie zapewniającym pełne pokrycie powierzchni.',
      'MYCIE PODWOZIA — Możliwość integracji z różnymi rozwiązaniami do mycia podwozia pod wysokim/średnim ciśnieniem.',
      'SZYNY I PROWADNICE KÓŁ — Szyny jezdne wykonane są ze stali o profilu kolejowym (standard), a opcjonalnie dostępne są rurowe prowadnice kół.',
    ],
  }
];

export const imagePlaceholders = {
  passenger: 'https://images.unsplash.com/photo-1605164598708-25701594473e',
  truck: 'https://images.unsplash.com/photo-1703130931625-832a67f5ed99',
  facility: 'https://scontent.fktw4-1.fna.fbcdn.net/v/t39.30808-6/509355527_30009053738743431_5480860429020763634_n.jpg'
};
