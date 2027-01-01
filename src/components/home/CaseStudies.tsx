import { caseStudies } from '@/content/case-studies';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { CaseCards } from '../CaseCards';

const homeSlugs = ['salty-road-meet', 'belehrad-76', 'autoskola-falar'];

export function CaseStudies() {
  const items = homeSlugs.map((s) => caseStudies.find((c) => c.slug === s)!);
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            title="Co už běží"
            lead="Od systému pro pořadatele akce přes e-shop po web autoškoly. Celé od návrhu po provoz."
          />
          {/* Hidden through a wrapper: the button's own display class would win over `hidden`. */}
          <div className="hidden shrink-0 md:block">
            <Button href="/reference" variant="secondary" arrow>
              Všechny reference
            </Button>
          </div>
        </div>
        {/* Two cases are enough on a phone; the button below leads to the rest. */}
        <div className="mt-10 md:mt-14 max-md:[&>div>*:nth-child(n+3)]:hidden">
          <CaseCards items={items} featuredFirst />
        </div>
        {/* On a phone the way on comes after the cards, not before them. */}
        <div className="mt-6 md:hidden">
          <Button href="/reference" variant="secondary" arrow className="w-full">
            Všechny reference
          </Button>
        </div>
      </div>
    </section>
  );
}
