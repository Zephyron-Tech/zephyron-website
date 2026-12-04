import type { PrintArtKey } from './print-art';

export type ServiceIcon = 'workflow' | 'system' | 'support' | 'web';

export interface Service {
  slug: string;
  title: string;
  icon: ServiceIcon;
  /** Printed object in the page header. */
  art: PrintArtKey;
  /** One-liner for cards on the home page and /sluzby. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  /**
   * Plain description under the hero. The hero title is a slogan, so this is
   * where the page says what people search for. The title is the question a
   * person would ask, the first paragraph answers it on its own (AI answers
   * and snippets quote it without the rest of the page).
   */
  intro: { title: string; body: string[] };
  pains: string[];
  deliverables: { title: string; text: string }[];
  examples: string[];
  faq: { q: string; a: string }[];
  relatedCases: string[];
  /**
   * Orientační ceny. Sekce „Orientační ceny“ se na stránce služby zobrazí,
   * jakmile tu bude aspoň jedna položka. Příklad:
   *   { title: 'Úvodní audit', price: 'od 9 900 Kč', note: 'Jednorázově' }
   */
  pricing?: { title: string; price: string; note?: string }[];
  /** Last content change (ISO date), shown on the page and in the sitemap. */
  updated: string;
  /**
   * A page for a search people make with a place name. It has its own address,
   * is in the sitemap and in llms.txt, but is not a fifth card next to the
   * real services (see `listedServices`).
   */
  unlisted?: boolean;
  /** On a general service page: the slug of its page for firms in Plzeň. */
  localSlug?: string;
  /** On a page for Plzeň: the slug of the general service page it belongs to. */
  parentSlug?: string;
}

const UPDATED = '2026-11-05';
// The pages for Plzeň were added after the Search Console review of December 2026.
const REVISED = '2026-12-04';

export const services: Service[] = [
  {
    slug: 'automatizace-procesu',
    title: 'Automatizace procesů',
    icon: 'workflow',
    art: 'hourglass',
    short:
      'Propojíme systémy, které spolu nemluví, a zbavíme vás ručního přepisování dat mezi e-mailem, Excelem a účetnictvím.',
    metaTitle: 'Automatizace procesů a vytěžování dokumentů',
    metaDescription:
      'Automatizace firemních procesů a vytěžování faktur a dokumentů. Propojíme účetnictví, CRM, e-shop a banku, aby data nikdo nepřepisoval. Plzeň a celá ČR.',
    heroTitle: 'Opakovanou ruční práci ať dělá software.',
    heroLead:
      'Objednávky z e-mailu do systému, faktury do účetnictví, report pro vedení každé pondělí. Najdeme kroky, které vaši lidé dělají ručně, a necháme je běžet samy. Programy, které už používáte, měnit nemusíte.',
    intro: {
      title: 'Co je automatizace firemních procesů?',
      body: [
        'Automatizace procesů znamená, že opakované kroky mezi programy dělá software místo lidí. Typicky jde o přepisování objednávek, párování plateb s fakturami, posílání upomínek nebo skládání reportů z několika tabulek. Stavíme ji nad nástroji, které už používáte, a propojujeme je přes API.',
        'Součástí bývá i vytěžování dokumentů. Z faktur, objednávek a e-mailů se automaticky přečtou údaje jako dodavatel, částky nebo splatnost a zapíšou se tam, kam patří. Když si systém není jistý, pošle dokument člověku ke kontrole.',
      ],
    },
    pains: [
      'Data z jednoho systému ručně přepisujete do druhého.',
      'Report pro vedení skládá někdo každý týden z několika tabulek.',
      'Faktury, upomínky a potvrzení se posílají ručně a občas se na ně zapomene.',
      'Když klíčový člověk onemocní, proces stojí.',
    ],
    deliverables: [
      {
        title: 'Propojení systémů',
        text: 'Napojíme účetnictví, CRM, e-shop, sklad nebo bankovní výpisy přes API. Kde API chybí, najdeme jinou cestu.',
      },
      {
        title: 'Dokumenty bez kopírování',
        text: 'Faktury, nabídky, protokoly a smlouvy vznikají z dat, která už máte.',
      },
      {
        title: 'Reporty, které se počítají samy',
        text: 'Čísla pro vedení chodí e-mailem nebo jsou v přehledu. Vždy aktuální, bez ručního skládání.',
      },
      {
        title: 'Hlídání termínů',
        text: 'Systém upozorní, když se blíží splatnost, dochází materiál nebo zakázka stojí.',
      },
      {
        title: 'AI tam, kde dává smysl',
        text: 'Vytěžení údajů z faktur a e-mailů, třídění poptávek, návrhy odpovědí. Výsledek vždy kontroluje člověk.',
      },
    ],
    examples: [
      'Objednávka přijde e-mailem, zapíše se do systému, vystaví se faktura a odejde zákazníkovi.',
      'Bankovní výpis se každé ráno spáruje s fakturami. Na neuhrazené odejde upomínka.',
      'Data ze skladu, e-shopu a účetnictví v jednom týdenním reportu.',
    ],
    faq: [
      {
        q: 'Musíme měnit programy, které používáme?',
        a: 'Většinou ne. Automatizace stavíme nad tím, co už máte: účetní program, Microsoft 365 nebo Google Workspace, e-shop, CRM. Výměnu doporučíme jen tam, kde vás současný nástroj opravdu brzdí.',
      },
      {
        q: 'Co když se automatizace rozbije?',
        a: 'Každá automatizace zapisuje, co udělala, a při chybě pošle upozornění. O problému se dozvíme dřív než vy a v rámci podpory ho opravíme.',
      },
      {
        q: 'Jak poznáme, že se to vyplatí?',
        a: 'Na úvodní konzultaci spočítáme, kolik hodin měsíčně vás daný proces stojí. Když se investice nevrátí v rozumném čase, řekneme vám to rovnou.',
      },
    ],
    relatedCases: ['clearway', 'gridtime'],
    pricing: [], // TODO(Jan): orientační ceny
    updated: UPDATED,
    localSlug: 'automatizace-procesu-plzen',
  },
  {
    slug: 'interni-systemy',
    title: 'Interní systémy a aplikace',
    icon: 'system',
    art: 'macintosh',
    short:
      'Evidence zakázek, plánování, sklad nebo klientský portál. Aplikace postavená podle toho, jak opravdu pracujete.',
    metaTitle: 'Vývoj interních systémů na míru',
    metaDescription:
      'Tvorba interních systémů a firemních aplikací na míru: evidence zakázek, plánování, sklad, klientský portál. Pro firmy, které přerostly Excel. Po etapách.',
    heroTitle: 'Když krabicový software nestačí a Excel už vůbec ne.',
    heroLead:
      'Stavíme interní systémy pro firmy, které přerostly tabulky, ale nepotřebují ERP za miliony. Dodáváme po etapách, takže první část používáte za pár týdnů, ne za rok.',
    intro: {
      title: 'Co je interní systém na míru?',
      body: [
        'Interní systém je aplikace, ve které firma vede to, co dnes leží v tabulkách, e-mailech a hlavách lidí: zakázky, kapacity, sklad, servisní požadavky nebo dokumenty pro klienty. Na rozdíl od krabicového softwaru ho stavíme podle toho, jak váš provoz skutečně funguje.',
        'Vývoj začíná analýzou a návrhem obrazovek, potom pokračuje po etapách. Systém běží v prohlížeči na počítači, tabletu i mobilu. Napojíme ho na účetnictví, e-shop nebo banku, aby se data zadávala jen jednou.',
      ],
    },
    pains: [
      'Firma běží na desítkách sdílených tabulek a nikdo neví, která verze platí.',
      'Krabicový systém pokryje polovinu provozu, zbytek se obchází.',
      'Stav zakázky zjistíte jen tak, že někomu zavoláte.',
      'Velký dodavatel nabízí rok vývoje a rozpočet jako pro korporát.',
    ],
    deliverables: [
      {
        title: 'Analýza provozu',
        text: 'Než napíšeme první řádek kódu, projdeme s vašimi lidmi, jak práce skutečně probíhá.',
      },
      {
        title: 'Návrh obrazovek předem',
        text: 'Hlavní obrazovky uvidíte a proklikáte dřív, než začne vývoj. Změny jsou v téhle fázi levné.',
      },
      {
        title: 'Vývoj po etapách',
        text: 'Nejdřív to, co ušetří nejvíc času. Každá etapa má vlastní cenu a termín.',
      },
      {
        title: 'Napojení na stávající nástroje',
        text: 'Účetnictví, e-mail, banka, e-shop. Data se zadávají jednou.',
      },
      {
        title: 'Web, mobil i tablet',
        text: 'Aplikace běží v prohlížeči kdekoliv. Když je potřeba, i jako nativní aplikace pro iOS a Android.',
      },
    ],
    examples: [
      'Evidence zakázek od poptávky po fakturu, s přehledem, kdo na čem pracuje.',
      'Plánování směn a kapacit pro výrobu nebo servis.',
      'Klientský portál, kde zákazník vidí stav objednávky a dokumenty.',
    ],
    faq: [
      {
        q: 'Proč ne hotový software?',
        a: 'Když existuje krabice, která vám sedí, doporučíme ji. Vlastní systém dává smysl ve chvíli, kdy kvůli krabici měníte způsob práce nebo platíte za moduly, které nepoužíváte.',
      },
      {
        q: 'Co když se během vývoje změní požadavky?',
        a: 'Počítáme s tím. Proto stavíme po etapách a po každé z nich se společně domluvíme, co dál. Změny jsou nejlevnější v analýze, a tak jí věnujeme dost času.',
      },
      {
        q: 'Kolik to stojí?',
        a: 'Záleží na rozsahu. Po úvodní konzultaci znáte orientační rozpočet, po analýze přesnou cenu první etapy.',
      },
    ],
    relatedCases: ['clearway'],
    pricing: [], // TODO(Jan): orientační ceny
    updated: UPDATED,
    localSlug: 'software-na-zakazku-plzen',
  },
  {
    slug: 'it-podpora',
    title: 'IT podpora a správa',
    icon: 'support',
    art: 'wrench',
    short:
      'Účty, zálohy, zabezpečení, Microsoft 365 nebo Google Workspace. Jeden kontakt, který za vaše IT odpovídá.',
    metaTitle: 'IT podpora pro firmy a správa IT',
    metaDescription:
      'IT podpora a správa IT pro malé a střední firmy: Microsoft 365, Google Workspace, zálohy, zabezpečení a servery. Jeden kontakt za celé IT. Plzeň a celá ČR.',
    heroTitle: 'IT, na které nemusíte myslet.',
    heroLead:
      'V hodně firmách se o IT stará ten, kdo zrovna nejvíc rozumí počítačům. Převezmeme účty, zařízení, zálohy a zabezpečení, aby se vaši lidé mohli věnovat své práci.',
    intro: {
      title: 'Co zahrnuje IT podpora pro firmy?',
      body: [
        'IT podpora pro firmu znamená, že za účty, zařízení, zálohy a zabezpečení odpovídá někdo konkrétní. Převezmeme správu Microsoft 365 nebo Google Workspace, nastavíme dvoufázové ověření a pravidelné zálohy a budeme vědět, kdo má k čemu přístup.',
        'Začínáme úvodním auditem, ze kterého vznikne seznam rizik seřazený podle důležitosti. Pak se domluvíme, jestli chcete pravidelnou správu, jednorázové práce, nebo obojí.',
      ],
    },
    pains: [
      'Nikdo přesně neví, kdo má k čemu přístup.',
      'Zálohy možná běží. Obnovu ale nikdo nezkoušel.',
      'Nový kolega čeká dva dny na účty a notebook.',
      'Když něco přestane fungovat, nikdo neví, kde začít.',
    ],
    deliverables: [
      {
        title: 'Microsoft 365 a Google Workspace',
        text: 'Nastavení, uživatelé, sdílené disky, e-mail a licence.',
      },
      {
        title: 'Zálohy a obnova',
        text: 'Pravidelné zálohy dat i systémů. Obnovu zkoušíme, protože záloha, ze které nejde obnovit, není záloha.',
      },
      {
        title: 'Zabezpečení',
        text: 'Dvoufázové ověření, správa hesel, aktualizace a oprávnění. Základ, který zastaví většinu útoků.',
      },
      {
        title: 'Nástupy a odchody',
        text: 'Účty, zařízení a přístupy připravené první den. Při odchodu je bezpečně odebereme.',
      },
      {
        title: 'Servery, domény, cloud',
        text: 'Správa serverů, DNS a cloudové infrastruktury s monitoringem. O výpadku víme první.',
      },
    ],
    examples: [
      'Úvodní audit: seznam rizik v účtech, zálohách a zabezpečení seřazený podle důležitosti.',
      'Přechod e-mailů a dokumentů do Microsoft 365 nebo Google Workspace.',
      'Pravidelná správa a dohled nad IT.',
    ],
    faq: [
      {
        q: 'Kde začít?',
        a: 'Úvodním auditem. Zmapujeme účty, zařízení, zálohy a zabezpečení a dostanete seznam rizik seřazený podle důležitosti. Co s ním uděláte, je na vás.',
      },
      {
        q: 'Jak funguje cena?',
        a: 'Cenu nastavujeme individuálně podle rozsahu a toho, co od nás potřebujete. Může jít o pravidelnou správu, jednorázové práce, nebo kombinaci obojího. Přesnou nabídku dostanete po auditu.',
      },
    ],
    relatedCases: [],
    pricing: [], // TODO(Jan): orientační ceny
    updated: UPDATED,
  },
  {
    slug: 'weby-a-aplikace',
    title: 'Weby a webové aplikace',
    icon: 'web',
    art: 'radio',
    short:
      'Firemní weby, které se rychle načítají, jsou dohledatelné na Googlu a dají se spravovat bez programátora.',
    metaTitle: 'Weby a webové aplikace na míru',
    metaDescription:
      'Firemní weby a webové aplikace na míru v Next.js: rychlé načítání, technické SEO, obsah si spravujete sami přes CMS, hosting a údržba. Bez šablon.',
    heroTitle: 'Web, který pro firmu pracuje.',
    heroLead:
      'Navrhneme a postavíme web nebo webovou aplikaci bez šablon. Rychlé načítání, technické SEO, obsah, který si upravíte sami, a provoz, o který se nemusíte starat.',
    intro: {
      title: 'Co je web na míru?',
      body: [
        'Web na míru je firemní web navržený a postavený bez šablony, podle vaší značky a toho, co má pro firmu dělat. Stavíme ho v Next.js, takže se stránky načtou rychle i na mobilu. Technické SEO řešíme od začátku: strukturovaná data, sitemapu, rychlost a napojení na Google Search Console.',
        'Webová aplikace jde dál než prezentace: přihlášky, rezervace, klientská zóna nebo napojení na interní systém. Stavíme ji na stejném základu, takže web i aplikace můžou růst spolu.',
      ],
    },
    pains: [
      'Web vypadá zastarale a na mobilu se rozpadá.',
      'Každou změnu textu objednáváte u agentury.',
      'Z webu nechodí poptávky.',
      'Nikdo neví, kde web běží a kdo k němu má přístup.',
    ],
    deliverables: [
      {
        title: 'Návrh a vývoj',
        text: 'Design podle vaší značky, bez šablon. Postavené na Next.js, takže se stránky načtou hned.',
      },
      {
        title: 'Správa obsahu',
        text: 'Texty, fotky a aktuality upravíte sami v jednoduchém CMS.',
      },
      {
        title: 'SEO a měření',
        text: 'Technické SEO, strukturovaná data, Google Search Console a analytika.',
      },
      {
        title: 'Formuláře a napojení',
        text: 'Poptávky rovnou do e-mailu nebo CRM, rezervace, platby.',
      },
      {
        title: 'Hosting a údržba',
        text: 'Provoz, certifikáty, zálohy a aktualizace.',
      },
    ],
    examples: [
      'Firemní prezentace s poptávkovým formulářem.',
      'Web s přihláškami nebo rezervacemi.',
      'Webová aplikace pro zákazníky, napojená na interní systém.',
    ],
    faq: [
      {
        q: 'Jak dlouho trvá nový web?',
        a: 'Firemní prezentace typicky několik týdnů. Nejvíc záleží na tom, jak rychle máme texty a podklady.',
      },
      {
        q: 'Můžeme si web upravovat sami?',
        a: 'Ano. Obsah spravujete přes CMS. Programátora potřebujete jen na nové funkce.',
      },
    ],
    relatedCases: ['autoskola-falar', 'esn-uwb', 'gridtime'],
    pricing: [], // TODO(Jan): orientační ceny
    updated: UPDATED,
  },
  {
    slug: 'automatizace-procesu-plzen',
    title: 'Automatizace procesů v Plzni',
    icon: 'workflow',
    art: 'hourglass',
    short:
      'Automatizace firemních procesů pro firmy z Plzně a okolí. Sídlíme v Plzni, pracujeme pro celou ČR.',
    metaTitle: 'Automatizace firemních procesů Plzeň',
    metaDescription:
      'Automatizace firemních procesů v Plzni: propojení účetnictví, e-shopu a CRM, vytěžování faktur a reporty bez ručního přepisování. Sídlíme v Plzni, konzultace zdarma.',
    heroTitle: 'Automatizace procesů pro plzeňské firmy.',
    heroLead:
      'Jsme softwarové studio z Plzně. Najdeme ruční práci, kterou vaši lidé každý den dělají mezi e-mailem, Excelem a účetnictvím, a necháme ji běžet samu. Úvodní konzultace je zdarma.',
    intro: {
      title: 'Kdo vám v Plzni zautomatizuje firemní procesy?',
      body: [
        'Zephyron Tech je softwarové studio se sídlem v Plzni (Čermákova 2587/60). Automatizujeme opakovanou práci ve firmách: přepisování objednávek, párování plateb s fakturami, vytěžování údajů z faktur a e-mailů nebo skládání reportů z několika tabulek. Stavíme to nad nástroji, které už používáte, takže nemusíte měnit účetní program ani e-shop.',
        'Pro firmy z Plzně a okolí je výhoda, že se s námi můžete domluvit rychle a bez prostředníka: mluvíte přímo s vývojáři, kteří automatizaci navrhnou i postaví. Pracujeme pro firmy z celé České republiky, sídlo v Plzni je hlavně to, odkud vás známe.',
      ],
    },
    pains: [
      'Data z účetnictví, e-shopu nebo CRM někdo ručně přepisuje do dalšího programu.',
      'Faktury a objednávky přicházejí e-mailem a lidé z nich opisují údaje.',
      'Report pro vedení se každý týden skládá z několika tabulek.',
      'Kvůli jedné ruční činnosti se nechce měnit celý systém.',
    ],
    deliverables: [
      {
        title: 'Propojení systémů',
        text: 'Napojíme účetnictví, CRM, e-shop, sklad nebo bankovní výpisy přes API. Kde API chybí, najdeme jinou cestu.',
      },
      {
        title: 'Vytěžování faktur a dokumentů',
        text: 'Údaje z faktur, objednávek a e-mailů se přečtou automaticky. Když si systém není jistý, pošle dokument člověku ke kontrole.',
      },
      {
        title: 'Reporty, které se počítají samy',
        text: 'Čísla pro vedení chodí e-mailem nebo jsou v přehledu. Vždy aktuální, bez ručního skládání.',
      },
      {
        title: 'Hlídání chyb',
        text: 'Každá automatizace zapisuje, co udělala, a při chybě pošle upozornění.',
      },
    ],
    examples: [
      'Objednávka přijde e-mailem, zapíše se do systému, vystaví se faktura a odejde zákazníkovi.',
      'Bankovní výpis se každé ráno spáruje s fakturami. Na neuhrazené odejde upomínka.',
      'Data ze skladu, e-shopu a účetnictví v jednom týdenním reportu.',
    ],
    faq: [
      {
        q: 'Pracujete jen pro firmy z Plzně?',
        a: 'Ne. Sídlíme v Plzni, ale pracujeme pro firmy z celé České republiky.',
      },
      {
        q: 'Musíme měnit programy, které používáme?',
        a: 'Většinou ne. Automatizace stavíme nad tím, co už máte: účetní program, Microsoft 365 nebo Google Workspace, e-shop, CRM. Výměnu doporučíme jen tam, kde vás současný nástroj opravdu brzdí.',
      },
      {
        q: 'Jak vypadá úvodní konzultace?',
        a: 'Je zdarma. Popíšete, kde vaši lidé dnes dělají věci ručně, a my spolu spočítáme, kolik hodin měsíčně to stojí. Když se investice nevrátí v rozumném čase, řekneme vám to rovnou.',
      },
    ],
    relatedCases: ['clearway', 'gridtime'],
    pricing: [],
    updated: REVISED,
    unlisted: true,
    parentSlug: 'automatizace-procesu',
  },
  {
    slug: 'software-na-zakazku-plzen',
    title: 'Software na zakázku v Plzni',
    icon: 'system',
    art: 'macintosh',
    short:
      'Interní systémy a firemní aplikace na zakázku pro firmy z Plzně a okolí. Sídlíme v Plzni, pracujeme pro celou ČR.',
    metaTitle: 'Software na zakázku Plzeň',
    metaDescription:
      'Software na zakázku v Plzni: interní systémy, evidence zakázek, plánování a klientské portály pro firmy, které přerostly Excel. Po etapách, konzultace zdarma.',
    heroTitle: 'Software na zakázku od plzeňského studia.',
    heroLead:
      'Stavíme interní systémy pro firmy, které přerostly tabulky, ale nepotřebují ERP za miliony. Sídlíme v Plzni a dodáváme po etapách, takže první část používáte za pár týdnů, ne za rok.',
    intro: {
      title: 'Kdo vám v Plzni vyvine software na zakázku?',
      body: [
        'Zephyron Tech je softwarové studio z Plzně (Čermákova 2587/60). Vyvíjíme software na zakázku: interní systémy pro evidenci zakázek, plánování kapacit, sklad nebo servis, klientské portály a webové aplikace. Postavíme ho podle toho, jak vaše firma opravdu pracuje, a napojíme na účetnictví, e-shop nebo banku.',
        'V Plzni pracujeme i na projektech pro veřejnou správu a výzkum, například na analýze stavu silnic ClearWay pro město Plzeň, SIT Port a Západočeskou univerzitu. Pro firmy z celé České republiky dodáváme po etapách a cenu každé etapy znáte předem.',
      ],
    },
    pains: [
      'Firma běží na desítkách sdílených tabulek a nikdo neví, která verze platí.',
      'Krabicový systém pokryje polovinu provozu, zbytek se obchází.',
      'Stav zakázky zjistíte jen tak, že někomu zavoláte.',
      'Velký dodavatel nabízí rok vývoje a rozpočet jako pro korporát.',
    ],
    deliverables: [
      {
        title: 'Analýza provozu',
        text: 'Než napíšeme první řádek kódu, projdeme s vašimi lidmi, jak práce skutečně probíhá.',
      },
      {
        title: 'Návrh obrazovek předem',
        text: 'Hlavní obrazovky uvidíte a proklikáte dřív, než začne vývoj. Změny jsou v téhle fázi levné.',
      },
      {
        title: 'Vývoj po etapách',
        text: 'Nejdřív to, co ušetří nejvíc času. Každá etapa má vlastní cenu a termín.',
      },
      {
        title: 'Provoz a rozvoj',
        text: 'O systém se staráme i po spuštění. Opravy a nové funkce řešíte s týmem, který ho postavil.',
      },
    ],
    examples: [
      'Evidence zakázek od poptávky po fakturu, s přehledem, kdo na čem pracuje.',
      'Plánování směn a kapacit pro výrobu nebo servis.',
      'Klientský portál, kde zákazník vidí stav objednávky a dokumenty.',
    ],
    faq: [
      {
        q: 'Pracujete jen pro firmy z Plzně?',
        a: 'Ne. Sídlíme v Plzni, ale pracujeme pro firmy z celé České republiky.',
      },
      {
        q: 'Proč ne hotový software?',
        a: 'Když existuje krabice, která vám sedí, doporučíme ji. Vlastní systém dává smysl ve chvíli, kdy kvůli krabici měníte způsob práce nebo platíte za moduly, které nepoužíváte.',
      },
      {
        q: 'Kolik stojí software na zakázku?',
        a: 'Záleží na rozsahu. Po úvodní konzultaci, která je zdarma, znáte orientační rozpočet, po analýze přesnou cenu první etapy.',
      },
    ],
    relatedCases: ['clearway'],
    pricing: [],
    updated: REVISED,
    unlisted: true,
    parentSlug: 'interni-systemy',
  },
];

/** The services shown as cards, in menus and in the footer. */
export const listedServices = services.filter((s) => !s.unlisted);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
