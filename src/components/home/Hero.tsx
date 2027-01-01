import { Check } from 'lucide-react';
import { Link } from '@/navigation';
import { Button } from '../ui/Button';
import { HeroRotator } from './HeroRotator';

const promises = ['Pevná cena za každou etapu', 'Podpora i po spuštění', 'Studio z Plzně'];

export function Hero() {
  return (
    <section data-hero className="relative overflow-hidden">
      <div className="container-page pb-10 pt-8 sm:pt-12 md:pb-14 md:pt-16 lg:pb-16 [@media(max-height:500px)]:pt-6">
        <HeroRotator>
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
        </HeroRotator>
      </div>
    </section>
  );
}
