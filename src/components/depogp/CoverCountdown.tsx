'use client';

import { useEffect, useState } from 'react';

// What the screen behind shows: 2 days, 21 hours, 39 minutes and 56 seconds to the start.
const START = ((2 * 24 + 21) * 60 + 39) * 60 + 56;

const pad = (n: number) => String(n).padStart(2, '0');

/** The app's countdown, enlarged over the opening picture and running on from the time in it. */
export function CoverCountdown() {
  const [left, setLeft] = useState(START);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const began = Date.now();
    const id = setInterval(() => setLeft(START - Math.floor((Date.now() - began) / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const parts = [
    { value: pad(Math.floor(left / 86400)), label: 'dny' },
    { value: pad(Math.floor(left / 3600) % 24), label: 'hod' },
    { value: pad(Math.floor(left / 60) % 60), label: 'min' },
    { value: pad(left % 60), label: 'sek' },
  ];

  return (
    <div
      aria-hidden
      className="absolute -bottom-[5%] left-[3%] flex gap-[1.1cqw] rounded-[2.4cqw] bg-night p-[1.4cqw] text-white shadow-[0_24px_60px_-8px_rgb(17_19_30/0.65)]"
    >
      {parts.map((p) => (
        <span key={p.label} className="grid w-[11.5cqw] justify-items-center rounded-[1.4cqw] bg-night-2 py-[1.5cqw] md:w-[8.6cqw]">
          <span className="flex font-display text-[7.4cqw] font-semibold leading-none tabular-nums md:text-[5.6cqw]">
            {[...p.value].map((digit, i) => (
              // A new key for a new digit, so only the digit that changed drops in.
              <span key={`${i}${digit}`} className="count-digit">
                {digit}
              </span>
            ))}
          </span>
          <span className="mt-[0.8cqw] text-[max(11px,1.3cqw)] leading-none text-white/75">{p.label}</span>
        </span>
      ))}
    </div>
  );
}
