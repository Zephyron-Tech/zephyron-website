import { CreditCard, Package, PackageCheck, ShoppingCart, Truck, User, type LucideIcon } from 'lucide-react';
import type { CaseStudy, JourneyIcon } from '@/content/case-studies';

const ICONS: Record<JourneyIcon, LucideIcon> = {
  cart: ShoppingCart,
  card: CreditCard,
  pack: Package,
  pickup: PackageCheck,
  courier: Truck,
  person: User,
};

// Pointing at a destination lights the branch that leads to it.
const LIT = [
  'group-has-[[data-end="0"]:hover]:stroke-white group-has-[[data-end="0"]:hover]:stroke-[3]',
  'group-has-[[data-end="1"]:hover]:stroke-white group-has-[[data-end="1"]:hover]:stroke-[3]',
  'group-has-[[data-end="2"]:hover]:stroke-white group-has-[[data-end="2"]:hover]:stroke-[3]',
];

/** One order on its way: shared steps along a single line, which then splits to where the order can end. */
export function OrderJourney({
  journey: j,
  text,
}: {
  journey: NonNullable<NonNullable<CaseStudy['detail']>['journey']>;
  text: string[];
}) {
  const n = j.ends.length;
  return (
    <section className="container-page pb-20 pt-8 md:pb-28 md:pt-12">
      <div className="rounded-3xl bg-night p-6 text-white sm:p-8 lg:p-12">
        <div className="grid gap-4 md:grid-cols-2 md:gap-10">
          <h2 className="text-3xl text-white sm:text-4xl">{j.title}</h2>
          <div className="max-w-[62ch] space-y-3 text-white/75">
            {text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="group mt-10 lg:mt-14 lg:grid lg:grid-cols-[1.75fr_72px_1fr]">
          <ol className="lg:grid lg:grid-cols-3">
            {j.steps.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                // On wide screens equal rows above and below keep the line at half
                // height, which is where the branches start.
                <li key={s.title} className="relative pb-9 pl-16 lg:grid lg:grid-rows-[1fr_44px_1fr] lg:pb-0 lg:pl-0">
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-[21px] top-0 w-0.5 bg-accent lg:bottom-auto lg:left-0 lg:right-0 lg:top-[calc(50%-1px)] lg:h-0.5 lg:w-auto"
                  />
                  <h3 className="pt-2 text-xl text-white lg:self-end lg:pb-4 lg:pr-6 lg:pt-0">{s.title}</h3>
                  <span className="absolute left-0 top-0 grid size-11 place-items-center rounded-full bg-accent lg:relative">
                    <Icon size={20} aria-hidden />
                  </span>
                  <p className="mt-2 max-w-[48ch] text-pretty text-white/75 lg:mt-4 lg:pr-6 lg:text-[15px]">{s.text}</p>
                </li>
              );
            })}
          </ol>

          <svg
            viewBox={`0 0 100 ${n * 100}`}
            preserveAspectRatio="none"
            fill="none"
            aria-hidden
            className="hidden size-full lg:block"
          >
            {j.ends.map((e, i) => (
              <path
                key={e.title}
                d={`M0 ${n * 50} C 55 ${n * 50}, 45 ${i * 100 + 50}, 100 ${i * 100 + 50}`}
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                className={`stroke-accent transition-[stroke] duration-300 ${LIT[i]}`}
              />
            ))}
          </svg>

          <ul className="grid gap-3 lg:auto-rows-fr">
            {j.ends.map((e, i) => {
              const Icon = ICONS[e.icon];
              return (
                <li
                  key={e.title}
                  data-end={i}
                  className="flex items-center gap-4 rounded-2xl bg-night-2 p-5 transition-colors duration-300 hover:bg-night-line"
                >
                  <Icon size={24} strokeWidth={1.75} className="shrink-0" aria-hidden />
                  <div>
                    <h3 className="text-lg text-white">{e.title}</h3>
                    <p className="mt-1 text-sm text-pretty text-white/75">{e.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
