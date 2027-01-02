import type { PrintArtKey } from './print-art';

export type CaseCategory = 'Pro klienta' | 'Vlastní produkt' | 'Startup Support';

/** A screenshot; `mobile` is the same screen on a phone, shown to phones instead. */
export interface CaseScreen {
  src: string;
  alt: string;
  width: number;
  height: number;
  mobile?: { src: string; width: number; height: number };
}

export interface CaseChapter {
  title: string;
  text: string[];
  /**
   * 'phones' stands phone screens beside the text, 'side' one computer screen;
   * otherwise screens fill the width below it.
   */
  layout?: 'phones' | 'side';
  screens: CaseScreen[];
}

export type JourneyIcon = 'cart' | 'card' | 'pack' | 'pickup' | 'courier' | 'person';

export interface CaseStudy {
  slug: string;
  name: string;
  client: string;
  kicker: string;
  category: CaseCategory;
  status: 'V provozu' | 'Ve vývoji' | 'V přípravě';
  /** The live site, for projects that are running. */
  url?: string;
  /** Partner organisations shown with logos (files in public/logos/). */
  partners?: { name: string; logo?: string; height?: number }[];
  /** Printed object shown in place of a screenshot. */
  art?: PrintArtKey;
  summary: string;
  /** Search snippet when the summary is too long or short for one (140–160 chars). */
  metaDescription?: string;
  /** Browser and search title, when the name and the kicker do not say it. */
  metaTitle?: string;
  /** Opening picture and story drawn by their own components (see the case page). */
  custom?: 'billing' | 'depogp';
  image?: string;
  /** Opening picture of the case page; without it the page uses `image`. */
  cover?: { src: string; alt: string; phone?: string };
  tags: string[];
  /**
   * Measured outcomes shown as big numbers ("6 týdnů" / "od zadání po provoz").
   * Only real, client-confirmed figures; leave out rather than estimate.
   */
  facts?: { value: string; label: string }[];
  /** The one result its card shows in the overview; the same rules as for `facts`. */
  outcome?: { value: string; label: string };
  /** A client's own words, with their consent. */
  quote?: { text: string; name: string; role: string };
  /** When the case page last changed (YYYY-MM-DD); feeds the sitemap. */
  updated?: string;
  /** Projects without detail content render as a card only (no /reference/[slug] page). */
  detail?: {
    problem: string[];
    solution: string[];
    /** Optional measurable outcome. Leave out rather than invent numbers. */
    result?: string[];
    pipeline?: { title: string; sub: string }[];
    /** Separate tools the client would need without the system, against the system itself. */
    replaces?: {
      title: string;
      /** The system's side: the client's logo (black, turned white on the dark card). */
      logo: { src: string; alt: string; width: number; height: number };
      /** `icon` is a file in public/logos/tools/; without it the row stands for paper. */
      rows: { what: string; before: string; icon?: string; after: string }[];
    };
    /** One order's way through the system: shared steps, then the places it can end (at most three). */
    journey?: {
      title: string;
      steps: { icon: JourneyIcon; title: string; text: string }[];
      ends: { icon: JourneyIcon; title: string; text: string }[];
    };
    /** The system shown screen by screen. */
    chapters?: CaseChapter[];
    /** Small print under the screens, e.g. that the data in them is made up. */
    chaptersNote?: string;
    /** What happened with the system after launch, newest last. Only dated, documented work. */
    care?: { title: string; text: string[]; log: { when: string; what: string }[] };
    /** Slug of a service whose starting price the page names (its `priceHint`). */
    priceOf?: string;
    stack: string[];
    services: string[];
  };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'zephyron-billing',
    updated: '2027-01-01',
    name: 'Zephyron Billing',
    client: 'Zephyron Tech, používáme sami',
    kicker: 'Vlastní fakturace napojená na banku',
    category: 'Vlastní produkt',
    status: 'V provozu',
    custom: 'billing',
    metaTitle: 'Fakturační systém na míru napojený na banku',
    metaDescription:
      'Jak jsme si postavili vlastní fakturaci: páruje platby z banky, čte faktury z e-mailu a sama posílá opakované faktury. Ukázka interního systému na míru.',
    summary:
      'Fakturační systém, který jsme si postavili na míru. Páruje platby s bankou, přijaté faktury si bere z e-mailu a opakované posílá sám.',
    image: '/screenshots/billing/nahled.webp',
    tags: ['Interní systém', 'Integrace', 'Automatizace'],
    outcome: { value: '0 Kč', label: 'za další uživatele a doklady' },
    facts: [
      { value: '13 dní', label: 'od první verze po první vystavenou fakturu' },
      { value: '0 Kč', label: 'za další uživatele, klienty a doklady' },
      { value: '1 účet', label: 'pro přihlášení do všech interních systémů' },
    ],
    detail: {
      problem: [
        'Faktury jsme vystavovali v hotové službě. Přijaté doklady ale byly jinde, platby v bance a každá další potřeba znamenala vyšší tarif nebo ruční práci.',
        'Chtěli jsme jedno místo, kde uvidíme příjmy i výdaje, které zapadne mezi naše ostatní systémy a bude vypadat jako my. Tak jsme si ho postavili.',
      ],
      solution: [],
      result: [
        'Fakturujeme, hlídáme platby a připravujeme podklady pro účetní na jednom místě. A když nám něco chybí, prostě to dopíšeme.',
      ],
      stack: ['Next.js', 'TypeScript', 'Hono', 'PostgreSQL', 'Docker', 'Authentik', 'MONETA API', 'Ollama'],
      services: ['interni-systemy', 'automatizace-procesu', 'integrace-erp-crm-ucetnictvi', 'zpracovani-faktur-z-emailu'],
    },
  },
  {
    slug: 'depogp',
    updated: '2027-01-02',
    name: 'DepoGP',
    client: 'Vlastní produkt',
    kicker: 'Kalendář motorsportu napříč sériemi',
    category: 'Vlastní produkt',
    status: 'Ve vývoji',
    custom: 'depogp',
    metaTitle: 'DepoGP: sběr dat z více zdrojů v jedné aplikaci',
    metaDescription:
      'Jak jsme spojili rozpisy F1, F2, F3 a MotoGP z několika zdrojů do jednoho kalendáře, který se sám aktualizuje a ukazuje časy v pásmu uživatele.',
    summary:
      'Formule 1, 2, 3 a MotoGP v jednom kalendáři. Rozpisy a výsledky si aplikace stahuje sama a časy ukazuje v pásmu toho, kdo se dívá.',
    image: '/screenshots/depogp/karta-vlajka.webp',
    tags: ['Sběr dat', 'Automatizace', 'Web'],
    outcome: { value: '115 z 115', label: 'časů F1 sedí s\u00a0druhým zdrojem' },
    facts: [
      { value: '4 série', label: 'a 68 závodních víkendů sezony 2026 v jednom kalendáři' },
      { value: '115 z 115', label: 'časů F1 v sezoně 2026 sedí s druhým, nezávislým zdrojem' },
      { value: '12 hodin', label: 'je nejdelší doba mezi dvěma aktualizacemi všech dat' },
    ],
    detail: {
      problem: [
        'Kdo sleduje F1 i MotoGP, hledá rozpisy na několika webech. Každý vypadá jinak a čas závodu v Las Vegas nebo v Thajsku si musí ještě přepočítat.',
        'Chtěli jsme jedno místo, kde je vidět, co se jede příště a kdy to začíná u nás. A hlavně takové, které nikdo nemusí ručně plnit.',
      ],
      solution: [],
      result: [
        'Celou sezonu 2026 si aplikace stáhla sama, včetně výsledků F1 a MotoGP. Veřejně zatím neběží, dál ji vyvíjíme. Stejný způsob sběru a kontroly dat umíme postavit i pro firmu.',
      ],
      stack: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Docker', 'GitHub Actions'],
      services: ['automatizace-procesu', 'weby-a-aplikace'],
    },
  },
  {
    slug: 'clearway',
    name: 'ClearWay',
    client: 'Vlastní projekt ve spolupráci s městem Plzeň a SIT Port',
    kicker: 'Mapa průjezdnosti ulic pro IZS',
    category: 'Vlastní produkt',
    status: 'Ve vývoji',
    summary:
      'Data ze senzorů na vozidle se automaticky zpracují a ukážou na mapě, kudy projede vozidlo dané šířky. Má pomáhat záchranným složkám. Vyvíjíme ve spolupráci s městem Plzeň, SIT Port a Západočeskou univerzitou.',
    metaDescription:
      'Data ze senzorů na vozidle se samy zpracují a ukážou, kterými ulicemi projedou vozidla IZS. Vlastní GIS projekt ve spolupráci s městem Plzeň, SIT Port a ZČU.',
    partners: [
      { name: 'Město Plzeň', logo: '/logos/plzen.svg' },
      { name: 'SIT Port', logo: '/logos/sitport.svg' },
      { name: 'Západočeská univerzita v Plzni', logo: '/logos/zcu.svg', height: 52 },
    ],
    image: '/screenshots/clearway.webp',
    tags: ['GIS', 'Datová pipeline', 'Mobilní aplikace', 'Hardware'],
    outcome: { value: 'Alfa test', label: 'připravujeme se SIT Port' },
    detail: {
      problem: [
        'Hasiči a záchranáři potřebují vědět, jestli jejich vozidlo ulicí projede. Skutečná průjezdná šířka se ale mění, třeba podle zaparkovaných aut.',
        'Spolu s městem Plzeň, SIT Port a Západočeskou univerzitou hledáme způsob, jak mít průběžný a objektivní přehled o průjezdnosti ulic pro vozidla IZS. Začínáme šířkou, další rozměry mají následovat.',
      ],
      solution: [
        'Navrhli jsme celý řetězec od hardwaru po mapu. Senzory na vozidle zaznamenávají průběh jízdy, mobilní aplikace data sbírá a odesílá.',
        'Na serveru se záznamy spárují se silniční sítí z OpenStreetMap, vyčistí a vyhodnotí. Ve webové GIS aplikaci pak stačí zadat šířku vozidla a mapa barevně ukáže, kudy projede.',
        'Celý tok běží bez ručního zásahu. Řidič jen jezdí.',
      ],
      result: [
        'Systém je ve vývoji. S SIT Port připravujeme nasazení do alfa testovacího provozu.',
      ],
      pipeline: [
        { title: 'Senzory na vozidle', sub: 'IMU · GNSS · LiDAR' },
        { title: 'Sběr v mobilu', sub: 'iOS · Android' },
        { title: 'Párování s mapou', sub: 'OSM · PostGIS' },
        { title: 'GIS aplikace', sub: 'WebGL dlaždice' },
      ],
      stack: ['Python', 'FastAPI', 'PostgreSQL + PostGIS', 'OpenStreetMap', 'Expo (iOS, Android)', 'WebGL'],
      services: ['automatizace-procesu', 'interni-systemy'],
    },
  },
  {
    slug: 'salty-road-meet',
    updated: '2027-01-01',
    name: 'Salty Road Meet',
    client: 'Salty Road Meet, Prachatice',
    kicker: 'Web a systém pro pořádání autosrazu',
    category: 'Pro klienta',
    status: 'V provozu',
    url: 'https://www.saltyroad.cz/',
    summary:
      'Online registrace vozů, schvalování, odbavení při příjezdu i e-shop s merchem. Pořadatelé řídí celý sraz z jedné administrace.',
    image: '/screenshots/salty-road/karta-svetla.webp',
    cover: {
      src: '/screenshots/salty-road/uvod.webp',
      alt: 'Úvodní stránka Salty Road Meet s datem a místem druhého ročníku',
      phone: '/screenshots/salty-road/uvod-mobil.webp',
    },
    tags: ['Interní systém', 'E-shop', 'Web'],
    outcome: { value: '100+', label: 'přihlášek vyřízených přes systém' },
    facts: [
      { value: '100+', label: 'přihlášek vyřízených přes systém' },
      { value: '90+', label: 'vystavených vozů na prvním ročníku' },
      { value: '24', label: 'partnerů akce' },
    ],
    detail: {
      problem: [
        'Na začátku byl jen nápad uspořádat v Prachaticích sraz upravených aut. Přidali jsme se ještě před organizací prvního ročníku, takže systém vznikal společně s akcí.',
        'Pořadatelé potřebovali zvládnout přihlášky: vybrat vozy podle fotek, dát vystavovatelům vědět, pohlídat platby a v den akce všechny rychle odbavit.',
      ],
      solution: [
        'Web, registrace, administrace, odbavení i e-shop na míru. Každou změnu a návrh jsme s pořadateli průběžně probírali, aby jim co nejvíc usnadnil organizaci.',
      ],
      replaces: {
        title: 'Jeden systém místo formulářů, tabulek a ručních e-mailů',
        logo: { src: '/logos/salty-road.png', alt: 'Salty Road', width: 714, height: 176 },
        rows: [
          { what: 'Přihlášky', before: 'Google Forms', icon: 'google-forms', after: 'Registrace přímo na webu' },
          { what: 'Fotky aut', before: 'Google Disk', icon: 'google-drive', after: 'Fotky u každé přihlášky' },
          { what: 'Platby', before: 'Excel', icon: 'excel', after: 'Přehled, kdo už zaplatil' },
          { what: 'Zprávy vystavovatelům', before: 'Gmail', icon: 'gmail', after: 'E-mail s QR platbou odejde sám' },
          { what: 'Příjezd na místo', before: 'Vytištěný seznam', after: 'Odbavení na telefonu' },
        ],
      },
      chapters: [
        {
          title: 'O každém voze rozhodnou na jedné obrazovce',
          text: [
            'Vystavovatel vyplní na webu údaje o voze a přidá fotky. Pořadatel vidí všechno pohromadě a přihlášku jedním kliknutím přijme, nebo zamítne.',
            'Systém pak sám pošle e-mail, při schválení i s QR kódem k platbě.',
          ],
          screens: [
            {
              src: '/screenshots/salty-road/registrace-detail.webp',
              alt: 'Přihláška v administraci: fotky vozu, údaje, stav schválení a platby a tlačítka Přijmout a Zamítnout',
              width: 2400,
              height: 1019,
              mobile: { src: '/screenshots/salty-road/registrace-mobil.webp', width: 900, height: 1638 },
            },
          ],
        },
        {
          title: 'Na bráně stačí telefon',
          text: [
            'Posádka u vjezdu otevře na telefonu obrazovku chráněnou PINem, najde jméno nebo auto a klepne na „Přijel“. Hned také vidí, kdo ještě nezaplatil.',
            'Celá administrace funguje i na mobilu, takže pořadatelé nemusejí kvůli přihlášce k počítači.',
          ],
          layout: 'phones',
          screens: [
            {
              src: '/screenshots/salty-road/vjezd-mobil.webp',
              alt: 'Odbavení u vjezdu na telefonu: seznam vystavovatelů se stavem platby a tlačítkem Přijel',
              width: 900,
              height: 1948,
            },
            {
              src: '/screenshots/salty-road/registrace-mobil.webp',
              alt: 'Detail přihlášky v administraci na telefonu',
              width: 900,
              height: 1638,
            },
          ],
        },
        {
          title: 'E-shop s merchem ve stejné administraci',
          text: [
            'Trička, mikiny a čepice se prodávají přímo na webu srazu. Objednávky, sklad i slevové kupony pořadatelé spravují tam, kde přihlášky.',
            'Ze stejného místa řídí také ročníky, galerii, šablony e-mailů a zprávy z formuláře.',
          ],
          screens: [
            {
              src: '/screenshots/salty-road/eshop.webp',
              alt: 'E-shop Salty Road s tričkem, mikinou a čepicí',
              width: 1720,
              height: 1290,
              mobile: { src: '/screenshots/salty-road/eshop-mobil.webp', width: 900, height: 1200 },
            },
            {
              src: '/screenshots/salty-road/objednavky.webp',
              alt: 'Přehled objednávek v administraci s položkami, stavem platby a fakturou',
              width: 1720,
              height: 1290,
              mobile: { src: '/screenshots/salty-road/objednavky-mobil.webp', width: 900, height: 1200 },
            },
          ],
        },
      ],
      chaptersNote: 'Jména, kontakty a objednávky v administraci jsou ukázkové. Skutečné údaje vystavovatelů nezveřejňujeme.',
      result: [
        'První ročník proběhl 25. července 2026 na Velkém náměstí v Prachaticích. Podpořili jsme ho i jako sponzor.',
        'Spolupráce pokračuje: společně připravujeme druhý ročník a podle potřeby přidáváme další funkce.',
      ],
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel'],
      services: ['interni-systemy', 'weby-a-aplikace'],
    },
  },
  {
    slug: 'belehrad-76',
    updated: '2027-01-01',
    name: 'Bělehrad 76',
    client: 'CATEVIO s.r.o.',
    kicker: 'E-shop s limitovanou edicí slivovice',
    category: 'Pro klienta',
    status: 'V provozu',
    url: 'https://belehrad76.cz/',
    summary:
      'E-shop se sběratelskou edicí k 50. výročí vítězství na mistrovství Evropy 1976. Od příběhu na úvodní stránce po platbu, dopravu a správu objednávek.',
    image: '/screenshots/belehrad-76/karta.webp',
    cover: {
      src: '/screenshots/belehrad-76/uvod.webp',
      alt: 'Úvodní stránka edice Mistři Evropy, Bělehrad 1976 s boxem třinácti lahví',
      phone: '/screenshots/belehrad-76/uvod-mobil.webp',
    },
    tags: ['E-shop', 'Platební brána', 'Zásilkovna'],
    outcome: { value: '100 boxů', label: 'prodáno za 24\u00a0dní' },
    facts: [
      { value: '100', label: 'prodaných sběratelských boxů za 24 dní' },
      { value: '5 dní', label: 'od objednání po doručení, včetně výroby' },
      { value: '2', label: 'lidé se starají o všechny objednávky' },
    ],
    detail: {
      problem: [
        'K výročí fotbalového triumfu z Bělehradu vznikla limitovaná edice 152 číslovaných boxů slivovice. Klient neměl web ani e-shop, přes který by ji prodal.',
        'Prodej alkoholu má navíc vlastní pravidla: ověření věku při nákupu i při předání zásilky. A z omezené edice se nesmí prodat víc kusů, než kolik jich existuje.',
      ],
      solution: [
        'Postavili jsme web s příběhem edice, e-shop i administraci na míru a s klientem je průběžně ladili. Každá objednávka jde stejnou cestou, rozdělí se až podle toho, co si zákazník koupil a kam to chce.',
      ],
      journey: {
        title: 'Cesta jedné objednávky od košíku až k předání',
        steps: [
          {
            icon: 'cart',
            title: 'Košík',
            text: 'Zákazník potvrdí, že je mu 18, a vybere celý box, nebo lahev jednoho hráče.',
          },
          {
            icon: 'card',
            title: 'Platba přes GoPay',
            text: 'Kartou, mobilem nebo převodem. Zaplacená objednávka se označí sama.',
          },
          {
            icon: 'pack',
            title: 'Balení',
            text: 'Obsluha odškrtne obsah krabice a systém ji vede až k odeslání.',
          },
        ],
        ends: [
          {
            icon: 'pickup',
            title: 'Zásilkovna',
            text: 'Lahve jdou na výdejní místo s obsluhou, která ověří věk.',
          },
          { icon: 'courier', title: 'Kurýr', text: 'Box přiveze až domů a předá ho proti PINu.' },
          { icon: 'person', title: 'Osobní převzetí', text: 'Zdarma v Praze, také proti PINu.' },
        ],
      },
      chapters: [
        {
          title: 'Pokladna, která zná pravidla',
          text: [
            'Nabídne jen dopravu, která jde k obsahu košíku. U Zásilkovny vynechá Z-BOXy, protože ty věk neověří, a cenu spočítá podle hmotnosti.',
            'Box se rezervuje hned při objednání, takže se z limitované edice neprodá víc, než kolik zbývá. Kdo platbu v GoPay nedokončí, dostane e-mailem QR kód k převodu.',
          ],
          screens: [
            {
              src: '/screenshots/belehrad-76/eshop.webp',
              alt: 'E-shop s boxem Mistři Evropy, cenou a počtem zbývajících kusů',
              width: 1720,
              height: 1291,
              mobile: { src: '/screenshots/belehrad-76/eshop-mobil.webp', width: 900, height: 1200 },
            },
            {
              src: '/screenshots/belehrad-76/pokladna.webp',
              alt: 'Pokladna s výběrem dopravy Zásilkovnou a platbou přes GoPay nebo převodem',
              width: 1720,
              height: 1291,
              mobile: { src: '/screenshots/belehrad-76/pokladna-mobil.webp', width: 900, height: 1200 },
            },
          ],
        },
        {
          title: 'Balení, ve kterém se nic nesplete',
          text: [
            'Každá zaplacená objednávka má svou kartu. Barva hned ukazuje, jestli jde na Zásilkovnu, ke kurýrovi, nebo k osobnímu převzetí.',
            'Obsluha odškrtne obsah krabice a systém ji vede dál. Zásilku v Zásilkovně založí jedním tlačítkem a štítek dostane rovnou k tisku.',
          ],
          layout: 'side',
          screens: [
            {
              src: '/screenshots/belehrad-76/expedice.webp',
              alt: 'Expedice: karty objednávek pro Zásilkovnu a kurýra s kroky od kontroly obsahu po předání',
              width: 1600,
              height: 856,
              mobile: { src: '/screenshots/belehrad-76/expedice-mobil.webp', width: 900, height: 1183 },
            },
          ],
        },
        {
          title: 'Kurýr předá zásilku proti PINu',
          text: [
            'Kurýr má na telefonu vlastní přehled: co veze, komu a kam. Zbytek administrace nevidí.',
            'Při předání zadá PIN, který zákazník dostal e-mailem. Systém mu ukáže obsah objednávky a připomene kontrolu věku. Když zákazníkovi není 18, zásilku nevydá.',
          ],
          layout: 'phones',
          screens: [
            {
              src: '/screenshots/belehrad-76/kuryr-mobil.webp',
              alt: 'Přehled kurýra na telefonu: zásilky, které veze, s adresou a tlačítkem k předání',
              width: 900,
              height: 1948,
            },
            {
              src: '/screenshots/belehrad-76/vydej-mobil.webp',
              alt: 'Výdej objednávky na telefonu po ověření PINu s tlačítky Vydat objednávku a Nevydat',
              width: 900,
              height: 1948,
            },
          ],
        },
      ],
      chaptersNote: 'Jména, kontakty a objednávky v administraci jsou ukázkové. Skutečné údaje zákazníků nezveřejňujeme.',
      result: [
        'Prodej začínal od nuly: předtím nebyl e-shop, web ani přehled objednávek. Teď má klient všechno na jednom místě, od košíku po předání zásilky.',
      ],
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'GoPay', 'Zásilkovna'],
      services: ['weby-a-aplikace', 'integrace-erp-crm-ucetnictvi'],
    },
  },
  {
    slug: 'autoskola-falar',
    updated: '2027-01-02',
    name: 'Autoškola Falář',
    client: 'Autoškola Falář, Vimperk',
    kicker: 'První web autoškoly a péče o něj',
    category: 'Pro klienta',
    status: 'V provozu',
    url: 'https://www.autoskola-falar.cz/',
    summary:
      'První web autoškoly z Vimperka. Zájemce na jedné stránce zjistí cenu i průběh kurzu a stáhne si přihlášku. O provoz a úpravy se staráme dál.',
    image: '/screenshots/autoskola-falar/karta-kurz.webp',
    cover: {
      src: '/screenshots/autoskola-falar/uvod.webp',
      alt: 'Úvodní stránka webu Autoškola Falář s tlačítky Začít kurz a Více informací',
      phone: '/screenshots/autoskola-falar/uvod-mobil.webp',
    },
    tags: ['Web', 'Lokální SEO'],
    outcome: { value: 'Do 48 hodin', label: 'je hotová každá drobná úprava' },
    detail: {
      problem: [
        'Autoškola dosud žádný web neměla. Na Prachaticku i přímo ve Vimperku přitom přibývalo konkurence a zájemci si autoškoly porovnávají na internetu.',
      ],
      solution: [
        'Web na míru, který odpoví na to, co zájemce řeší jako první: kolik kurz stojí, jak probíhá a co je potřeba k přihlášce.',
        'Postarali jsme se o všechno od návrhu po spuštění, včetně domény a hostingu. Stránky jsme připravili tak, aby je Google uměl nabídnout lidem z Vimperka, Prachatic a Volar.',
      ],
      chapters: [
        {
          title: 'Od ceny k přihlášce na jedné stránce',
          text: [
            'U každého kurzu je hned vidět, co obsahuje a kolik stojí. Přihlášku i lékařský posudek si zájemce stáhne o kousek níž.',
            'Na to, na co se lidé ptají nejčastěji, odpovídá web sám: jak dlouho kurz trvá, kde se jezdí nebo jestli se dá přerušit.',
          ],
          layout: 'phones',
          screens: [
            {
              src: '/screenshots/autoskola-falar/kurzy-mobil.webp',
              alt: 'Kurz na skupinu B na telefonu: co obsahuje, cena a tlačítko Začít kurz',
              width: 900,
              height: 1948,
            },
            {
              src: '/screenshots/autoskola-falar/prihlaska-mobil.webp',
              alt: 'Přihláška a lékařský posudek ke stažení, pod nimi časté otázky',
              width: 900,
              height: 1948,
            },
          ],
        },
      ],
      care: {
        title: 'Po spuštění se o\u00a0web staráme dál',
        text: [
          'Autoškola u nás má roční správu: hosting, doménu, hlídání provozu, údržbu i drobné úpravy. Když potřebuje něco změnit, ozve se a do 48 hodin je to hotové.',
        ],
        log: [
          { when: 'Leden 2026', what: 'Poslední úpravy po schůzce s klientem a dokončení webu' },
          { when: 'Září 2026', what: 'Nová adresa a úprava názvu autoškoly' },
          { when: 'Prosinec 2026', what: 'Roční údržba: bezpečnostní aktualizace, optimalizace úvodní fotky a náhledu při sdílení odkazu' },
        ],
      },
      priceOf: 'weby-a-aplikace',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      services: ['weby-a-aplikace'],
    },
  },
  {
    slug: 'esn-uwb',
    updated: '2027-01-01',
    name: 'ESN UWB Pilsen',
    client: 'Erasmus Student Network UWB Pilsen',
    kicker: 'Web, který si spolek spravuje sám',
    category: 'Pro klienta',
    status: 'V provozu',
    url: 'https://www.esnuwbpilsen.cz/',
    partners: [{ name: 'Západočeská univerzita v Plzni', logo: '/logos/zcu.svg', height: 52 }],
    summary:
      'Web studentského spolku pro místní i zahraniční studenty. Články, fotky, partnery i nové vedení si členové mění sami, bez programátora.',
    image: '/screenshots/esn-uwb/karta-modra.webp',
    cover: {
      src: '/screenshots/esn-uwb/uvod.webp',
      alt: 'Úvodní stránka ESN UWB Pilsen s tlačítky pro místní a zahraniční studenty',
      phone: '/screenshots/esn-uwb/uvod-mobil.webp',
    },
    tags: ['Web', 'CMS'],
    outcome: { value: 'Desítky změn', label: 'bez programátora' },
    detail: {
      problem: [
        'Původní web byl zastaralý a jeho autor nedostupný, takže ho neměl kdo upravit. Spolek přitom každý rok mění členy i vedení a potřebuje web, který převezme kdokoliv z týmu.',
      ],
      solution: [
        'Nový web v angličtině s administrací, do které se členové spolku přihlásí a obsah upraví sami. Spolek jsme podpořili zvýhodněnou cenou.',
      ],
      chapters: [
        {
          title: 'Vedení se vyměnilo, web upravili sami',
          text: [
            'Článek se píše podobně jako v textovém editoru: nadpis, text, fotka a uložit. Stejně se mění členové vedení, partneři, galerie i průvodce ke stažení.',
            'Když v červenci 2026 nastoupilo nové vedení, spolek si ho na webu vyměnil bez nás.',
          ],
          layout: 'side',
          screens: [
            {
              src: '/screenshots/esn-uwb/administrace.webp',
              alt: 'Úprava článku v administraci: text, datum, stav a tlačítko pro uložení',
              width: 1800,
              height: 1159,
              mobile: { src: '/screenshots/esn-uwb/administrace-mobil.webp', width: 780, height: 1280 },
            },
          ],
        },
        {
          title: 'Každý student najde svou cestu',
          text: [
            'Na webu se potkávají dvě skupiny. Místní studenti chtějí pomáhat zahraničním, ti zase potřebují poradit, než do Plzně přijedou.',
            'Rozcestník je proto hned na úvodu. Jedni se dozvědí, jak se stát buddym, druzí si stáhnou průvodce Plzní.',
          ],
          layout: 'phones',
          screens: [
            {
              src: '/screenshots/esn-uwb/mistni-mobil.webp',
              alt: 'Stránka pro místní studenty na telefonu: kdo je buddy a co dělá',
              width: 900,
              height: 1948,
            },
            {
              src: '/screenshots/esn-uwb/zahranicni-mobil.webp',
              alt: 'Stránka pro zahraniční studenty na telefonu s průvodcem Plzní ke stažení',
              width: 900,
              height: 1948,
            },
          ],
        },
      ],
      result: ['Od dubna do října 2026 udělal spolek v administraci 80 změn. Programátora k tomu nepotřeboval.'],
      stack: ['Next.js', 'TypeScript', 'CMS', 'Vercel'],
      services: ['weby-a-aplikace'],
    },
  },
  {
    slug: 'testamentist',
    name: 'Testamentist',
    client: 'Startup',
    kicker: 'AI trenažér rozhovorů pro krizové intervenienty',
    category: 'Startup Support',
    status: 'V přípravě',
    url: 'https://testamentist.zephyron.tech/',
    image: '/screenshots/testamentist.webp',
    summary:
      'Webová aplikace pro trénink podpůrných rozhovorů s AI figurantem. Intervenient vidí odhad stresu simulované osoby a na konci dostane zpětnou vazbu. Projekt prošel testováním s HZS Plzeňského kraje a Českým červeným křížem.',
    tags: ['AI', 'Webová aplikace', 'Vzdělávání'],
  },
  {
    slug: 'inkluem',
    name: 'INKLUEM',
    client: 'Startup',
    kicker: 'Trenažér situací pro inkluzivní školu',
    category: 'Startup Support',
    status: 'V přípravě',
    url: 'https://inkluem.zephyron.tech/',
    image: '/screenshots/inkluem.webp',
    summary:
      'Trenažér pro učitele a asistenty pedagoga. Krátká situace ze třídy, volba reakce a okamžitá zpětná vazba s metodickým vysvětlením. Mobilní aplikace je ve fázi návrhu, ukázka scénáře a mockup jsou na webu projektu.',
    tags: ['EdTech', 'Mobilní aplikace', 'Inkluze'],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export const detailedCaseStudies = caseStudies.filter((c) => c.detail);
