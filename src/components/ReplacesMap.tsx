'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, Check, ClipboardList } from 'lucide-react';
import type { CaseStudy } from '@/content/case-studies';

type Replaces = NonNullable<NonNullable<CaseStudy['detail']>['replaces']>;

// The loose tools sit slightly askew, each its own way; the system is one straight block.
const ASKEW = [
  'md:-rotate-2 md:-translate-x-1',
  'md:rotate-1 md:translate-x-3',
  'md:-rotate-1 md:-translate-x-2',
  'md:rotate-2 md:translate-x-2',
  'md:-rotate-1',
];

/**
 * The tools on the left, the system on the right. Pointing at either side of a
 * pair runs a line from the tool into the system and on to the point that
 * replaces it. Everything is readable without it.
 */
export function ReplacesMap({ rows, logo }: Pick<Replaces, 'rows' | 'logo'>) {
  const n = rows.length;
  const root = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const tools = useRef<(HTMLLIElement | null)[]>([]);
  const checks = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState<{ i: number; d: string; from: number; edge: number; to: number } | null>(null);

  // Measured when it is needed: the points wrap differently at every width.
  function point(i: number) {
    if (!root.current || !block.current || !tools.current[i] || !checks.current[i]) return;
    const o = root.current.getBoundingClientRect();
    const b = block.current.getBoundingClientRect();
    const t = tools.current[i].getBoundingClientRect();
    const c = checks.current[i].getBoundingClientRect();
    const from = t.right - o.left + 4;
    const y = t.top + t.height / 2 - o.top;
    const edge = b.left - o.left;
    const mid = b.top + b.height / 2 - o.top;
    const to = c.left - o.left;
    const cy = c.top + c.height / 2 - o.top;
    const w = edge - from;
    setActive({
      i,
      from,
      edge,
      to,
      d: `M${from} ${y} C ${from + w * 0.55} ${y}, ${from + w * 0.45} ${mid}, ${edge} ${mid} C ${edge + (to - edge) * 0.8} ${mid}, ${edge + (to - edge) * 0.1} ${cy}, ${to} ${cy}`,
    });
  }

  const on = (i: number) => ({ onPointerEnter: () => point(i), onPointerLeave: () => setActive(null) });

  return (
    <div
      ref={root}
      className="relative mt-10 grid md:mt-12 md:grid-cols-[1fr_clamp(48px,9vw,120px)_1.1fr]"
    >
      <div className="flex flex-col">
        <h3 className="h-6 text-base text-ink-2">Bez systému</h3>
        <ul className="mt-4 grid flex-1 auto-rows-fr">
          {rows.map((row, i) => (
            <li
              key={row.what}
              ref={(el) => {
                tools.current[i] = el;
              }}
              className="flex items-center py-1.5"
              {...on(i)}
            >
              <div
                className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 transition-[rotate,translate,background-color] duration-300 ease-[var(--ease-out)] ${
                  active?.i === i ? 'bg-paper md:bg-accent-soft' : `bg-paper ${ASKEW[i % ASKEW.length]}`
                }`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-card">
                  {row.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small SVG, nothing to optimise
                    <img src={`/logos/tools/${row.icon}.svg`} alt="" className="size-6 object-contain" />
                  ) : (
                    <ClipboardList size={24} strokeWidth={1.75} className="text-ink-2" aria-hidden />
                  )}
                </span>
                <span>
                  <span className="block font-medium leading-snug text-ink">{row.before}</span>
                  <span className="block text-sm text-muted">{row.what}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Phones stack the two sides, so a single arrow is enough there. */}
      <ArrowDown size={28} className="mx-auto my-5 text-accent md:hidden" aria-hidden />
      <svg
        viewBox={`0 0 100 ${n * 20}`}
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
        className={`mt-10 hidden h-[calc(100%-2.5rem)] w-full transition-colors duration-300 md:block ${active ? 'text-line-strong' : 'text-accent'}`}
      >
        {rows.map((row, i) => (
          <path
            key={row.what}
            d={`M6 ${i * 20 + 10} C 55 ${i * 20 + 10}, 45 ${n * 10}, 100 ${n * 10}`}
            stroke="currentColor"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="flex flex-col">
        <h3 className="h-6 text-base text-ink-2">Se systémem na míru</h3>
        <div ref={block} className="mt-4 flex flex-1 flex-col rounded-2xl bg-night p-6 sm:p-8">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="h-10 w-auto self-start invert sm:h-12"
          />
          <ul className="mt-4 flex flex-1 flex-col justify-evenly">
            {rows.map((row, i) => (
              <li
                key={row.what}
                className={`flex items-start gap-3.5 py-2 text-lg font-medium leading-snug transition-colors duration-300 ${
                  active && active.i !== i ? 'text-white md:text-white/55' : 'text-white'
                }`}
                {...on(i)}
              >
                <span
                  ref={(el) => {
                    checks.current[i] = el;
                  }}
                  className={`grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white ${active?.i === i ? 'check-hit' : ''}`}
                >
                  <Check size={14} strokeWidth={3} aria-hidden />
                </span>
                {row.after}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {active && (
        <svg aria-hidden fill="none" className="pointer-events-none absolute inset-0 size-full max-md:hidden">
          <defs>
            {/* Accent on the white panel, a lighter tint of it once inside the dark block. */}
            <linearGradient id="replaces-run" gradientUnits="userSpaceOnUse" x1={active.from} x2={active.to} y1="0" y2="0">
              <stop offset={(active.edge - active.from) / (active.to - active.from)} stopColor="#4235E5" />
              <stop offset={(active.edge - active.from) / (active.to - active.from)} stopColor="#A79FFF" />
            </linearGradient>
          </defs>
          <path
            key={active.i}
            d={active.d}
            pathLength={1}
            stroke="url(#replaces-run)"
            strokeWidth={3}
            strokeLinecap="round"
            className="line-run"
          />
        </svg>
      )}
    </div>
  );
}
