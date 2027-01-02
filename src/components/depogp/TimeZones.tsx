'use client';

import { useState } from 'react';

// The Las Vegas weekend of 2026 as the app stores it, in UTC.
const SESSIONS = [
  { name: '1. trénink', utc: '2026-11-20T00:30:00Z' },
  { name: '2. trénink', utc: '2026-11-20T04:00:00Z' },
  { name: '3. trénink', utc: '2026-11-21T00:30:00Z' },
  { name: 'Kvalifikace', utc: '2026-11-21T04:00:00Z' },
  { name: 'Závod', utc: '2026-11-22T04:00:00Z' },
];
const PLACES = [
  { name: 'Las Vegas', zone: 'America/Los_Angeles' },
  { name: 'Plzeň', zone: 'Europe/Prague' },
  { name: 'New York', zone: 'America/New_York' },
  { name: 'Tokio', zone: 'Asia/Tokyo' },
];
const DAYS = [
  { date: 19, name: 'Čtvrtek' },
  { date: 20, name: 'Pátek' },
  { date: 21, name: 'Sobota' },
  { date: 22, name: 'Neděle' },
];
const ROW = 76;

function at(utc: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(utc));
  const n = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  const [hour, minute] = [n('hour'), n('minute')];
  return {
    day: DAYS.findIndex((d) => d.date === n('day')),
    share: (hour * 60 + minute) / 1440,
    time: `${hour}:${String(minute).padStart(2, '0')}`,
  };
}

/** One race weekend on a plan of four days; it moves to the hours of the chosen place. */
export function TimeZones() {
  const [place, setPlace] = useState(1);
  const rows = SESSIONS.map((s) => ({ ...s, ...at(s.utc, PLACES[place].zone) }));

  return (
    <div className="mt-10 rounded-3xl bg-card p-5 sm:p-8 md:mt-12 lg:p-12">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <h3 className="text-2xl text-ink">Grand Prix Las Vegas 2026</h3>
        <div role="group" aria-label="Čas v místě" className="flex flex-wrap gap-2">
          {PLACES.map((p, i) => (
            <button
              key={p.zone}
              type="button"
              aria-pressed={place === i}
              onClick={() => setPlace(i)}
              className={`min-h-11 cursor-pointer rounded-full px-5 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                place === i ? 'bg-accent text-white' : 'bg-paper text-ink hover:bg-accent-line'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div aria-hidden className="mt-8 grid grid-cols-[84px_1fr] max-lg:hidden">
        <div>
          {DAYS.map((d) => (
            <div key={d.date} className="flex items-center font-medium text-ink" style={{ height: ROW }}>
              {d.name}
            </div>
          ))}
        </div>
        <div className="relative">
          {DAYS.map((d, i) => (
            <div key={d.date} className="absolute inset-x-0 rounded-xl bg-paper" style={{ top: i * ROW + 4, height: ROW - 8 }} />
          ))}
          {[6, 12, 18].map((h) => (
            <span key={h} className="absolute inset-y-1 w-px bg-line-strong" style={{ left: `${(h / 24) * 100}%` }} />
          ))}
          {rows.map((r) => (
            <div
              key={r.name}
              className="absolute inset-x-0 transition-transform duration-700 ease-[var(--ease-in-out)] motion-reduce:transition-none"
              style={{ top: 10, height: ROW - 20, transform: `translate(${r.share * 100}%, ${r.day * ROW}px)` }}
            >
              <div
                className={`flex h-full w-max min-w-[104px] flex-col justify-center rounded-lg px-3 leading-tight text-white transition-transform duration-700 ease-[var(--ease-in-out)] motion-reduce:transition-none ${
                  r.name === 'Závod' ? 'bg-accent' : 'bg-night'
                } ${r.share > 0.8 ? '-translate-x-full' : ''}`}
              >
                <span className="font-display text-lg font-semibold tabular-nums">{r.time}</span>
                <span className="text-[13px]">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
        <span />
        <div className="relative mt-2 h-5 text-[13px] text-muted">
          {[0, 6, 12, 18].map((h) => (
            <span key={h} className={`absolute ${h ? '-translate-x-1/2' : ''}`} style={{ left: `${(h / 24) * 100}%` }}>
              {h}:00
            </span>
          ))}
        </div>
      </div>

      {/* Phones, tablets and everyone who listens instead of looking: the same as a list. */}
      <ul aria-live="polite" className="mt-6 divide-y divide-line border-y border-line lg:sr-only">
        {rows.map((r) => (
          <li key={r.name} className="flex items-baseline justify-between gap-4 py-3.5">
            <span className={r.name === 'Závod' ? 'font-semibold text-accent' : 'text-ink'}>{r.name}</span>
            <span className="text-ink-2">
              {DAYS[r.day].name}{' '}
              <span className="ml-2 inline-block w-14 text-right font-display text-lg font-semibold tabular-nums text-ink">
                {r.time}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
