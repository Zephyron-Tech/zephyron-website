import Image from 'next/image';
import { ArrowDown, BookOpen, Check, Cloud, FileText, Landmark, Mail, RefreshCw, Rocket, ScanText } from 'lucide-react';
import { Phone } from '../CaseShowcase';
import { CoverInvoice } from './CoverInvoice';
import { InView } from '../InView';
import { ScreenWay, type ScreenStep } from '../ScreenWay';
import { ZoomPicture } from '../ZoomPicture';

const DIR = '/screenshots/billing';

const STEPS: ScreenStep[] = [
  {
    title: 'Píšu fakturu a rovnou ji vidím',
    text: 'Při psaní se hned kreslí přesně to PDF, které klient dostane. Firmu podle IČO doplní ARES a opakované položky vložím z ceníku.',
    img: 'editor',
    alt: 'Editor faktury: vlevo formulář s odběratelem a daty, vpravo živý náhled hotové faktury',
  },
  {
    title: 'Vystavím a pošlu',
    text: 'Číslo přidělí systém až při vystavení, takže v řadě nevznikne mezera. E-mail je předvyplněný a PDF se přiloží samo.',
    img: 'odeslani',
    alt: 'Okno Odeslat e-mailem s předvyplněným příjemcem, předmětem a textem zprávy',
  },
  {
    title: 'Klient otevře odkaz a zaplatí',
    text: 'Bez přihlášení uvidí fakturu, QR platbu a PDF ke stažení. My vidíme, kdy ji otevřel.',
    img: 'odkaz',
    alt: 'Stránka faktury pro klienta s částkou, číslem účtu a QR kódem k platbě',
  },
  {
    title: 'Banka ohlásí platbu',
    text: 'Když sedí variabilní symbol i částka, faktura se sama označí jako uhrazená. V historii zůstane, co se s ní kdy stalo.',
    img: 'uhrazeno',
    alt: 'Detail uhrazené faktury s datem úhrady, otevřením klientem a historií',
  },
  {
    title: 'Účetní dostane jeden balíček',
    text: 'Vydané i přijaté doklady za měsíc, čtvrtletí nebo rok v jednom ZIPu: PDF, ISDOC pro účetní program a přehledy pro Excel.',
    img: 'export',
    alt: 'Export pro účetní: výběr období, tlačítko Stáhnout ZIP a seznam obsahu balíčku',
  },
];

/** The opening picture: the app, with a real invoice and a phone laid over it. */
export function BillingCover() {
  return (
    <>
      <div className="relative [container-type:inline-size]">
        <div className="overflow-hidden rounded-3xl bg-accent pl-[7%] pt-[6%] sm:pl-[13%] sm:pt-[5%]">
          <Image
            src={`${DIR}/uvod.webp`}
            alt="Přehled v Zephyron Billing: vyfakturováno, neuhrazeno, náklady a faktury po splatnosti"
            width={2400}
            height={1500}
            preload
            quality={92}
            sizes="(min-width: 1200px) 980px, 90vw"
            className="aspect-[16/10] h-auto w-full rounded-tl-2xl border-l-4 border-t-4 border-[#a79fff] object-cover object-left-top sm:aspect-[16/9]"
          />
        </div>
        <CoverInvoice />
        <Phone
          screen={{ src: `${DIR}/uvod-mobil.webp`, alt: 'Zephyron Billing na telefonu', width: 900, height: 1846 }}
          className="absolute -bottom-8 right-[4%] w-[22%] md:-bottom-14 md:w-[18%]"
        />
      </div>
      <p className="mx-auto mt-12 text-center text-[13px] text-muted md:mb-20 md:mt-5 md:w-[40%]">
        Firmy a částky na obrázcích jsou smyšlené.
      </p>
    </>
  );
}

export function BillingStory() {
  return (
    <>
      <div className="pt-10 md:pt-14">
        <ScreenWay
          title="Cesta jedné faktury"
          lead="Od prvního řádku po podklady pro účetní. Nikde se nic neopisuje."
          dir={DIR}
          steps={STEPS}
        />
      </div>
      <BankMatch />
      <BrandInvoice />
      <Costs />
      <Recurring />
      <Connected />
      <More />
      <WhenCustom />
    </>
  );
}

function Head({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-10">
      <h2 className="text-3xl text-ink sm:text-4xl lg:text-5xl">{title}</h2>
      <div className="prose-z max-w-[62ch]">{children}</div>
    </div>
  );
}

// ── Bank ────────────────────────────────────────────────────────────────

const BOOKINGS = [
  { who: 'Truhlárna Javor', amount: '+77 700 Kč', vs: 'VS 20260014' },
  { who: 'Serverovna', amount: '−1 480 Kč', vs: 'VS 26120417' },
  { who: 'Kavárna U Lípy', amount: '+6 000 Kč', vs: 'VS 20260011' },
  { who: 'Doménovka', amount: '−418 Kč', vs: 'VS 2612087' },
];
// In the order they stand on the right; `from` is the booking that belongs to each.
const DOCS = [
  { from: 1, title: 'Přijatá faktura za server', amount: '1 480 Kč', sure: true },
  { from: 2, title: 'Vydaná faktura 20260011', amount: '11 400 Kč', sure: false },
  { from: 3, title: 'Přijatá faktura za doménu', amount: '418 Kč', sure: true },
  { from: 0, title: 'Vydaná faktura 20260014', amount: '77 700 Kč', sure: true },
];

function Booking({ b }: { b: (typeof BOOKINGS)[number] }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span>
        <span className="block font-medium leading-snug text-ink">{b.who}</span>
        <span className="block text-sm text-muted">{b.vs}</span>
      </span>
      <span
        className={`shrink-0 whitespace-nowrap font-display text-lg font-semibold tabular-nums ${b.amount.startsWith('+') ? 'text-ok' : 'text-ink'}`}
      >
        {b.amount}
      </span>
    </div>
  );
}

function Doc({ d }: { d: (typeof DOCS)[number] }) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="font-medium leading-snug">{d.title}</span>
        <span className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tabular-nums">{d.amount}</span>
      </div>
      <div className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
        {d.sure ? (
          <>
            <Check size={15} strokeWidth={3} className="text-[#a79fff]" aria-hidden /> Spárováno samo
          </>
        ) : (
          'Přišla jen část, potvrdí člověk'
        )}
      </div>
    </>
  );
}

function BankMatch() {
  const n = DOCS.length;
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title="Každá platba najde svůj doklad">
        <p>
          Billing je napojený na API našeho podnikatelského účtu u MONETA Money Bank. Čte příchozí i odchozí platby a
          hledá k nim faktury, které jsme vystavili, i ty, které jsme dostali.
        </p>
        <p>
          Jasnou shodu spáruje sám. Když něco nesedí, jen navrhne a rozhodne člověk. Přístup k účtu je pouze pro čtení,
          takže systém nemůže nic zaplatit.
        </p>
      </Head>

      <InView className="group/match mt-10 rounded-3xl bg-card p-5 sm:p-8 lg:p-12 md:mt-12">
        <div className="hidden lg:grid lg:grid-cols-[1fr_clamp(70px,13vw,170px)_1fr]">
          <h3 className="pb-4 text-base text-ink-2">Pohyby na účtu</h3>
          <span />
          <h3 className="pb-4 text-base text-ink-2">Doklady v Billingu</h3>
          <ul className="grid auto-rows-[88px]">
            {BOOKINGS.map((b) => (
              <li key={b.vs} className="flex flex-col justify-center py-1.5">
                <div className="rounded-2xl bg-paper px-5 py-3.5">
                  <Booking b={b} />
                </div>
              </li>
            ))}
          </ul>
          <div className="relative">
            <svg
              viewBox={`0 0 100 ${n * 88}`}
              preserveAspectRatio="none"
              fill="none"
              aria-hidden
              className="match-lines absolute inset-0 h-full w-full"
            >
              {DOCS.map((d, i) => {
                const a = d.from * 88 + 44;
                const b = i * 88 + 44;
                return (
                  <path
                    key={d.title}
                    d={`M0 ${a} C 55 ${a}, 45 ${b}, 100 ${b}`}
                    strokeWidth={d.sure ? 3 : 2}
                    strokeDasharray={d.sure ? undefined : '6 6'}
                    vectorEffect="non-scaling-stroke"
                    className={d.sure ? 'stroke-accent' : 'stroke-muted'}
                  />
                );
              })}
            </svg>
          </div>
          <ul className="grid auto-rows-[88px]">
            {DOCS.map((d) => (
              <li key={d.title} className="flex flex-col justify-center py-1.5">
                <div className="rounded-2xl bg-night px-5 py-3.5 text-white">
                  <Doc d={d} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Phones: every payment right above its document. */}
        <ul className="grid gap-7 sm:max-lg:grid-cols-2 lg:hidden">
          {DOCS.map((d) => (
            <li key={d.title}>
              <div className="rounded-2xl bg-paper px-4 py-3.5">
                <Booking b={BOOKINGS[d.from]} />
              </div>
              <ArrowDown size={22} className={`mx-auto my-1.5 ${d.sure ? 'text-accent' : 'text-muted'}`} aria-hidden />
              <div className="rounded-2xl bg-night px-4 py-3.5 text-white">
                <Doc d={d} />
              </div>
            </li>
          ))}
        </ul>
      </InView>
    </section>
  );
}

// ── The invoice itself ──────────────────────────────────────────────────

const NOTES = [
  { side: 'left', top: '9%', title: 'Naše logo, barvy a písmo', text: 'Stejný styl jako náš web a aplikace.' },
  { side: 'left', top: '40%', title: 'Položky po skupinách', text: 'Klient vidí, za co platí, i u delší faktury.' },
  { side: 'right', top: '9%', title: 'Česky i anglicky', text: 'V korunách, eurech i dolarech, s kurzem ČNB.' },
  { side: 'right', top: '63%', title: 'QR platba', text: 'Klient nic neopisuje, jen načte kód.' },
] as const;

function BrandInvoice() {
  const note = (n: (typeof NOTES)[number]) => (
    <>
      <h3 className="text-lg text-ink">{n.title}</h3>
      <p className="mt-1 text-[15px] text-pretty text-ink-2">{n.text}</p>
    </>
  );
  return (
    <section className="container-page pt-20 md:pt-28">
      <div className="overflow-hidden rounded-3xl bg-accent-line px-5 pt-8 sm:px-8 sm:pt-12 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl text-ink sm:text-4xl lg:text-5xl">Faktura, která vypadá jako my</h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-lg text-ink-2">
            Nevybírali jsme ze šablon. Navrhli jsme si vlastní a stejnou fakturu vidíme v editoru, na webu i v PDF.
          </p>
        </div>
        <div className="mt-10 grid lg:mt-14 lg:grid-cols-[1fr_minmax(0,500px)_1fr]">
          {(['left', 'right'] as const).map((side) => (
            <div key={side} className={`relative max-lg:hidden ${side === 'left' ? 'order-1' : 'order-3'}`}>
              {NOTES.filter((n) => n.side === side).map((n) => (
                <div
                  key={n.title}
                  className={`absolute inset-x-0 ${side === 'left' ? 'pr-7' : 'pl-7'}`}
                  style={{ top: n.top }}
                >
                  <span
                    aria-hidden
                    className="mb-4 block h-0.5 w-[calc(100%+28px)] bg-accent"
                    style={side === 'right' ? { marginLeft: -28 } : undefined}
                  />
                  {note(n)}
                </div>
              ))}
            </div>
          ))}
          <div className="relative order-2 mx-auto aspect-[1/1.12] w-full max-w-[500px] overflow-hidden rounded-t-xl shadow-[0_-10px_70px_-10px_rgb(17_19_30/0.3)]">
            <Image
              src={`${DIR}/faktura.webp`}
              alt="Faktura Zephyron Tech: logo, odběratel, položky ve skupině, částka k úhradě a platební údaje s QR kódem"
              width={1400}
              height={1980}
              quality={92}
              sizes="(min-width: 1024px) 500px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:hidden">
            {NOTES.map((n) => (
              <div key={n.title}>{note(n)}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Costs ───────────────────────────────────────────────────────────────

const READING = [
  { icon: Mail, title: 'Faktura přijde e-mailem', text: 'Třeba za server, doménu nebo jízdenku.' },
  {
    icon: ScanText,
    title: 'AI z ní přečte údaje',
    text: 'Dodavatele, částku, splatnost i variabilní symbol. Běží u nás, doklady neposílá žádné cizí službě.',
  },
  { icon: FileText, title: 'Doklad je v nákladech', text: 'Když si bot není jistý, nechá ho ke kontrole.' },
];

function Costs() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title="Příjmy i výdaje na jednom místě">
        <p>
          Vedle vystavených faktur máme všechno, co firma nakoupila. Vidíme, kolik přišlo, kolik odešlo a za co, bez
          skládání tabulek.
        </p>
        <p>Přijaté faktury do systému nepřepisujeme. Obstará to bot, který čte firemní e-mail.</p>
      </Head>
      <div className="mt-10 rounded-3xl bg-night p-2.5 sm:p-3 md:mt-12">
        <ZoomPicture
          src={`${DIR}/naklady.webp`}
          alt="Náklady: součty za rok a měsíc a rozpad podle dodavatelů"
          width={2640}
          height={1848}
          className="max-sm:hidden"
        >
          <Image
            src={`${DIR}/naklady.webp`}
            alt="Náklady: součty za rok a měsíc a rozpad podle dodavatelů"
            width={2640}
            height={1848}
            quality={92}
            sizes="(min-width: 1200px) 1100px, 100vw"
            className="aspect-[16/9] h-auto w-full object-cover object-top"
          />
        </ZoomPicture>
        <ZoomPicture
          src={`${DIR}/naklady-mobil.webp`}
          alt="Náklady na telefonu"
          width={900}
          height={1846}
          className="aspect-[4/5] sm:hidden"
        >
          <Image
            src={`${DIR}/naklady-mobil.webp`}
            alt="Náklady na telefonu"
            width={900}
            height={1846}
            quality={92}
            sizes="100vw"
            className="h-auto w-full"
          />
        </ZoomPicture>
      </div>
      <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <ol className="relative grid gap-8">
          <span aria-hidden className="absolute bottom-8 left-[23px] top-6 w-0.5 bg-accent" />
          {READING.map(({ icon: Icon, title, text }) => (
            <li key={title} className="relative flex gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-white">
                <Icon size={22} aria-hidden />
              </span>
              <div>
                <h3 className="text-xl text-ink">{title}</h3>
                <p className="mt-1.5 text-pretty text-ink-2">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="rounded-3xl bg-night p-2.5 sm:p-3">
          <ZoomPicture
            src={`${DIR}/doklad.webp`}
            alt="Přijatá faktura vlevo a údaje, které z ní systém přečetl, vpravo"
            width={2640}
            height={1848}
          >
            <Image
              src={`${DIR}/doklad.webp`}
              alt="Přijatá faktura vlevo a údaje, které z ní systém přečetl, vpravo"
              width={2640}
              height={1848}
              quality={92}
              sizes="(min-width: 1200px) 640px, 100vw"
              className="aspect-[5/3] h-auto w-full object-cover object-top"
            />
          </ZoomPicture>
        </div>
      </div>
    </section>
  );
}

// ── Recurring ───────────────────────────────────────────────────────────

const MODES = [
  { title: 'Připravit koncept', text: 'Faktura čeká na kontrolu a vystavíme ji sami.' },
  { title: 'Rovnou vystavit', text: 'Dostane číslo a PDF, odeslání je na nás.' },
  { title: 'Vystavit a poslat', text: 'V daný den odejde klientovi e-mailem, bez jediného kliknutí.' },
];

function Recurring() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <div className="grid gap-10 rounded-3xl bg-card p-5 sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-12 lg:p-12">
        <div>
          <h2 className="text-3xl text-ink sm:text-4xl">Hosting a správa se fakturují samy</h2>
          <p className="prose-z mt-4">
            Nastavíme interval a položky, období si systém doplní do textu sám. U každé opakované faktury určíme, jak
            moc jí věříme:
          </p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {MODES.map((m) => (
              <div key={m.title} className="py-4">
                <dt className="font-display text-lg font-semibold text-ink">{m.title}</dt>
                <dd className="mt-0.5 text-pretty text-ink-2">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <ZoomPicture
            src={`${DIR}/opakovane.webp`}
            alt="Opakovaná faktura za hosting: interval každý měsíc, volba Vystavit a poslat a náhled příští faktury"
            width={2640}
            height={1848}
            className="max-sm:hidden"
          >
            <Image
              src={`${DIR}/opakovane.webp`}
              alt="Opakovaná faktura za hosting: interval každý měsíc, volba Vystavit a poslat a náhled příští faktury"
              width={2640}
              height={1848}
              quality={92}
              sizes="(min-width: 1200px) 620px, 100vw"
              className="h-auto w-full"
            />
          </ZoomPicture>
          <ZoomPicture
            src={`${DIR}/opakovane-mobil.webp`}
            alt="Nastavení opakované faktury na telefonu"
            width={900}
            height={1846}
            className="aspect-[4/5] sm:hidden"
          >
            <Image
              src={`${DIR}/opakovane-mobil.webp`}
              alt="Nastavení opakované faktury na telefonu"
              width={900}
              height={1846}
              quality={92}
              sizes="100vw"
              className="h-auto w-full"
            />
          </ZoomPicture>
        </div>
      </div>
    </section>
  );
}

// ── Connections ─────────────────────────────────────────────────────────

const FEEDS = [
  { title: 'Banka', text: 'platby tam i zpět' },
  { title: 'E-mailový bot', text: 'přijaté faktury a účtenky' },
  { title: 'Naše další systémy', text: 'klienti a koncepty přes API' },
];
const LOOKUPS = [
  { title: 'ARES', text: 'údaje firem podle IČO' },
  { title: 'VIES', text: 'ověření DIČ v EU' },
  { title: 'ČNB', text: 'denní kurzy měn' },
];
const APPS = [
  { icon: FileText, name: 'Billing', text: 'fakturace' },
  { icon: Rocket, name: 'Gust', text: 'nasazování webů a aplikací' },
  { icon: BookOpen, name: 'Wiki', text: 'firemní know-how' },
  { icon: Cloud, name: 'Cloud', text: 'soubory a doklady' },
];

function Branches({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 300"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
      className={`match-lines absolute inset-0 h-full w-full ${flip ? '-scale-x-100' : ''}`}
    >
      {[50, 150, 250].map((y) => (
        <path
          key={y}
          d={`M0 ${y} C 55 ${y}, 45 150, 100 150`}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          className="stroke-[#8b80ff]"
        />
      ))}
    </svg>
  );
}

function Connected() {
  const list = (items: typeof FEEDS) => (
    <ul className="grid gap-3 sm:max-lg:grid-cols-3 lg:auto-rows-fr">
      {items.map((x) => (
        <li key={x.title} className="flex flex-col justify-center rounded-2xl bg-night-2 px-5 py-4">
          <h3 className="text-lg text-white">{x.title}</h3>
          <p className="text-[15px] text-white/75">{x.text}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="container-page pt-20 md:pt-28">
      <div className="rounded-3xl bg-night p-5 text-white sm:p-8 lg:p-12">
        <div className="grid gap-4 md:grid-cols-2 md:gap-10">
          <h2 className="text-3xl text-white sm:text-4xl lg:text-5xl">Zapadá do zbytku firmy</h2>
          <p className="max-w-[62ch] text-[17px] leading-[1.7] text-white/80">
            Billing si bere data odtamtud, kde už jsou, a předává je dál. Vypadá i ovládá se jako naše další aplikace.
          </p>
        </div>
        <InView className="group/match mt-10 grid items-stretch gap-3 lg:mt-14 lg:grid-cols-[1fr_90px_auto_90px_1fr] lg:gap-0">
          {list(FEEDS)}
          <div className="relative max-lg:hidden">
            <Branches />
          </div>
          <div className="flex items-center justify-center gap-4 py-4 lg:flex-col lg:px-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing to optimise */}
            <img src="/logos/billing-icon.svg" alt="" className="size-20 lg:size-32" />
            <span className="font-display text-xl font-semibold">Billing</span>
          </div>
          <div className="relative max-lg:hidden">
            <Branches flip />
          </div>
          {list(LOOKUPS)}
        </InView>
        <div className="mt-10 grid gap-6 border-t border-night-line pt-8 lg:mt-14 lg:grid-cols-[1fr_2fr] lg:gap-10 lg:pt-10">
          <div>
            <h3 className="text-2xl text-white">Jedno přihlášení do všeho</h3>
            <p className="mt-2 text-pretty text-white/75">
              Přes Authentik se jedním účtem dostaneme do všech interních systémů. Když někdo z firmy odejde, přístup mu
              vypneme na jednom místě.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
            {APPS.map(({ icon: Icon, name, text }) => (
              <li key={name}>
                <Icon size={28} strokeWidth={1.75} className="text-[#a79fff]" aria-hidden />
                <div className="mt-3 font-display text-lg font-semibold">{name}</div>
                <div className="text-sm text-pretty text-white/75">{text}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ── Everything else ─────────────────────────────────────────────────────

const MORE = [
  {
    icon: FileText,
    title: 'Doklady',
    items: [
      'Zálohové faktury a jejich odečtení v konečné faktuře',
      'Dobropisy a doklady k přijaté platbě',
      'Slevy na položku i celou fakturu, třeba zadáním cílové ceny',
      'Náhled konceptu, který klient otevře bez přihlášení',
    ],
  },
  {
    icon: Landmark,
    title: 'Peníze a daně',
    items: [
      'Hlídání obratu pro registraci k DPH',
      'Přechod na plátce DPH zadáním jednoho data',
      'Reverse charge a souhrnné hlášení pro služby do EU',
      'Částečné úhrady a přehled, kolik zbývá',
    ],
  },
  {
    icon: RefreshCw,
    title: 'Aby nic neuteklo',
    items: [
      'Automatické upomínky po splatnosti',
      'Upozornění, když chybí pravidelná faktura od dodavatele',
      'Historie, kdo co kdy změnil',
      'Přístup pro účetní jen ke čtení a exportu',
    ],
  },
];

function More() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <h2 className="text-3xl text-ink sm:text-4xl">A co ještě umí</h2>
      <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-3">
        {MORE.map(({ icon: Icon, title, items }) => (
          <div key={title}>
            <h3 className="flex items-center gap-3 text-xl text-ink">
              <Icon size={22} className="text-accent" aria-hidden /> {title}
            </h3>
            <ul className="mt-4 divide-y divide-line-strong border-t border-line-strong">
              {items.map((t) => (
                <li key={t} className="py-3.5 text-pretty text-ink-2">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhenCustom() {
  const col = (title: string, items: string[], dark: boolean) => (
    <div className={`rounded-3xl p-6 sm:p-9 ${dark ? 'bg-night text-white' : 'bg-card text-ink-2'}`}>
      <h3 className={`text-2xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h3>
      <ul className="mt-5 grid gap-3.5">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-pretty">
            <Check
              size={20}
              strokeWidth={2.5}
              className={`mt-0.5 shrink-0 ${dark ? 'text-[#a79fff]' : 'text-accent'}`}
              aria-hidden
            />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title="Potřebujete taky vlastní systém?">
        <p>
          Na obyčejné faktury ne. Sami jsme dřív používali Fakturoid a na běžné faktury stačil. Vlastní systém dává
          smysl až ve chvíli, kdy má dělat něco, co krabicové řešení neumí.
        </p>
      </Head>
      <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
        {col(
          'Hotová služba stačí, když',
          [
            'vystavujete běžné faktury a nic víc nepotřebujete',
            'vám vyhovuje její postup i vzhled',
            'nepotřebujete ji napojit na vlastní systémy',
          ],
          false,
        )}
        {col(
          'Vlastní systém se vyplatí, když',
          [
            'přepisujete data mezi několika programy',
            'platíte za funkce, uživatele a limity, které nesedí',
            'máte postup, kterému se žádný program nepřizpůsobí',
          ],
          true,
        )}
      </div>
    </section>
  );
}
