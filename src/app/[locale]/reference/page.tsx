import { setRequestLocale } from 'next-intl/server';
import { caseStudies } from '@/content/case-studies';
import { PageHero } from '@/components/PageHero';
import { CaseCards } from '@/components/CaseCards';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Link } from '@/navigation';
import { FinalCta } from '@/components/FinalCta';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Reference a případové studie',
  description:
    'Projekty Zephyron Tech: systém pro pořadatele akcí, e-shop, weby pro klienty, vlastní produkty a startupy, se kterými stavíme jako technický partner.',
  path: '/reference',
});

export default async function CasesPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const clientWork = caseStudies.filter((c) => c.category === 'Pro klienta');
  const ownWork = caseStudies.filter((c) => c.category === 'Vlastní produkt');
  const startups = caseStudies.filter((c) => c.category === 'Startup Support');

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Reference', path: '/reference' }])} />
      <PageHero
        art="key"
        crumbs={[{ name: 'Reference' }]}
        title="Projekty, které už běží"
        lead="Systémy pro klienty, vlastní produkty i startupy, kterým děláme technického partnera. U každého popisujeme, s čím zadavatel přišel a co jsme postavili."
      />
      <section className="section-y">
        <div className="container-page">
          <SectionHeader title="Pro klienty" lead="Systémy, e-shopy a weby, které jsme dodali a které běží." />
          <div className="mt-12">
            <CaseCards items={clientWork} showMeta={false} />
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="container-page">
          <SectionHeader
            title="Vlastní projekty"
            lead="Systémy, které vyvíjíme sami nebo ve spolupráci s partnery z veřejné správy a výzkumu."
          />
          <div className="mt-12">
            <CaseCards items={ownWork} featuredFirst showMeta={false} />
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              title="Startupy, se kterými pracujeme"
              lead="Projekty, do kterých vstupujeme jako technický partner. Spolupráce jsou zatím ve fázi přípravy."
            />
            <Link
              href="/startup-support"
              className="tap shrink-0 text-[15px] font-medium text-ink underline decoration-line-strong decoration-[1.5px] underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              Jak Startup Support funguje
            </Link>
          </div>
          <div className="mt-12">
            <CaseCards items={startups} showMeta={false} />
          </div>
        </div>
      </section>
      <FinalCta title="Chcete být další reference?" />
    </>
  );
}
