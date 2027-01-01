import { Check } from 'lucide-react';
import { Link } from '@/navigation';
import { Button } from '../ui/Button';
import { PrintObject } from '../PrintObject';

const promises = ['Úvodní konzultace zdarma', 'Pevná cena za každou etapu', 'Podpora i po spuštění'];

export function Hero() {
  return (
    <section data-hero className="relative overflow-hidden">
      <div className="container-page relative grid items-center gap-10 pb-10 pt-8 sm:pt-12 md:pb-14 md:pt-16 [@media(max-height:500px)]:pt-6 md:grid-cols-[minmax(0,1fr)_230px] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12 lg:pb-16 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)] xl:gap-16">
        <div>
          <h1 className="text-[clamp(32px,min(8.4vw,11svh),60px)] leading-[1.04] text-ink md:text-[clamp(32px,min(5.4vw,11svh),52px)] lg:text-[clamp(40px,3.9vw,56px)]">
            <span className="block text-balance">Zvládnete víc zakázek se stejným týmem.</span>{' '}
            <span className="block text-balance text-accent">Ruční práci za vás převezme software na míru.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2 sm:mt-7 sm:text-lg">
            Automatizujeme rutinu, propojíme systémy, které už máte, a postavíme interní aplikaci na míru. Malé studio z Plzně: kdo
            s vámi probírá zadání, ten ho i staví.
          </p>
          <div className="rise rise-3 mt-7 flex flex-col items-stretch gap-4 sm:mt-9 sm:flex-row sm:items-center sm:gap-7">
            <Button href="/kontakt" size="lg" arrow track="cta_hero" className="w-full sm:w-auto">
              Domluvit konzultaci zdarma
            </Button>
            <Link
              href="/reference"
              className="tap self-center whitespace-nowrap text-[15px] sm:self-auto font-medium text-ink underline decoration-line-strong decoration-[1.5px] underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              Podívat se na reference
            </Link>
          </div>
          <ul className="rise rise-4 mt-7 flex flex-col gap-2.5 text-[13px] text-ink-2 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:text-sm">
            {promises.map((p) => (
              <li key={p} className="flex items-start gap-2 leading-snug">
                <Check size={16} strokeWidth={2} className="mt-px shrink-0 text-accent" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* The typewriter: the manual work the headline hands over to software, printed in the site's ink. */}
        <PrintObject name="typewriter" sizes="(min-width: 1280px) 420px, (min-width: 1024px) 340px, (min-width: 768px) 230px, 0px" className="rise rise-3 hidden h-auto w-full md:block" />
      </div>
    </section>
  );
}
