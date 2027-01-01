'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { PrintArtKey } from '@/content/print-art';
import { PrintObject } from '../PrintObject';

const slides: { topic: string; title: string; accent: string; text: string; art: PrintArtKey }[] = [
  {
    topic: 'Software na míru',
    title: 'Software na míru,',
    accent: 'který převezme ruční práci',
    text: 'Propojíme systémy, které už máte, a co chybí, postavíme. Zvládnete víc zakázek se stejným týmem.',
    // Made to measure.
    art: 'draftingTools',
  },
  {
    topic: 'Automatizace',
    title: 'Automatizace,',
    accent: 'která přepisuje data za vás',
    text: 'Objednávky a faktury se z e-mailu dostanou do správného systému samy. Bez kopírování mezi tabulkami.',
    // The retyping the software takes over.
    art: 'typewriter',
  },
  {
    topic: 'Weby a e-shopy',
    title: 'Weby a e-shopy,',
    accent: 'které zvládnete spravovat sami',
    text: 'Rychlý web, který jde snadno najít na Googlu. Texty i fotky změníte bez programátora.',
    art: 'macintosh',
  },
];

const HOLD_MS = 6500;

// The old slide leaves quickly, the new one follows a beat later: two prints or
// two headlines never show through each other.
const slideClass = (on: boolean) =>
  `col-start-1 row-start-1 transition-[opacity,translate] ease-[var(--ease-out)] motion-reduce:translate-y-0 ${
    on ? 'opacity-100 duration-500 delay-200' : 'pointer-events-none translate-y-2 opacity-0 duration-200'
  }`;

// Three topics take turns in the hero: headline, sentence and printed object
// change together. All three are laid over each other, so the tallest sets the
// height and nothing below moves. Only the first is the page's h1 and is read
// aloud; the other two are covered by the services further down. Turning stops
// for good once a visitor picks a topic, and never starts under reduced motion.
export function HeroRotator({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % slides.length);
    }, HOLD_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const Icon = playing ? Pause : Play;
  const controls = (className: string) => (
    <div className={`items-center ${className}`}>
      {slides.map((s, i) => (
        <button
          key={s.topic}
          type="button"
          aria-label={`Ukázat: ${s.topic}`}
          aria-pressed={i === active}
          onClick={() => {
            setActive(i);
            setPlaying(false);
          }}
          className="group inline-flex h-11 items-center px-1.5"
        >
          <span
            className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-out)] ${
              i === active ? 'w-8 bg-accent' : 'w-4 bg-line-strong group-hover:bg-muted'
            }`}
          />
        </button>
      ))}
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        aria-label={playing ? 'Zastavit střídání témat' : 'Spustit střídání témat'}
        className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink motion-reduce:hidden"
      >
        <Icon size={16} aria-hidden />
      </button>
    </div>
  );

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_230px] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)] xl:gap-16">
      <div>
        <div className="grid">
          {slides.map((s, i) => {
            const Heading = i === 0 ? 'h1' : 'p';
            return (
              <div key={s.topic} aria-hidden={i === 0 ? undefined : true} className={slideClass(i === active)}>
                <Heading className="font-display text-[clamp(32px,min(8.4vw,11svh),60px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-[clamp(32px,min(5.4vw,11svh),52px)] lg:text-[clamp(40px,3.9vw,56px)]">
                  <span className="block text-balance">{s.title}</span>{' '}
                  <span className="block text-balance text-accent">{s.accent}</span>
                </Heading>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2 sm:mt-7 sm:text-lg">{s.text}</p>
              </div>
            );
          })}
        </div>
        {controls('-ml-1.5 mt-2 flex md:hidden')}
        {children}
      </div>

      <div className="hidden md:block">
        <div className="grid">
          {slides.map((s, i) => (
            <div key={s.topic} className={`flex aspect-square items-center justify-center ${slideClass(i === active)}`}>
              <PrintObject
                name={s.art}
                sizes="(min-width: 1280px) 420px, (min-width: 1024px) 340px, (min-width: 768px) 230px, 0px"
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
        {controls('mt-4 flex justify-center')}
      </div>
    </div>
  );
}
