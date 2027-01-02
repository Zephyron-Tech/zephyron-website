import Image from 'next/image';
import { ArrowDown, ArrowRight, CalendarDays, Check, Gauge, ShieldCheck } from 'lucide-react';
import { Phone } from '../CaseShowcase';
import { InView } from '../InView';
import { ScreenWay, type ScreenStep } from '../ScreenWay';
import { ZoomPicture } from '../ZoomPicture';
import { CoverCountdown } from './CoverCountdown';
import { TimeZones } from './TimeZones';

const DIR = '/screenshots/depogp';
const NBSP = '\u00a0';

/** The opening picture: the app standing on the page, with the countdown and a phone in front of it. */
export function DepoCover() {
  return (
    <>
      <div className="relative [container-type:inline-size]">
        <div className="mx-auto w-[92%] overflow-hidden rounded-2xl md:w-[86%] md:rounded-3xl">
          <Image
            src={`${DIR}/uvod.webp`}
            alt="Úvodní obrazovka: odpočet do Velké ceny Rakouska, program víkendu a další závody s vlajkami"
            width={2400}
            height={1500}
            preload
            quality={92}
            sizes="(min-width: 1200px) 980px, 90vw"
            className="aspect-[16/10] h-auto w-full object-cover object-top"
          />
        </div>
        <CoverCountdown />
        <Phone
          screen={{ src: `${DIR}/poradi-mobil.webp`, alt: 'Pořadí jezdců MotoGP na telefonu', width: 1170, height: 2400 }}
          className="absolute -bottom-8 right-0 w-[22%] md:-bottom-14 md:w-[18%]"
        />
      </div>
      <p className="mx-auto mt-12 max-w-[60ch] text-center text-[13px] text-muted md:mb-20 md:mt-16">
        Obrazovky s odpočtem ukazují stav z 25. června 2026.
      </p>
    </>
  );
}

export function DepoStory() {
  return (
    <>
      <div className="pt-10 md:pt-14">
        <ScreenWay
          title="Od odpočtu po celou sezonu"
          lead="Co uvidí fanoušek, když si otevře závodní víkend."
          dir={DIR}
          steps={STEPS}
        />
      </div>
      <Profiles />
      <Zones />
      <Sources />
      <Results />
      <Admin />
      <ForCompany />
    </>
  );
}

const STEPS: ScreenStep[] = [
  {
    title: 'Hned vidím, co se jede příště',
    text: 'Nahoře běží odpočet do nejbližšího závodu a vedle něj je program víkendu. Pod ním zbytek sezony.',
    img: 'kalendar',
    alt: 'Kalendář F1 s odpočtem do Velké ceny Rakouska a dlaždicemi dalších závodů',
  },
  {
    title: 'Otevřu si závodní víkend',
    text: 'Tréninky, kvalifikace i závod v mém čase. Jakmile se dojede, přibudou k nim výsledky.',
    img: 'zavod',
    alt: 'Detail Velké ceny Rakouska s programem víkendu a výsledky kvalifikace',
  },
  {
    title: 'Podívám se, kdo vede',
    text: 'Pořadí jezdců i týmů, u MotoGP také výrobců. Graf ukáže, kde se sezona zlomila.',
    img: 'vyrobci',
    alt: 'Pořadí výrobců v MotoGP a graf jejich bodů v průběhu sezony 2026',
  },
  {
    title: 'Přidám si závody do kalendáře',
    text: 'Vyberu série a třeba jen kvalifikace a závody. Telefon si je pak drží aktuální, i když se čas závodu změní.',
    img: 'export',
    alt: 'Okno Exportovat kalendář s výběrem sérií, roku a částí programu',
  },
];

function Head({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-10">
      <h2 className="text-3xl text-ink sm:text-4xl lg:text-5xl">{title}</h2>
      <div className="prose-z max-w-[62ch]">{children}</div>
    </div>
  );
}

// ── Drivers and teams ───────────────────────────────────────────────────

function Profiles() {
  const team = 'Profil týmu Scuderia Ferrari: vůz, pořadí, body, výhry a oba jezdci s fotkami';
  const duel = 'Souboj se spolujezdcem: Antonelli porazil Russella v 17 závodech z 23 a ve 13 kvalifikacích z 23';
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title={`Každý jezdec i${NBSP}tým má svůj profil`}>
        <p>
          Fotka, číslo, barvy týmu, body, výhry a výsledek každého závodu. U týmu navíc vůz a oba jezdci. Čísla se po
          každém závodě přepočítají sama.
        </p>
      </Head>
      <div className="mt-10 grid items-center gap-10 md:mt-12 md:grid-cols-[1fr_minmax(0,26%)] md:gap-8 lg:gap-12">
        <ZoomPicture src={`${DIR}/tym.webp`} alt={team} width={2640} height={1848} className="max-sm:hidden">
          <Image
            src={`${DIR}/tym.webp`}
            alt={team}
            width={2640}
            height={1848}
            quality={92}
            sizes="(min-width: 1200px) 800px, 100vw"
            className="h-auto w-full"
          />
        </ZoomPicture>
        <ZoomPicture
          src={`${DIR}/tym-mobil.webp`}
          alt={team}
          width={1170}
          height={2400}
          className="aspect-[4/5] sm:hidden"
        >
          <Image
            src={`${DIR}/tym-mobil.webp`}
            alt={team}
            width={1170}
            height={2400}
            quality={92}
            sizes="100vw"
            className="h-auto w-full"
          />
        </ZoomPicture>
        <Phone
          screen={{
            src: `${DIR}/jezdec-mobil.webp`,
            alt: 'Profil jezdce MotoGP Marca Marqueze na telefonu: fotka, číslo, body, výhry a výsledky',
            width: 1170,
            height: 2400,
          }}
          className="mx-auto w-[68%] max-w-[300px] md:w-full"
        />
      </div>
      <div className="mt-10 grid items-center gap-7 rounded-3xl bg-card p-5 sm:p-8 md:mt-14 lg:grid-cols-[1fr_1.35fr] lg:gap-12 lg:p-12">
        <div>
          <h3 className="text-2xl text-ink sm:text-3xl">Kdo je v týmu rychlejší?</h3>
          <p className="prose-z mt-3">
            Oba mají stejné auto, a tak je to nejférovější srovnání. Aplikace spočítá, kolikrát byl který z nich lepší v
            závodě a v kvalifikaci.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl bg-night">
          <Image
            src={`${DIR}/souboj.webp`}
            alt={duel}
            width={2112}
            height={1016}
            quality={92}
            sizes="(min-width: 1200px) 620px, 100vw"
            className="h-auto w-full max-sm:hidden"
          />
          <Image
            src={`${DIR}/souboj-mobil.webp`}
            alt={duel}
            width={1026}
            height={1122}
            quality={92}
            sizes="100vw"
            className="h-auto w-full sm:hidden"
          />
        </div>
      </div>
    </section>
  );
}

// ── Time zones ──────────────────────────────────────────────────────────

function Zones() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title={`V Las Vegas sobota večer, v${NBSP}Plzni neděle ráno`}>
        <p>
          Všechny časy držíme v jednom světovém čase a do místního je převádíme až u toho, kdo se dívá. Nikdo nic
          nenastavuje ani nepočítá.
        </p>
        <p>Zkuste si to. Přepněte město a víkend se přesune.</p>
      </Head>
      <TimeZones />
    </section>
  );
}

// ── Sources ─────────────────────────────────────────────────────────────

const SOURCES = [
  { title: 'Jolpica API', text: 'F1: program, výsledky, pořadí' },
  { title: 'Otevřená data na GitHubu', text: 'F2 a F3: program závodů' },
  { title: 'API MotoGP', text: 'program, výsledky, jezdci a týmy' },
];
const OUTPUTS = [
  { title: 'Web', text: 'česky a anglicky' },
  { title: 'Kalendář v telefonu', text: 'Apple, Google i Outlook' },
  { title: 'Správa', text: 'kontrola a ruční opravy' },
];
const FIX = [
  { time: '15:00', title: 'Co pošle zdroj', text: 'Start v Thajsku označený jako světový čas.' },
  { time: '16:00', title: 'Co by z toho vyšlo u nás', text: 'O sedm hodin vedle. Závod by byl dávno pryč.' },
  { time: '9:00', title: 'Co ukáže DepoGP', text: 'Patnáct hodin je místní čas na trati, v Česku je devět ráno.' },
];

function Lines({ flip = false }: { flip?: boolean }) {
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

function Sources() {
  const list = (items: typeof SOURCES) => (
    <ul className="grid gap-3 sm:max-lg:grid-cols-3 lg:auto-rows-fr">
      {items.map((x) => (
        <li key={x.title} className="flex flex-col justify-center rounded-2xl bg-night-2 px-5 py-4">
          <h3 className="text-lg text-white">{x.title}</h3>
          <p className="text-[15px] text-white/75">{x.text}</p>
        </li>
      ))}
    </ul>
  );
  const arrow = 'mx-auto text-[#a79fff]';
  return (
    <section className="container-page pt-20 md:pt-28">
      <div className="rounded-3xl bg-night p-5 text-white sm:p-8 lg:p-12">
        <div className="grid gap-4 md:grid-cols-2 md:gap-10">
          <h2 className="text-3xl text-white sm:text-4xl lg:text-5xl">Každý zdroj mluví jinak</h2>
          <p className="max-w-[62ch] text-[17px] leading-[1.7] text-white/80">
            Jiné názvy, jiné formáty, jiné chyby. Aplikace data převede na jednu podobu a stejný okruh pozná, i když na
            něm jezdí víc sérií. Když jeden zdroj vypadne, ostatní běží dál.
          </p>
        </div>
        <InView className="group/match mt-10 grid items-stretch gap-3 lg:mt-14 lg:grid-cols-[1fr_90px_auto_90px_1fr] lg:gap-0">
          {list(SOURCES)}
          <div className="relative max-lg:hidden">
            <Lines />
          </div>
          <ArrowDown size={24} className={`${arrow} lg:hidden`} aria-hidden />
          <div className="flex flex-col items-center justify-center rounded-2xl bg-accent px-8 py-6 text-center lg:my-auto lg:py-12">
            <span className="font-display text-2xl font-semibold">DepoGP</span>
            <span className="mt-1 text-[15px]">jedna databáze</span>
          </div>
          <ArrowDown size={24} className={`${arrow} lg:hidden`} aria-hidden />
          <div className="relative max-lg:hidden">
            <Lines flip />
          </div>
          {list(OUTPUTS)}
        </InView>

        <div className="mt-10 border-t border-night-line pt-8 lg:mt-14 lg:pt-10">
          <h3 className="text-2xl text-white">Chyba, kterou by nikdo nečekal</h3>
          <p className="mt-2 max-w-[62ch] text-pretty text-white/80">
            MotoGP posílá místní čas závodu, ale označí ho jako světový. Tohle by se stalo s Velkou cenou Thajska 2026:
          </p>
          <ol className="mt-7 grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
            {FIX.map((f, i) => [
              i > 0 && (
                <li key={`${f.time}-arrow`} aria-hidden className="grid place-items-center">
                  <ArrowRight size={24} className={`${arrow} max-lg:rotate-90`} />
                </li>
              ),
              <li key={f.time} className={`rounded-2xl p-5 sm:p-6 ${i === 2 ? 'bg-accent' : 'bg-night-2'}`}>
                <span className={`block font-display text-5xl font-semibold tabular-nums ${i === 1 ? 'line-through decoration-[#ff8a8e] decoration-4' : ''}`}>
                  {f.time}
                </span>
                <h4 className="mt-3 text-lg text-white">{f.title}</h4>
                <p className={`mt-1 text-[15px] text-pretty ${i === 2 ? 'text-white' : 'text-white/75'}`}>{f.text}</p>
              </li>,
            ])}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ── Results after the flag ──────────────────────────────────────────────

const AFTER = [
  { time: '15:00', title: 'Start závodu', text: 'Čas konce si aplikace odhadne podle typu závodu.' },
  { time: '17:20', title: 'První stažení', text: 'Výsledky, body a pořadí. Když ještě nejsou venku, zkusí to znovu za 15 minut.' },
  { time: '17:50', title: 'Druhá kontrola', text: 'Zachytí opravy, které přišly chvíli po závodě.' },
];

function Results() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title="Výsledky dorazí samy">
        <p>
          Aplikace ví, kdy se jede, a podle toho si pro výsledky sama přijde. Stejně to dělá po kvalifikaci a sprintu.
          Dvakrát denně navíc projde všechna data znovu.
        </p>
      </Head>
      <ol className="relative mt-10 grid gap-9 md:mt-14 md:grid-cols-3 md:gap-8">
        <span
          aria-hidden
          className="reveal absolute bottom-10 left-[11px] top-3 w-0.5 bg-accent md:bottom-auto md:left-0 md:right-0 md:top-[11px] md:h-0.5 md:w-auto"
        />
        {AFTER.map((a) => (
          <li key={a.time} className="relative pl-12 md:pl-0 md:pt-12">
            <span aria-hidden className="absolute left-0 top-1 size-6 rounded-full border-[6px] border-accent bg-card md:top-0" />
            <span className="block font-display text-4xl font-semibold tabular-nums text-ink lg:text-5xl">{a.time}</span>
            <h3 className="mt-2 text-xl text-ink">{a.title}</h3>
            <p className="mt-1.5 max-w-[40ch] text-pretty text-ink-2">{a.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ── Admin ───────────────────────────────────────────────────────────────

const CONTROL = [
  {
    icon: ShieldCheck,
    title: 'Druhý zdroj na kontrolu',
    text: 'Časy F1 porovná s nezávislým kalendářem a vypíše každý rozdíl nad jednu minutu.',
  },
  {
    icon: CalendarDays,
    title: 'Ruční oprava, která vydrží',
    text: 'Opravený čas se zamkne a další stažení ho nepřepíše.',
  },
  {
    icon: Gauge,
    title: 'Přehled, co se stalo',
    text: 'Kdy se naposledy stahovalo, kolik toho je a co skončilo chybou.',
  },
];

function Admin() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <div className="grid gap-10 rounded-3xl bg-card p-5 sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-12 lg:p-12">
        <div>
          <h2 className="text-3xl text-ink sm:text-4xl">Automat, na který je vidět</h2>
          <p className="prose-z mt-4">Zdroj se může splést. Proto má aplikace správu, kde je vidět stav dat a jde zasáhnout.</p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {CONTROL.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 py-4">
                <Icon size={24} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                <div>
                  <h3 className="text-lg text-ink">{title}</h3>
                  <p className="mt-0.5 text-pretty text-ink-2">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <ZoomPicture
          src={`${DIR}/sprava.webp`}
          alt="Správa: poslední a příští stažení, počty závodů a výsledků, náhled kalendáře a přehled dat podle sérií"
          width={2640}
          height={1848}
        >
          <Image
            src={`${DIR}/sprava.webp`}
            alt="Správa: poslední a příští stažení, počty závodů a výsledků, náhled kalendáře a přehled dat podle sérií"
            width={2640}
            height={1848}
            quality={92}
            sizes="(min-width: 1200px) 620px, 100vw"
            className="h-auto w-full"
          />
        </ZoomPicture>
      </div>
    </section>
  );
}

// ── What it means for a company ─────────────────────────────────────────

const USES = [
  'ceny a dostupnost od několika dodavatelů v jednom přehledu',
  'termíny nebo zakázky z různých portálů na jednom místě',
  'data z měření, strojů nebo dopravy, která někdo přepisuje do tabulky',
];

function ForCompany() {
  return (
    <section className="container-page pt-20 md:pt-28">
      <Head title="Místo závodů si dosaďte svoje data">
        <p>
          Stahovat z více míst, sjednotit, zkontrolovat a ukázat na jednom místě. Ve firmě to funguje stejně, jen místo
          závodů jde třeba o:
        </p>
        <ul className="not-prose mt-5 grid gap-3.5">
          {USES.map((t) => (
            <li key={t} className="flex gap-3 text-pretty text-ink-2">
              <Check size={20} strokeWidth={2.5} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </Head>
    </section>
  );
}
