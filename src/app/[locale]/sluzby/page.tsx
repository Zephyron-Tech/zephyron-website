import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/navigation';
import { PageHero } from '@/components/PageHero';
import { ServiceCards } from '@/components/ServiceCards';
import { CaseStudies } from '@/components/home/CaseStudies';
import { Solutions } from '@/components/home/Solutions';
import { Process } from '@/components/Process';
import { FinalCta } from '@/components/FinalCta';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Software na míru, weby a IT podpora Plzeň',
  description:
    'Interní systémy na míru, tvorba webů, automatizace procesů a IT podpora pro firmy z Plzně i celé ČR. Cenu každé etapy znáte předem, konzultace je zdarma.',
  path: '/sluzby',
});

const localServices = [
  { slug: 'software-na-zakazku-plzen', label: 'software na zakázku v Plzni' },
  { slug: 'automatizace-procesu-plzen', label: 'automatizaci procesů v Plzni' },
];

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Služby', path: '/sluzby' }])} />
      <PageHero
        art="abacus"
        crumbs={[{ name: 'Služby' }]}
        title="Software, weby a IT pro firmy z Plzně i celé ČR"
        lead="Stavíme interní systémy a weby, propojujeme programy, které spolu nemluví, a staráme se o firemní IT. Vyberte, co řešíte, nebo nám rovnou napište."
      >
        <Button href="/kontakt" size="lg" arrow track="cta_services_hero" className="w-full sm:w-auto">
          Domluvit konzultaci
        </Button>
      </PageHero>
      <section className="section-y">
        <div className="container-page">
          <h2 className="sr-only">Přehled služeb</h2>
          <ServiceCards />
          {/* The pages people in Plzeň search for; otherwise only linked from inside a text. */}
          <p className="mt-6 text-ink-2">
            Jste z Plzně nebo okolí? Podívejte se na{' '}
            {localServices.map((x, i) => (
              <span key={x.slug}>
                {i > 0 && ' a '}
                <Link
                  href={`/sluzby/${x.slug}`}
                  className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {x.label}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>
      <CaseStudies />
      <Solutions />
      <Process />
      <FinalCta />
    </>
  );
}
