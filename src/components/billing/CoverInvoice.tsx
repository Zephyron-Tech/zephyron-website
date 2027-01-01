'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pointer, X } from 'lucide-react';

const SRC = '/screenshots/billing/faktura.webp';
const ALT = 'Faktura v barvách a písmu Zephyron Tech s položkami, částkou k úhradě a QR platbou';
const SIZE = { width: 1588, height: 2246 };

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The invoice lying over the opening picture. Once the whole picture is in view it
 * lifts off the table and a drawn cursor comes to point at it. A click picks the
 * sheet up: it flies from its place to the middle of the window, where all of it
 * fits, and back on closing or scrolling on.
 * Sits in a positioned parent with [container-type:inline-size]; the cursor moves in its units.
 */
export function CoverInvoice() {
  const place = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLButtonElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const large = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const openedAt = useRef(0);
  const wheel = useRef({ last: 0, armed: false });
  const touchY = useRef<number | null>(null);
  const [up, setUp] = useState(false);
  const [follow, setFollow] = useState(false);
  // Once somebody has opened the invoice, the cursor need not invite them again.
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    // Measures the place, which never moves, not the sheet that does. At the top of the
    // page the sheet always lies down, also on a screen tall enough to show all of it there.
    const look = () => {
      const r = place.current!.getBoundingClientRect();
      const seen = (Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / r.height;
      if (window.scrollY < 60 || seen < 0.5) setUp(false);
      else if (window.scrollY > 110 && seen > 0.97) setUp(true);
    };
    look();
    window.addEventListener('scroll', look, { passive: true });
    window.addEventListener('resize', look);
    return () => {
      window.removeEventListener('scroll', look);
      window.removeEventListener('resize', look);
    };
  }, []);

  /** Transform that lays the large sheet exactly over the small one. */
  const overSmall = () => {
    const small = sheet.current!;
    const a = small.getBoundingClientRect();
    const b = large.current!.getBoundingClientRect();
    const m = new DOMMatrix(getComputedStyle(small).transform);
    const scale = (small.offsetWidth * Math.hypot(m.a, m.b)) / b.width;
    const angle = (Math.atan2(m.b, m.a) * 180) / Math.PI;
    const dx = a.left + a.width / 2 - (b.left + b.width / 2);
    const dy = a.top + a.height / 2 - (b.top + b.height / 2);
    return `translate(${dx}px, ${dy}px) rotate(${angle}deg) scale(${scale})`;
  };

  const open = () => {
    closing.current = false;
    openedAt.current = performance.now();
    wheel.current = { last: 0, armed: false };
    touchY.current = null;
    // The small picture is already here: it stands in until the large one arrives.
    large.current!.style.backgroundImage = `url("${sheet.current!.querySelector('img')!.currentSrc}")`;
    dialog.current!.showModal();
    dialog.current!.scrollTop = 0;
    setOpened(true);
    if (still()) return;
    const from = overSmall();
    sheet.current!.style.opacity = '0';
    large.current!.animate([{ transform: from }, { transform: 'none' }], {
      duration: 650,
      easing: 'cubic-bezier(0.22, 1, 0.3, 1)',
    });
    shade.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
  };

  const close = () => {
    if (closing.current) return;
    if (still()) {
      dialog.current!.close();
      return;
    }
    closing.current = true;
    shade.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
    const back = large.current!.animate([{ transform: 'none' }, { transform: overSmall() }], {
      duration: 420,
      easing: 'cubic-bezier(0.5, 0, 0.2, 1)',
      fill: 'forwards',
    });
    back.onfinish = () => dialog.current!.close();
  };

  /** Scrolling on puts the sheet back. In a low window it first scrolls to its end. */
  const scrolledOn = () => {
    const d = dialog.current!;
    // Somebody who has zoomed in with two fingers is moving around the sheet.
    if ((window.visualViewport?.scale ?? 1) > 1.05) return;
    if (d.scrollTop + d.clientHeight >= d.scrollHeight - 2) close();
  };

  return (
    <>
      <div ref={place} className="absolute -bottom-8 left-[3%] aspect-[1588/2246] w-[30%] md:-bottom-14 md:w-[25%]">
        <button
          ref={sheet}
          type="button"
          aria-haspopup="dialog"
          aria-label="Prohlédnout fakturu zblízka"
          data-up={up || undefined}
          onClick={open}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse' || !cursor.current) return;
            const r = cursor.current.parentElement!.getBoundingClientRect();
            cursor.current.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`;
            setFollow(true);
          }}
          onPointerLeave={() => {
            if (cursor.current) cursor.current.style.translate = '';
            setFollow(false);
          }}
          className={`cover-sheet block w-full overflow-hidden rounded-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white ${follow && up ? 'cursor-none' : 'cursor-pointer'}`}
        >
          <Image
            src={SRC}
            alt=""
            {...SIZE}
            preload
            quality={92}
            sizes="(min-width: 1200px) 310px, 32vw"
            className="h-auto w-full"
          />
        </button>
      </div>

      <span
        ref={cursor}
        aria-hidden
        data-on={(up && (follow || !opened)) || undefined}
        data-follow={(up && follow) || undefined}
        className="cover-cursor pointer-events-none absolute left-0 top-0 z-10"
      >
        <span className="cover-cursor-ring absolute -left-5 -top-5 size-10 rounded-full border-2 border-accent" />
        <span className="cover-cursor-hand flex items-start">
          <svg viewBox="0 0 28 30" className="h-[30px] w-[28px] shrink-0 drop-shadow-md pointer-coarse:hidden">
            <path
              d="M2 2 L24.5 12.2 L14.6 15.4 L10.2 25.2 Z"
              className="fill-accent-hover stroke-white"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
          <Pointer size={26} className="hidden shrink-0 fill-white text-accent pointer-coarse:block" />
          <span className="-ml-1 mt-5 whitespace-nowrap rounded-full bg-accent-hover px-3 py-1.5 text-[12px] font-medium text-white shadow-[0_0_0_2px_white,0_8px_20px_rgb(17_19_30/0.45)] md:px-4 md:py-2 md:text-sm">
            Prohlédnout fakturu
          </span>
        </span>
      </span>

      <dialog
        ref={dialog}
        aria-label="Faktura zblízka"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => {
          // Also covers a browser that closes the dialog on its own.
          if (sheet.current) sheet.current.style.opacity = '';
          for (const el of [large.current, shade.current]) el?.getAnimations().forEach((a) => a.cancel());
          closing.current = false;
        }}
        onWheel={(e) => {
          // Only a scroll begun over the open sheet counts, not the run-out of the one before the click.
          const now = performance.now();
          if (now - wheel.current.last > 150) wheel.current.armed = now - openedAt.current > 400;
          wheel.current.last = now;
          if (wheel.current.armed && e.deltaY > 0 && !e.ctrlKey) scrolledOn();
        }}
        onTouchStart={(e) => {
          touchY.current = e.touches.length === 1 ? e.touches[0].clientY : null;
        }}
        onTouchMove={(e) => {
          if (e.touches.length > 1) touchY.current = null;
          else if (touchY.current !== null && touchY.current - e.touches[0].clientY > 40) scrolledOn();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'PageDown') scrolledOn();
        }}
        onClick={(e) => {
          if (!large.current?.contains(e.target as Node)) close();
        }}
        className="sheet-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overflow-x-hidden overscroll-contain bg-transparent p-0"
      >
        <div ref={shade} className="fixed inset-0 bg-night/92" />
        <div className="relative flex min-h-full cursor-zoom-out items-center justify-center px-3 py-6 sm:px-8">
          <div
            ref={large}
            className="aspect-[1588/2246] w-[clamp(min(100%,360px),calc((100dvh-48px)*0.707),min(100%,794px))] cursor-default overflow-hidden rounded-xl bg-white bg-cover shadow-[0_40px_120px_rgb(0_0_0/0.6)]"
          >
            {/* Fetched as soon as the sheet lifts, so it is sharp by the time it is picked up. */}
            {(up || opened) && (
              <Image
                src={SRC}
                alt={ALT}
                {...SIZE}
                loading="eager"
                quality={92}
                sizes="(min-width: 860px) 794px, 100vw"
                className="h-auto w-full"
              />
            )}
          </div>
        </div>
        <button
          type="button"
          className="fixed right-3 top-3 grid size-12 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-[0_4px_14px_rgb(17_19_30/0.35)] transition-colors hover:bg-accent-soft sm:right-5 sm:top-5"
        >
          <X size={22} aria-hidden />
          <span className="sr-only">Zavřít</span>
        </button>
      </dialog>
    </>
  );
}
