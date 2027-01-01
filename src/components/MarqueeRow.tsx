'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

// The label above the partner logos and, on phones where the logos drift, a
// control that stops them: anything that moves on its own needs an off switch.
export function MarqueeRow({ label, children }: { label: string; children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  return (
    <div data-paused={paused || undefined} className="flex flex-col gap-4 sm:gap-5">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-ink-2">{label}</div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? 'Spustit posun log' : 'Zastavit posun log'}
          className="-my-3 -mr-3 inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink motion-reduce:hidden sm:hidden"
        >
          <Icon size={16} aria-hidden />
        </button>
      </div>
      {children}
    </div>
  );
}
