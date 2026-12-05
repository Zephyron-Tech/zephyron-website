'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CONTACT_FROM_KEY } from '@/lib/contact-options';
import { Button } from './ui/Button';
import { TERM_CTA_HREF } from './TermCta';

const DISMISS_KEY = 'glossaryCtaDismissed';
const DISMISS_DAYS = 14;
const DELAY_MS = 25_000;
/** Share of the article read before the card offers itself. */
const READ_SHARE = 0.4;

// Desktop only: a small card in the corner once the reader is into the text
// (or has stayed a while). No overlay, no focus theft. It steps aside whenever
// another way to act is on screen, and a dismissal holds on every term for two weeks.
export function TermCtaFloat({
  slug,
  topic,
  title,
  text,
}: {
  slug: string;
  topic: string;
  title: string;
  text: string;
}) {
  const [dismissed, setDismissed] = useState(true);
  const [ready, setReady] = useState(false);
  const [zoneInView, setZoneInView] = useState(false);

  useEffect(() => {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is read after hydration; the page stays static
    setDismissed(Number.isFinite(at) && at > 0 && Date.now() - at < DISMISS_DAYS * 864e5);

    const article = document.querySelector('[data-term-article]');
    const timer = window.setTimeout(() => setReady(true), DELAY_MS);
    function onScroll() {
      if (!article) return;
      const r = article.getBoundingClientRect();
      if ((window.innerHeight - r.top) / r.height >= READ_SHARE) setReady(true);
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setZoneInView(visible.size > 0);
      },
      { threshold: 0 },
    );
    document.querySelectorAll('[data-cta-zone]').forEach((z) => io.observe(z));

    // Either prompt on the page: remember the term for the contact form.
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta-term]');
      if (!el) return;
      sessionStorage.setItem(
        CONTACT_FROM_KEY,
        JSON.stringify({ tema: el.dataset.ctaTopic, pojem: el.dataset.ctaTerm }),
      );
    }
    document.addEventListener('click', onClick, true);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setDismissed(true);
  }

  const shown = ready && !dismissed && !zoneInView;

  return (
    <aside
      aria-label={title}
      aria-hidden={!shown}
      inert={!shown}
      className={`fixed bottom-6 right-6 z-30 hidden w-[340px] rounded-2xl bg-card p-5 shadow-[0_18px_40px_-20px_rgb(17_19_30/0.35)] transition-[opacity,transform] duration-[250ms] ease-[var(--ease-out)] motion-reduce:transition-none pointer-fine:md:block ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={dismiss}
        data-track="cta_glossary_dismiss"
        aria-label="Zavřít"
        className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper hover:text-ink"
      >
        <X size={16} aria-hidden />
      </button>
      <p className="pr-8 font-medium text-ink">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{text}</p>
      <span data-cta-term={slug} data-cta-topic={topic} className="mt-4 inline-block">
        <Button href={TERM_CTA_HREF} arrow track="cta_glossary_float">
          Napsat nám
        </Button>
      </span>
    </aside>
  );
}
