import { setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/PageHero';
import { ServiceCards } from '@/components/ServiceCards';
import { Solutions } from '@/components/home/Solutions';
import { Process } from '@/components/Process';
import { FinalCta } from '@/components/FinalCta';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Služby: automatizace, systémy a IT',
  description:
    'Automatizace procesů, interní systémy na zakázku, IT podpora a weby pro malé a střední firmy. Dodáváme po etapách a cenu každé etapy znáte předem.',
  path: '/sluzby',
});

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Služby', path: '/sluzby' }])} />
      <PageHero
        art="abacus"
        crumbs={[{ name: 'Služby' }]}
        title="Méně ruční práce, víc času na firmu"
        lead="Nezačínáme technologií, ale tím, kde vás to stojí nejvíc hodin. Někdy stačí propojit dva systémy, jindy je potřeba postavit nový."
      >
        <Button href="/kontakt" size="lg" arrow track="cta_services_hero" className="w-full sm:w-auto">
          Domluvit konzultaci
        </Button>
      </PageHero>
      <section className="section-y">
        <div className="container-page">
          <h2 className="sr-only">Přehled služeb</h2>
          <ServiceCards />
        </div>
      </section>
      <Solutions />
      <Process />
      <FinalCta />
    </>
  );
}
