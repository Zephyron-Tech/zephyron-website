import { Link } from '@/navigation';
import { solutions } from '@/content/solutions';
import { SectionHeader } from '../ui/SectionHeader';
import { ServiceCards } from '../ServiceCards';

// The lead offer first, then websites: the easiest first job to start with.
const order = ['interni-systemy', 'weby-a-aplikace', 'automatizace-procesu', 'it-podpora'];

export function Services() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeader
          title="Čtyři způsoby, jak vám vrátit čas"
          lead="Začínáme tam, kde vás to stojí nejvíc hodin. Často to není nový systém, ale propojení těch, které už máte."
        />
        <div className="mt-10 sm:mt-14">
          <ServiceCards order={order} />
        </div>
        {/* The concrete problems, each with its own page; described in full on /sluzby. */}
        <h3 className="mt-10 text-xl text-ink">S čím konkrétně pomůžeme</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/reseni/${s.slug}`}
                className="inline-flex min-h-10 items-center rounded-full bg-card px-4 text-[15px] text-ink transition-colors duration-200 hover:bg-accent hover:text-white pointer-coarse:min-h-11"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
