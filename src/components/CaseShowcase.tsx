import Image from 'next/image';
import type { CaseChapter, CaseScreen, CaseStudy } from '@/content/case-studies';
import { ReplacesMap } from './ReplacesMap';

const WIDE = '(min-width: 1200px) 1120px, 100vw';
const HALF = '(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw';
const PHONE = '(min-width: 768px) 260px, 60vw';

/** The opening picture: the site on a computer, with the same site on a phone laid over its corner. */
export function CaseCover({ study: c }: { study: CaseStudy }) {
  const src = c.cover?.src ?? c.image;
  if (!src) return null;
  return (
    <div className={`relative rounded-3xl bg-card p-2.5 sm:p-3 ${c.cover?.phone ? 'mb-10 md:mb-14' : ''}`}>
      <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-paper-2">
        <Image
          src={src}
          alt={c.cover?.alt ?? `${c.name}: ukázka`}
          fill
          preload
          sizes={WIDE}
          className="object-cover object-top"
        />
      </div>
      {c.cover?.phone && (
        <Phone
          screen={{ src: c.cover.phone, alt: `${c.name} na telefonu`, width: 780, height: 1688 }}
          className="absolute -bottom-10 right-[5%] w-[23%] md:-bottom-14 md:w-[20%]"
        />
      )}
    </div>
  );
}

/** The tools the client would otherwise stitch together, all leading into the one system. */
export function CaseReplaces({
  replaces: r,
  text,
}: {
  replaces: NonNullable<NonNullable<CaseStudy['detail']>['replaces']>;
  text: string[];
}) {
  return (
    <section className="container-page pb-20 pt-8 md:pb-28 md:pt-12">
      <div className="rounded-3xl bg-card p-5 sm:p-8 lg:p-12">
        <div className="grid gap-4 md:grid-cols-2 md:gap-10">
          <h2 className="text-3xl text-ink sm:text-4xl">{r.title}</h2>
          <Text paragraphs={text} />
        </div>
        <ReplacesMap rows={r.rows} logo={r.logo} />
      </div>
    </section>
  );
}

/** The system itself, screen by screen. */
export function CaseChapters({ chapters, note }: { chapters: CaseChapter[]; note?: string }) {
  return (
    <div className="container-page space-y-20 md:space-y-28">
      {chapters.map((c, i) => (
        // A chapter without its own panel needs room when it follows the text blocks.
        <section key={c.title} className={i === 0 && c.layout === 'side' ? 'pt-8 md:pt-12' : ''}>
          {c.layout === 'phones' ? (
            <PhonesChapter chapter={c} />
          ) : c.layout === 'side' ? (
            <SideChapter chapter={c} />
          ) : (
            <ScreensChapter chapter={c} />
          )}
          {note && i === chapters.length - 1 && <p className="mt-5 text-sm text-muted">{note}</p>}
        </section>
      ))}
    </div>
  );
}

/** What we did for the client after launch. */
export function CaseCare({ care: c }: { care: NonNullable<NonNullable<CaseStudy['detail']>['care']> }) {
  return (
    <section className="container-page grid gap-8 pt-20 md:grid-cols-2 md:gap-10 md:pt-28">
      <div>
        <h2 className="text-3xl text-ink sm:text-4xl">{c.title}</h2>
        <div className="mt-4">
          <Text paragraphs={c.text} />
        </div>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {c.log.map((l) => (
          <div key={l.when} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-medium text-ink">{l.when}</dt>
            <dd className="text-pretty text-ink-2">{l.what}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ScreensChapter({ chapter: c }: { chapter: CaseChapter }) {
  const pair = c.screens.length > 1;
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-10">
        <h2 className="text-3xl text-ink sm:text-4xl">{c.title}</h2>
        <Text paragraphs={c.text} />
      </div>
      <div className={`mt-8 grid gap-5 md:mt-10 ${pair ? 'md:grid-cols-2' : ''}`}>
        {c.screens.map((s) => (
          <div key={s.src} className="rounded-3xl bg-card p-2.5 sm:p-3">
            <Screen screen={s} sizes={pair ? HALF : WIDE} />
          </div>
        ))}
      </div>
    </>
  );
}

// Phones and tablets read the text first; on wide screens the picture stands on
// the left, so it alternates with the phone chapters.
function SideChapter({ chapter: c }: { chapter: CaseChapter }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-14">
      <div className="lg:order-2">
        <h2 className="text-3xl text-ink sm:text-4xl">{c.title}</h2>
        <div className="mt-4">
          <Text paragraphs={c.text} />
        </div>
      </div>
      <div className="rounded-3xl bg-card p-2.5 sm:p-3">
        <Screen screen={c.screens[0]} sizes="(min-width: 1200px) 640px, 100vw" />
      </div>
    </div>
  );
}

// The phones stand on the panel's lower edge and run off it, so the text beside
// them sets the height rather than a whole phone.
function PhonesChapter({ chapter: c }: { chapter: CaseChapter }) {
  return (
    <div className="grid overflow-hidden rounded-3xl bg-card md:grid-cols-[1fr_1.1fr]">
      <div className="p-6 pb-0 sm:p-10 md:self-center md:py-14 lg:pl-14">
        <h2 className="text-3xl text-ink sm:text-4xl">{c.title}</h2>
        <div className="mt-4">
          <Text paragraphs={c.text} />
        </div>
      </div>
      <div className="flex h-[400px] items-start justify-center gap-5 px-6 pt-10 md:h-[330px] md:self-end lg:h-[520px] lg:pt-14">
        {c.screens.map((s, i) => (
          <Phone
            key={s.src}
            screen={s}
            className={`w-[230px] shrink-0 md:w-[46%] md:max-w-[250px] ${i > 0 ? 'mt-14 max-sm:hidden' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

function Text({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="prose-z max-w-[62ch]">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

// A computer screen shrunk to a phone's width cannot be read, so phones get the
// same screen as it looks on a phone.
function Screen({ screen: s, sizes }: { screen: CaseScreen; sizes: string }) {
  const cls = 'h-auto w-full rounded-2xl';
  return (
    <>
      <Image
        src={s.src}
        alt={s.alt}
        width={s.width}
        height={s.height}
        sizes={sizes}
        className={`${cls} ${s.mobile ? 'max-sm:hidden' : ''}`}
      />
      {s.mobile && (
        <Image
          src={s.mobile.src}
          alt={s.alt}
          width={s.mobile.width}
          height={s.mobile.height}
          sizes="100vw"
          className={`${cls} sm:hidden`}
        />
      )}
    </>
  );
}

// An iPhone drawn in CSS. Everything inside is sized in cqw (1cqw = 1% of the
// phone's width), so it keeps its proportions at any size.
export function Phone({ screen: s, className = '' }: { screen: CaseScreen; className?: string }) {
  const key = 'absolute -z-10 w-[1.6cqw] bg-[#55565c]';
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="relative isolate aspect-[402/850] rounded-[17cqw] bg-[linear-gradient(135deg,#8d8e94,#3c3d42_22%,#55565c_50%,#2e2f33_78%,#85868c)] p-[1.1cqw]">
        {/* Side buttons: action and volume on the left, power on the right. */}
        <span className={`${key} -left-[0.9cqw] top-[21%] h-[4%] rounded-l-[0.8cqw]`} />
        <span className={`${key} -left-[0.9cqw] top-[28%] h-[7%] rounded-l-[0.8cqw]`} />
        <span className={`${key} -left-[0.9cqw] top-[37%] h-[7%] rounded-l-[0.8cqw]`} />
        <span className={`${key} -right-[0.9cqw] top-[31%] h-[11%] rounded-r-[0.8cqw]`} />
        <div className="h-full rounded-[15.9cqw] bg-black p-[2.6cqw]">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[13.3cqw] bg-black text-white">
            <div
              aria-hidden
              className="relative flex h-[13.5cqw] shrink-0 items-center justify-between px-[8cqw] text-[4.1cqw] font-semibold leading-none"
            >
              <span>9:41</span>
              <span className="absolute left-1/2 top-[2.9cqw] h-[8cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-[#0b0b0c] ring-[0.25cqw] ring-white/10">
                <span className="absolute right-[2.4cqw] top-1/2 size-[3cqw] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_40%_40%,#2f3d6b,#0d1020_60%)]" />
              </span>
              <StatusIcons />
            </div>
            <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes={PHONE} className="h-auto w-full" />
            <span className="absolute bottom-[1.8cqw] left-1/2 h-[1.2cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-white/90" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusIcons() {
  return (
    <svg viewBox="0 0 66 12" fill="currentColor" className="h-[3cqw] w-auto">
      <path d="M0 8h3v4H0zM5 5.5h3V12H5zM10 3h3v9h-3zM15 0h3v12h-3z" />
      <path d="M31 2.4c2.3 0 4.4.9 6 2.4l1.3-1.4A10.600 10.600 0 0 0 31 .5c-2.800 0-5.400 1.100-7.300 2.900L25 4.800a8.700 8.700 0 0 1 6-2.400zm0 3.700c1.300 0 2.500.5 3.400 1.300l1.400-1.400a7 7 0 0 0-9.600 0l1.400 1.400c.9-.8 2.100-1.300 3.400-1.300zm0 3.300-2.200 1L31 12l2.200-1.600z" />
      <rect x="42.500" y=".5" width="20" height="11" rx="3.200" fill="none" stroke="currentColor" opacity=".5" />
      <rect x="44" y="2" width="17" height="8" rx="2" />
      <path d="M64 4v4c.9-.3 1.500-1.100 1.500-2S64.900 4.300 64 4z" opacity=".5" />
    </svg>
  );
}
