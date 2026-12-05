import { SITE } from '@/content/site';
import type { Term } from '@/content/glossary';
import { Button } from './ui/Button';

/**
 * A glossary prompt links to plain /kontakt, which the header has already
 * prefetched, so the form opens at once. Which term it came from travels in
 * sessionStorage (see TermCtaFloat), not in the URL: a query string would make
 * the router fetch the page from the server first.
 */
export const TERM_CTA_HREF = '/kontakt';

// The quiet version of the glossary prompt: a card at the end of the text, on
// every device and without JavaScript. It is a CTA zone, so the phone bar and
// the floating card step aside while it is on screen.
export function TermCta({ term }: { term: Term }) {
  if (!term.cta) return null;
  return (
    <div data-cta-zone className="mt-10 max-w-[68ch] rounded-2xl bg-accent-soft p-6 sm:p-7">
      <h2 className="text-xl font-medium text-ink">{term.cta.title}</h2>
      <p className="mt-2 text-pretty leading-relaxed text-ink-2">{term.cta.text}</p>
      <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
        <span data-cta-term={term.slug} data-cta-topic={term.cta.topic}>
          <Button href={TERM_CTA_HREF} arrow track="cta_glossary_inline">
            Napsat nám
          </Button>
        </span>
        <a
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Dotaz: ${term.term}`)}`}
          data-track="cta_glossary_email"
          className="tap text-[15px] text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
        >
          nebo se jen zeptejte e-mailem
        </a>
      </div>
    </div>
  );
}
