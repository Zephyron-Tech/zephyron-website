import type { PrintArtKey } from './print-art';
import type { ProcessStep } from '@/components/Process';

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
  /** Price said right in the page header, next to the button; links to the prices. */
  priceHint?: string;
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
  /** On a general service page: slugs of unlisted pages for one specific problem. */
  topicSlugs?: string[];
  /** Team slug shown first in "S kým budete mluvit" (default: team order). */
  leadPerson?: string;
  /** How the work runs, when it is not the default development process. */
  process?: { title: string; lead: string; steps: ProcessStep[] };
  /** "Jak se počítá cena" while there are no price ranges (default: development). */
  priceModel?: string[];
  /** Something we run ourselves that shows the service, in place of a client case. */
  inHouse?: { title: string; text: string };
  /** Closing call to action, when the general one does not fit. */
  finalCta?: { title: string; lead: string };
}

const IT_PROCESS: Service['process'] = {
  title: 'Jak převezmeme vaše IT',
  lead: 'Nejdřív zjistíme, jak to u vás vypadá. Pak opravíme to nejdůležitější a dál se o IT staráme pravidelně.',
  steps: [
    { title: 'Úvodní hovor', text: 'Zdarma. Řeknete, co vás trápí a kolik máte lidí a zařízení.' },
    { title: 'Audit', text: 'Projdeme účty, zařízení, zálohy a zabezpečení. Dostanete seznam rizik seřazený podle důležitosti. Cenu auditu znáte předem.' },
    { title: 'Nastavení', text: 'Opravíme, co hoří: dvoufázové ověření, zálohy s vyzkoušenou obnovou, přístupy a licence.' },
    { title: 'Pravidelná správa', text: 'Staráme se o účty, nástupy a odchody, aktualizace a dohled. Většinu řešíme vzdáleně, v Plzni a okolí i osobně.' },
  ],
};

const IT_PRICE = [
  'Úvodní hovor je zdarma. Audit je placený a jeho cenu znáte předem, podle počtu lidí a zařízení.',
  'Pravidelnou správu účtujeme měsíčním paušálem podle rozsahu: kolik máte lidí, zařízení a služeb. Jednorázové práce mimo paušál domluvíme vždy předem.',
  'Pomoc s počítači, tiskárnami a sítí řešíme individuálně podle domluvy.',
];

const IT_CTA = {
  title: 'Kdo se u vás stará o IT?',
  lead: 'Na úvodním hovoru zdarma zjistíme, kde jsou největší rizika a co by správa zhruba stála. Bez závazků.',
};

const IN_HOUSE_INVOICES = {
  title: 'Co používáme sami',
  text: 'Když nám přijde faktura, třeba za server, do e-mailu, AI třídička ji rozpozná, přečte z ní údaje a uloží ji do účetnictví v našem soukromém cloudu. Stejně třídíme účtenky a další příchozí e-maily. Nikdo z nás je ručně nepřepisuje ani nepřeposílá. Totéž umíme postavit u vás.',
};

const UPDATED = '2026-11-05';
const REVISED_3 = '2027-01-01';
// The pages for Plzeň were added after the Search Console review of December 2026.
const REVISED = '2026-12-04';
// Service pages revised after the customer-persona review.
const REVISED_2 = '2026-12-05';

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
    relatedCases: ['zephyron-billing'],
    inHouse: IN_HOUSE_INVOICES,
    pricing: [], // TODO(Jan): orientační ceny
    updated: REVISED_2,
    localSlug: 'automatizace-procesu-plzen',
    topicSlugs: ['integrace-erp-crm-ucetnictvi', 'zpracovani-faktur-z-emailu'],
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
    relatedCases: ['salty-road-meet', 'zephyron-billing', 'clearway'],
    pricing: [], // TODO(Jan): orientační ceny
    updated: UPDATED,
    localSlug: 'software-na-zakazku-plzen',
    topicSlugs: ['crm-na-miru'],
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
        a: 'Úvodní hovor je zdarma, audit je placený a cenu znáte předem. Pravidelnou správu účtujeme měsíčním paušálem podle počtu lidí, zařízení a služeb. Přesnou nabídku dostanete po auditu.',
      },
      {
        q: 'Přijedete osobně?',
        a: 'Většinu věcí řešíme vzdáleně, je to rychlejší. Firmám v Plzni a okolí přijedeme i osobně, jinde po domluvě.',
      },
      {
        q: 'Řešíte i počítače, tiskárny a síť?',
        a: 'Podle domluvy. Hlavní je pro nás správa účtů, dat, záloh a zabezpečení. S hardwarem pomůžeme individuálně, nebo doporučíme partnera.',
      },
      {
        q: 'Jak rychle reagujete, když něco nefunguje?',
        a: 'Reakční dobu sepíšeme ve smlouvě o správě, podle toho, co vaše firma potřebuje. Nové poptávky vyřizujeme obvykle do jednoho pracovního dne.',
      },
    ],
    relatedCases: [],
    leadPerson: 'jan-rychlik',
    process: IT_PROCESS,
    priceModel: IT_PRICE,
    finalCta: IT_CTA,
    pricing: [], // TODO(Jan): orientační ceny
    updated: REVISED_2,
    topicSlugs: ['it-sprava-pro-male-firmy'],
  },
  {
    slug: 'weby-a-aplikace',
    title: 'Weby a webové aplikace',
    icon: 'web',
    art: 'radio',
    short:
      'Firemní weby od 20 000 Kč bez DPH, e-shopy a webové aplikace. Rychle se načtou na mobilu a dají se najít na Googlu.',
    metaTitle: 'Tvorba webových stránek Plzeň od 20 000 Kč',
    metaDescription:
      'Tvorba webových stránek a e-shopů pro firmy z Plzně i celé ČR. Firemní web od 20 000 Kč bez DPH, rychlý na mobilu a připravený pro Google. Konzultace zdarma.',
    heroTitle: 'Tvorba webových stránek a e-shopů v Plzni',
    heroLead:
      'Navrhneme a postavíme web na míru, který se rychle načte na mobilu a dá se najít na Googlu. Na přání přidáme administraci, ve které si texty a fotky měníte sami. Pracujeme pro firmy z Plzně i celé republiky.',
    intro: {
      title: 'Kolik stojí a co zahrnuje tvorba webových stránek?',
      body: [
        'Jednoduchý firemní web stavíme od 20 000 Kč bez DPH. Zahrnuje návrh podle vaší značky, zobrazení na mobilu, poptávkový formulář, základní nastavení pro Google a spuštění. Přesnou cenu znáte dřív, než začneme.',
        'Když web potřebuje víc, přidáme administraci pro vlastní úpravy, e-shop, přihlášky, rezervace nebo klientskou zónu. Cenu znáte vždy předem. Web i aplikace stojí na stejném základu, takže můžete začít malým webem a rozšířit ho později.',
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
        title: 'Návrh na míru',
        text: 'Vzhled podle vaší značky, bez šablony. Uvidíte ho dřív, než web začneme stavět.',
      },
      {
        title: 'Obsah ve vašich rukou',
        text: 'Na přání přidáme jednoduchou administraci (CMS), ve které texty, fotky a aktuality upravíte sami.',
      },
      {
        title: 'Připravený pro Google',
        text: 'Rychlé stránky, správné nadpisy a popisy, mapa webu, Search Console a měření návštěvnosti.',
      },
      {
        title: 'E-shop, přihlášky a formuláře',
        text: 'Poptávky rovnou do e-mailu nebo CRM, objednávky, rezervace a platby.',
      },
      {
        title: 'Hosting a údržba',
        text: 'Provoz, certifikáty, zálohy a aktualizace.',
      },
    ],
    examples: [
      'Firemní web s poptávkovým formulářem.',
      'E-shop s jedním produktem i celou nabídkou.',
      'Web s přihláškami nebo rezervacemi, napojený na interní systém.',
    ],
    faq: [
      {
        q: 'Kolik stojí tvorba webových stránek?',
        a: 'Jednoduchý firemní web stavíme od 20 000 Kč bez DPH. Administraci (CMS), e-shop, přihlášky nebo napojení na další systémy naceníme podle rozsahu. Cenu vždy znáte předem.',
      },
      {
        q: 'Jak dlouho trvá nový web?',
        a: 'Firemní web typicky několik týdnů. Nejvíc záleží na tom, jak rychle máme texty a podklady.',
      },
      {
        q: 'Můžeme si web upravovat sami?',
        a: 'Ano, když k webu přidáme administraci (CMS). V základní ceně není, naceníme ji podle toho, co chcete měnit. Bez ní úpravy uděláme za vás podle domluvy.',
      },
      {
        q: 'Předěláte náš starý web?',
        a: 'Ano. Obsah, který má smysl, převedeme a staré adresy přesměrujeme na nové, aby lidé z Googlu neskončili na chybové stránce.',
      },
      {
        q: 'Co se děje po spuštění?',
        a: 'Když chcete, staráme se o web dál: hosting, zálohy, aktualizace a úpravy. Rozsah i cenu domluvíme předem.',
      },
      {
        q: 'Děláte weby jen pro firmy z Plzně?',
        a: 'Ne, pracujeme pro celou Českou republiku. V Plzni sídlíme, takže se tu snadno potkáme osobně. Jinde se domluvíme po telefonu nebo přes video.',
      },
    ],
    relatedCases: ['salty-road-meet', 'belehrad-76', 'autoskola-falar', 'esn-uwb'],
    process: {
      title: 'Jak vznikne váš web',
      lead: 'V každém kroku víte, co se děje a co vás to bude stát.',
      steps: [
        { title: 'Úvodní hovor', text: 'Zdarma. Řeknete, co má web umět a pro koho je. My řekneme, kolik by to zhruba stálo.' },
        { title: 'Návrh', text: 'Domluvíme obsah, přesnou cenu a termín. Vzhled uvidíte dřív, než začneme stavět.' },
        { title: 'Stavba', text: 'Web průběžně vidíte na zkušební adrese a můžete ho připomínkovat.' },
        { title: 'Spuštění a péče', text: 'Web spustíme a zkontrolujeme, že vše funguje. Když chcete, staráme se o něj dál.' },
      ],
    },
    finalCta: {
      title: 'Potřebujete nový web?',
      lead: 'Napište nám, co má umět a pro koho je. Na konzultaci zdarma probereme rozsah a řekneme, kolik by to zhruba stálo.',
    },
    pricing: [
      {
        title: 'Firemní web',
        price: 'od 20 000 Kč',
        note: 'Bez DPH. Návrh, zobrazení na mobilu, poptávkový formulář, základní nastavení pro Google a spuštění.',
      },
      {
        title: 'E-shop, přihlášky nebo administrace',
        price: 'podle rozsahu',
        note: 'Administrace (CMS) pro vlastní úpravy, počet produktů, platby, doprava a napojení na další systémy.',
      },
      {
        title: 'Provoz a údržba',
        price: 'podle domluvy',
        note: 'Hosting, zálohy, aktualizace a drobné úpravy. Nepovinné.',
      },
    ],
    priceHint: 'Firemní web od 20 000 Kč bez DPH',
    updated: REVISED_3,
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
    relatedCases: ['zephyron-billing'],
    inHouse: IN_HOUSE_INVOICES,
    pricing: [],
    updated: REVISED_2,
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
        'V Plzni pracujeme i na projektech pro veřejnou správu a výzkum, například na mapě průjezdnosti ulic ClearWay ve spolupráci s městem Plzeň, SIT Port a Západočeskou univerzitou. Pro firmy z celé České republiky dodáváme po etapách a cenu každé etapy znáte předem.',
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
    relatedCases: ['salty-road-meet', 'clearway'],
    pricing: [],
    updated: REVISED,
    unlisted: true,
    parentSlug: 'interni-systemy',
  },
  {
    slug: 'integrace-erp-crm-ucetnictvi',
    title: 'Integrace ERP, CRM a účetnictví',
    icon: 'workflow',
    art: 'hourglass',
    short: 'Propojení účetnictví, CRM, ERP a e-shopu přes API, aby se data nepřepisovala ručně.',
    metaTitle: 'Integrace ERP, CRM a účetnictví přes API',
    metaDescription:
      'Propojíme účetnictví, CRM, ERP a e-shop přes API: obousměrná synchronizace faktur, objednávek a zákazníků, hlídání chyb a upozornění. Pro firmy z celé ČR.',
    heroTitle: 'Systémy, které si předávají data samy.',
    heroLead:
      'Propojíme účetnictví, CRM, ERP a e-shop tak, aby se faktury, objednávky a zákazníci neopisovali ručně. Stavíme to nad systémy, které už používáte.',
    intro: {
      title: 'Kdo propojí ERP, CRM a účetnictví přes API?',
      body: [
        'Zephyron Tech propojuje firemní systémy přes jejich API: účetní program, CRM, ERP, e-shop nebo sklad. Napíšeme integrační vrstvu, která data přenáší, převádí do správného tvaru a hlídá chyby, takže nemusíte vyměňovat žádný z existujících systémů.',
        'Pracovali jsme například s Fakturoidem, Microsoft 365 a Google Workspace přes jejich API, s bankovními výpisy, Shoptetem, Raynetem nebo s vlastními e-shopy. Seznam ale není hranice: napojíme i systém, který tu nevidíte, pokud to technicky jde.',
        'Před začátkem zjistíme, jaké API vaše systémy nabízejí a co umí. Když chybí, hledáme jinou cestu, třeba import a export souborů. Podle toho vám poctivě řekneme, co jde propojit a co ne.',
      ],
    },
    pains: [
      'Zákazníka nebo fakturu zadává někdo dvakrát: do CRM a do účetnictví.',
      'Stav skladu v e-shopu nesedí se skutečností.',
      'Každý systém má jinou verzi pravdy a nikdo neví, která platí.',
      'Dodavatel jednoho systému říká, že propojení se nedělá.',
    ],
    deliverables: [
      {
        title: 'Mapa systémů a dat',
        text: 'Zjistíme, co kde žije, jaká API jednotlivé systémy mají a které údaje se mají přenášet.',
      },
      {
        title: 'Integrační vrstva',
        text: 'Vlastní služba, která data stahuje, převádí a ukládá. Změna jednoho systému se neprojeví v ostatních.',
      },
      {
        title: 'Synchronizace v obou směrech',
        text: 'Pravidla pro to, který systém je zdrojem pravdy a co se stane při konfliktu údajů.',
      },
      {
        title: 'Hlídání chyb',
        text: 'Každý přenos se zapisuje. Při chybě přijde upozornění a nic se neztratí tiše.',
      },
    ],
    examples: [
      'Objednávka z e-shopu se zapíše do účetnictví a vystaví se faktura.',
      'Nový zákazník v CRM se vytvoří v účetnictví a obráceně.',
      'Stav skladu se synchronizuje mezi ERP a e-shopem.',
    ],
    faq: [
      {
        q: 'Musíme měnit systémy, které používáme?',
        a: 'Většinou ne. Integraci stavíme nad tím, co už máte. Výměnu doporučíme jen tam, kde systém propojit nejde a opravdu vás brzdí.',
      },
      {
        q: 'Co když systém nemá API?',
        a: 'Zkusíme export a import souborů, propojení na úrovni databáze nebo jiný podporovaný způsob. Pokud žádný rozumný není, řekneme to hned na začátku.',
      },
      {
        q: 'Je lepší hotový konektor, nebo vlastní integrace?',
        a: 'Když hotový konektor pokryje vaše potřeby, doporučíme ho. Vlastní integraci dává smysl psát tam, kde konektor neumí vaše pravidla nebo kde jde o více systémů najednou.',
      },
      {
        q: 'Napojíte i systém, který na webu nevidím?',
        a: 'Pravděpodobně ano. Na úvodní konzultaci zdarma zjistíme, co váš systém nabízí, a u nejistých případů nejdřív ověříme proveditelnost na malém prototypu, než se pustíme do celé integrace.',
      },
      {
        q: 'Kde integrace poběží a komu patří kód?',
        a: 'Kód i repozitář patří vám a dostanete je včetně dokumentace. Integrace může běžet na vašem serveru, nebo u nás ve spravovaném cloudu v EU, podle toho, co vám vyhovuje.',
      },
      {
        q: 'Jak poznáme, že integrace funguje?',
        a: 'Každý přenos se zapisuje a hlídá. Když něco selže, přijde upozornění nám i vám a data se po opravě dopraví znovu, nic se neztratí potichu.',
      },
    ],
    relatedCases: ['zephyron-billing', 'belehrad-76'],
    inHouse: IN_HOUSE_INVOICES,
    leadPerson: 'jan-rychlik',
    pricing: [],
    updated: REVISED_2,
    unlisted: true,
    parentSlug: 'automatizace-procesu',
  },
  {
    slug: 'zpracovani-faktur-z-emailu',
    title: 'Automatické zpracování faktur a objednávek z e-mailu',
    icon: 'workflow',
    art: 'hourglass',
    short: 'Faktury a objednávky z e-mailů se přečtou automaticky a zapíšou do vašeho systému.',
    metaTitle: 'Zpracování faktur a objednávek z e-mailu',
    metaDescription:
      'Faktury a objednávky z e-mailů přečteme automaticky, zkontrolujeme a zapíšeme do účetnictví nebo ERP. Nejasné případy jdou ke kontrole člověku. Pro firmy z celé ČR.',
    heroTitle: 'Přestaňte opisovat faktury z e-mailů.',
    heroLead:
      'Nastavíme vytěžování faktur a objednávek z e-mailů. Údaje se přečtou, zkontrolují a zapíšou do vašeho systému, a když si automat není jistý, pošle dokument člověku.',
    intro: {
      title: 'Jak zautomatizovat přepisování faktur a objednávek z e-mailů?',
      body: [
        'Automatizace sleduje příchozí poštu, rozpozná fakturu nebo objednávku v PDF, Excelu i textu e-mailu, vytáhne z ní údaje a zapíše je do vašeho účetnictví nebo ERP. Nejasné případy a podezřelé hodnoty pošle zaměstnanci ke schválení, takže kontrolu nahrazujete jen tam, kde není potřeba.',
        'Nemusíte kvůli tomu měnit systém ani způsob, jakým vám dodavatelé a zákazníci dokumenty posílají. Zephyron Tech sídlí v Plzni a pracuje pro firmy z celé České republiky.',
      ],
    },
    pains: [
      'Někdo každý den opisuje položky z faktur a objednávek do systému.',
      'V přepsaných číslech se občas objeví chyba, kterou nikdo nehledá.',
      'Dokumenty chodí v různých formátech a od různých dodavatelů.',
      'Ve špičce se zpracování zdržuje a platby se opožďují.',
    ],
    deliverables: [
      {
        title: 'Sledování schránky',
        text: 'Automat zpracuje přílohy i text e-mailu z vybrané schránky nebo složky.',
      },
      {
        title: 'Čtení dokumentů',
        text: 'Vytáhne dodavatele, IČO, částky, položky, termíny a čísla objednávek z PDF, Excelu i e-mailu.',
      },
      {
        title: 'Kontrola a duplicity',
        text: 'Ověří správnost údajů a upozorní na dvakrát doručený doklad nebo nesedící částku.',
      },
      {
        title: 'Zápis do systému a schvalování',
        text: 'Hotová data se zapíšou do účetnictví nebo ERP. Nejasné případy jdou ke schválení člověku.',
      },
    ],
    examples: [
      'Objednávka přijde e-mailem jako PDF, zapíše se do systému a zákazníkovi odejde potvrzení.',
      'Faktura od dodavatele se přečte, zkontroluje a připraví k úhradě.',
      'Duplicitní doklad se zachytí dřív, než se zaplatí.',
    ],
    faq: [
      {
        q: 'Funguje to s naším účetním programem?',
        a: 'Záleží na tom, jaké napojení program nabízí. Při úvodní konzultaci zjistíme, jaký systém používáte, a řekneme vám, jak do něj data dostaneme.',
      },
      {
        q: 'Co když automat údaj přečte špatně?',
        a: 'Nejistý nebo podezřelý doklad se nezapíše sám, ale jde ke kontrole člověku. Každé zpracování se zapisuje, takže zpětně uvidíte, co se stalo.',
      },
      {
        q: 'Musí nám dodavatelé posílat faktury jinak?',
        a: 'Ne. Automat se přizpůsobí tomu, co už chodí, včetně různých formátů a rozložení dokumentů.',
      },
    ],
    relatedCases: ['zephyron-billing'],
    inHouse: IN_HOUSE_INVOICES,
    pricing: [],
    updated: REVISED_2,
    unlisted: true,
    parentSlug: 'automatizace-procesu',
  },
  {
    slug: 'it-sprava-pro-male-firmy',
    title: 'IT správa pro malé firmy',
    icon: 'support',
    art: 'wrench',
    short: 'Správa IT pro malé firmy: účty, zálohy, zabezpečení a Microsoft 365 nebo Google Workspace.',
    metaTitle: 'IT správa pro malé firmy',
    metaDescription:
      'IT správa pro malé firmy bez vlastního IT oddělení: Microsoft 365, Google Workspace, zálohy a zabezpečení. Začínáme auditem se seznamem rizik. Plzeň a celá ČR.',
    heroTitle: 'IT pro firmu, která nemá IT oddělení.',
    heroLead:
      'Malá firma nepotřebuje správce na plný úvazek, ale potřebuje, aby někdo odpovídal za účty, zálohy a zabezpečení. Začneme auditem a dostanete seznam rizik seřazený podle důležitosti.',
    intro: {
      title: 'Komu svěřit IT správu malé firmy?',
      body: [
        'Když firma nemá vlastní IT oddělení, stará se o počítače ten, kdo jim nejlépe rozumí. Zephyron Tech převezme správu Microsoft 365 nebo Google Workspace, nastaví dvoufázové ověření a zálohy a bude vědět, kdo má k čemu přístup. Jde o jednoho člověka, který za vaše IT odpovídá.',
        'Sídlíme v Plzni a pracujeme pro firmy z celé České republiky. Rozsah si určujete sami: pravidelná správa, jednorázové práce, nebo obojí.',
      ],
    },
    pains: [
      'Firma má několik počítačů a účtů a nikdo za ně nezodpovídá.',
      'Vše řeší kolega, který na to nemá čas a zrovna je na dovolené.',
      'Zálohy možná běží, ale nikdo nezkoušel obnovu.',
      'Nový zaměstnanec čeká na účty a zařízení.',
    ],
    deliverables: [
      {
        title: 'Úvodní audit',
        text: 'Zmapujeme účty, zařízení, zálohy a zabezpečení a dostanete seznam rizik seřazený podle důležitosti.',
      },
      {
        title: 'Správa účtů a e-mailu',
        text: 'Microsoft 365 nebo Google Workspace: uživatelé, sdílené disky, licence a oprávnění.',
      },
      {
        title: 'Zálohy a zabezpečení',
        text: 'Pravidelné zálohy s vyzkoušenou obnovou, dvoufázové ověření a správa hesel.',
      },
      {
        title: 'Nástupy a odchody',
        text: 'Účty a přístupy jsou připravené první den a při odchodu se bezpečně odeberou.',
      },
    ],
    examples: [
      'Audit: co je v pořádku, co hrozí a co řešit jako první.',
      'Přechod e-mailu a dokumentů do Microsoft 365 nebo Google Workspace.',
      'Pravidelný dohled nad zálohami a zabezpečením.',
    ],
    faq: [
      {
        q: 'Máme jen pár lidí. Dává to smysl?',
        a: 'Právě pro malé firmy je to nejčastěji užitečné: nepotřebujete správce na plný úvazek, jen někoho, kdo za IT odpovídá a ví, co se kde děje.',
      },
      {
        q: 'Kde začít?',
        a: 'Úvodním auditem. Dostanete seznam rizik seřazený podle důležitosti a sami se rozhodnete, co s ním uděláte.',
      },
      {
        q: 'Jak funguje cena?',
        a: 'Úvodní hovor je zdarma, audit je placený a cenu znáte předem. Správu pak účtujeme měsíčním paušálem podle počtu lidí a zařízení.',
      },
      {
        q: 'Přijedete osobně?',
        a: 'Většinu věcí řešíme vzdáleně, je to rychlejší. Firmám v Plzni a okolí přijedeme i osobně, jinde po domluvě.',
      },
      {
        q: 'Řešíte i počítače, tiskárny a síť?',
        a: 'Podle domluvy. Hlavní je pro nás správa účtů, dat, záloh a zabezpečení. S hardwarem pomůžeme individuálně, nebo doporučíme partnera.',
      },
      {
        q: 'Jak rychle reagujete, když něco nefunguje?',
        a: 'Reakční dobu sepíšeme ve smlouvě o správě, podle toho, co vaše firma potřebuje. Nové poptávky vyřizujeme obvykle do jednoho pracovního dne.',
      },
    ],
    relatedCases: [],
    leadPerson: 'jan-rychlik',
    process: IT_PROCESS,
    priceModel: IT_PRICE,
    finalCta: IT_CTA,
    pricing: [],
    updated: REVISED_2,
    unlisted: true,
    parentSlug: 'it-podpora',
  },
  {
    slug: 'crm-na-miru',
    title: 'CRM na míru',
    icon: 'system',
    art: 'macintosh',
    short: 'CRM postavené podle toho, jak vaše firma prodává, a napojené na účetnictví, e-mail a další systémy.',
    metaTitle: 'CRM na míru: vývoj CRM na zakázku',
    metaDescription:
      'Vývoj CRM na míru pro firmy, kterým hotové CRM nesedí: obchodní případy, nabídky a zakázky podle vašeho procesu, napojené na účetnictví a e-mail. Konzultace zdarma.',
    heroTitle: 'CRM, které sedí vašemu prodeji.',
    heroLead:
      'Postavíme CRM podle toho, jak vaše firma opravdu prodává, a napojíme ho na účetnictví, e-mail a další systémy. Nebo vám řekneme, že vám stačí hotové.',
    intro: {
      title: 'Kdy se vyplatí CRM na míru a kdy hotové?',
      body: [
        'Hotové CRM stačí, když prodáváte přímočaře a jeho funkce pokryjí váš proces bez obcházení. CRM na míru se vyplatí, když kvůli hotovému měníte způsob práce, platíte za moduly, které nepoužíváte, nebo vám chybí napojení na účetnictví, zakázky nebo výrobu.',
        'Zephyron Tech vyvíjí CRM na zakázku i integruje hotová CRM do firemní infrastruktury. Začínáme tím, jak váš prodej dnes běží, a dodáváme po etapách, takže první část používáte za pár týdnů. Sídlíme v Plzni a pracujeme pro firmy z celé České republiky.',
      ],
    },
    pains: [
      'Obchodní případy žijí v tabulkách a e-mailech a nikdo nevidí celý obraz.',
      'Hotové CRM neumí váš proces nabídek, zakázek nebo opakovaných objednávek.',
      'Data zákazníků se do účetnictví a zpět přepisují ručně.',
      'Platíte za licence na uživatele a využíváte zlomek funkcí.',
    ],
    deliverables: [
      {
        title: 'Analýza prodejního procesu',
        text: 'Projdeme, jak obchod skutečně probíhá od poptávky po fakturu, a vybereme, co CRM musí umět.',
      },
      {
        title: 'Kontakty, případy a nabídky',
        text: 'Evidence zákazníků, obchodních příležitostí, nabídek a úkolů přesně v tvaru, který používáte.',
      },
      {
        title: 'Napojení na ostatní systémy',
        text: 'Účetnictví, e-mail, kalendář, e-shop nebo výroba. Data se přenášejí sama a nic se nepřepisuje.',
      },
      {
        title: 'Vývoj po etapách a provoz',
        text: 'Nejdřív to, co ušetří nejvíc času. Po spuštění se o systém staráme a rozvíjíme ho.',
      },
    ],
    examples: [
      'CRM s nabídkami, které se po schválení mění na zakázku a fakturu.',
      'Přehled obchodních případů s upomínkami na zákazníky, kteří čekají na odpověď.',
      'Napojení stávajícího CRM na účetnictví a e-mail.',
    ],
    faq: [
      {
        q: 'Proč ne hotové CRM?',
        a: 'Když existuje hotové, které vám sedí, doporučíme ho. CRM na míru dává smysl, když kvůli hotovému obcházíte proces nebo chybí napojení, které potřebujete.',
      },
      {
        q: 'Umíte i integraci stávajícího CRM?',
        a: 'Ano. Hotové CRM umíme napojit na účetnictví, ERP, e-shop nebo vlastní systémy přes API.',
      },
      {
        q: 'Kolik stojí CRM na míru?',
        a: 'Záleží na rozsahu. Po úvodní konzultaci, která je zdarma, znáte orientační rozpočet a po analýze přesnou cenu první etapy.',
      },
    ],
    relatedCases: [],
    pricing: [],
    updated: REVISED,
    unlisted: true,
    parentSlug: 'interni-systemy',
  },
];

/** The services shown as cards, in menus and in the footer. */
// The order on cards, in the footer and in llms.txt: the lead offer first, then
// websites, the easiest first job to start with.
const ORDER = ['interni-systemy', 'weby-a-aplikace', 'automatizace-procesu', 'it-podpora'];
export const listedServices = services
  .filter((s) => !s.unlisted)
  .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
