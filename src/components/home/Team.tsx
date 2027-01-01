import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { TeamCards } from '../TeamCards';

export function Team() {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            title="Žádní obchodníci. Mluvíte s námi."
            lead={
              <>
                Jsme malé softwarové studio z Plzně.
                <br className="hidden sm:block" /> Kdo s vámi probírá zadání, ten ho i staví.
              </>
            }
          />
          {/* Hidden through a wrapper: the button's own display class would win over `hidden`. */}
          <div className="hidden shrink-0 md:block">
            <Button href="/o-nas" variant="secondary" arrow>
              Více o nás
            </Button>
          </div>
        </div>
        <div className="mt-10 md:mt-14">
          <TeamCards />
        </div>
        {/* On a phone the way on comes after the cards, not before them. */}
        <div className="mt-6 md:hidden">
          <Button href="/o-nas" variant="secondary" arrow className="w-full">
            Více o nás
          </Button>
        </div>
      </div>
    </section>
  );
}
