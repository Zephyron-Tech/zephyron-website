import { caseStudies } from '@/content/case-studies';
import { MarqueeRow } from '../MarqueeRow';
import { PartnerLogos, PartnerMarquee, type Partner } from '../PartnerLogos';

// Partner organisations from case studies, then clients and startups we work with
// long term. One-off jobs (a single website or shop) belong in the references only.
// One logo per organisation, even when it partners on several projects. Too many
// to share a row with the label, so the label sits above and the logos wrap
// underneath.
const partners: Partner[] = [
  ...new Map(caseStudies.flatMap((c) => c.partners ?? []).map((p) => [p.name, p])).values(),
  { name: 'ESN UWB Pilsen', logo: '/logos/esn-uwb.png', height: 40 },
  { name: 'INKLUEM', logo: '/logos/inkluem.svg', height: 34 },
  { name: 'Testamentist', logo: '/logos/testamentist.svg', height: 30 },
  { name: 'Salty Road Meet', logo: '/logos/salty-road.png', height: 40 },
];

export function TrustStrip() {
  return (
    <section aria-label="Spolupracujeme" className="">
      <div className="container-page py-6 sm:py-10">
        <MarqueeRow label="Spolupracujeme s">
          <PartnerMarquee partners={partners} className="sm:hidden" />
          <PartnerLogos partners={partners} className="max-sm:hidden lg:gap-x-8" />
        </MarqueeRow>
      </div>
    </section>
  );
}
