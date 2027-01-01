import { Button } from '../ui/Button';
import { LitBulb } from './LitBulb';

// One band, not a section of its own weight: it speaks to founders, while the
// rest of the page speaks to companies. The details are on /startup-support.
export function StartupTeaser() {
  return (
    <section className="pt-14 sm:pt-20">
      <div className="container-page">
        <div className="relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-6 overflow-hidden rounded-3xl bg-night p-6 text-white sm:gap-x-10 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:px-14">
          <LitBulb className="col-start-2 row-start-1 h-[110px] sm:h-[150px] lg:col-start-1" />
          <div className="col-start-1 row-start-1 lg:col-start-2">
            <h2 className="text-[clamp(24px,3vw,34px)] text-white">Máte nápad, ale ne technický tým?</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-white/75 max-sm:hidden">
              Vybraným startupům děláme dlouhodobého technického partnera, od první verze produktu po provoz.
            </p>
          </div>
          <p className="col-span-2 leading-relaxed text-white/75 sm:hidden">
            Vybraným startupům děláme dlouhodobého technického partnera, od první verze produktu po provoz.
          </p>
          <Button
            href="/startup-support"
            variant="onDark"
            size="lg"
            arrow
            track="cta_startup_teaser"
            className="w-full max-lg:col-span-2 sm:w-auto sm:justify-self-start"
          >
            Jak to funguje
          </Button>
        </div>
      </div>
    </section>
  );
}
