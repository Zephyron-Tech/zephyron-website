import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Check } from 'lucide-react';
import { Link } from '@/navigation';
import { SITE } from '@/content/site';
import { getService, listedServices, services } from '@/content/services';
import { caseStudies } from '@/content/case-studies';
import { routing } from '@/i18n/routing';
import { PageHero } from '@/components/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceLinkTile } from '@/components/ServiceLinkTile';
import { termsForService } from '@/content/glossary';
import { solutionsForService } from '@/content/solutions';
import { SolutionLinkTile } from '@/components/SolutionLinkTile';
import { Button } from '@/components/ui/Button';
import { CaseCards } from '@/components/CaseCards';
import { Process } from '@/components/Process';
import { TeamCards } from '@/components/TeamCards';
import { PainCarousel } from '@/components/home/PainCarousel';
import { Faq } from '@/components/Faq';
import { FinalCta } from '@/components/FinalCta';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

type Params = { locale: string; slug: string };

// Links inside running text: coloured and underlined, so they do not read as plain words.
const TEXT_LINK =
  'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/sluzby/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const s = getService(slug);
  if (!s) notFound();

  const related = s.relatedCases
    .map((x) => caseStudies.find((c) => c.slug === x))
    .filter((c) => c !== undefined);
  const others = listedServices.filter((o) => o.slug !== s.slug);
  const local = s.localSlug ? getService(s.localSlug) : undefined;
  const topics = (s.topicSlugs ?? []).map((x) => getService(x)).filter((x) => x !== undefined);
  const terms = termsForService(s.slug);
  const solutionsHere = solutionsForService(s.slug);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          description: s.metaDescription,
          provider: { '@id': `${SITE.url}/#organization` },
          areaServed: 'CZ',
          url: `${SITE.url}/sluzby/${s.slug}`,
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Služby', path: '/sluzby' },
          { name: s.title, path: `/sluzby/${s.slug}` },
        ])}
      />
      <JsonLd data={faqSchema(s.faq)} />
      <JsonLd
        data={webPageSchema({
          path: `/sluzby/${s.slug}`,
          name: s.metaTitle,
          description: s.metaDescription,
          updated: s.updated,
          author: 'jan-vandlicek',
        })}
      />

      <PageHero
        art={s.art}
        crumbs={[{ name: 'Služby', href: '/sluzby' }, { name: s.title }]}
        title={keepTogether(s.heroTitle)}
        lead={s.heroLead}
        updated={s.updated}
      >
        {/* One action; the price is a text link. Work samples follow right below. */}
        <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-8">
          <Button href="/kontakt" size="lg" arrow track={`cta_service_${s.slug}`} className="w-full sm:w-auto">
            Domluvit konzultaci
          </Button>
          <a
            href="#cena"
            className="tap self-center text-[15px] font-medium text-ink underline sm:self-auto decoration-line-strong decoration-[1.5px] underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            {s.priceHint ?? 'Jak se počítá cena'}
          </a>
        </div>
      </PageHero>

      {related.length > 0 && (
        <section id="reference" className="section-y scroll-mt-20">
          <div className="container-page">
            <SectionHeader title="Na čem jsme to už dělali" />
            <div className="mt-10 sm:mt-14 max-md:[&>div>*:nth-child(n+4)]:hidden">
              <CaseCards items={related} />
            </div>
            {/* Four long cards in a row are too much on a phone: three, and a way to the rest. */}
            <div className="mt-6 md:hidden">
              <Button href="/reference" variant="secondary" arrow className="w-full">
                Všechny reference
              </Button>
            </div>
          </div>
        </section>
      )}

      {s.inHouse && (
        <section className="section-y">
          <div className="container-page grid gap-8 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeader title={s.inHouse.title} />
            <p className="rounded-2xl bg-card p-6 text-pretty leading-relaxed text-ink-2 sm:p-8">{s.inHouse.text}</p>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="container-page grid gap-8 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader title={s.intro.title} className="lg:sticky lg:top-28 lg:self-start" />
          <div className="prose-z max-w-[68ch]">
            {s.intro.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {local && (
              <p>
                Sídlíme v Plzni. <Link href={`/sluzby/${local.slug}`} className={TEXT_LINK}>{local.title}</Link>: jak to vypadá pro firmy z Plzně a okolí.
              </p>
            )}
            {topics.length > 0 && (
              <p>
                Konkrétní témata:{' '}
                {topics.map((tp, i) => (
                  <span key={tp.slug}>
                    {i > 0 && ', '}
                    <Link href={`/sluzby/${tp.slug}`} className={TEXT_LINK}>
                      {tp.title}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-8 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader title="Kdy dává smysl se ozvat" className="lg:sticky lg:top-28 lg:self-start" />
          <ul className="space-y-5 rounded-2xl bg-card p-6 sm:p-8">
            {s.pains.map((p) => (
              <li key={p} className="flex items-start gap-4 text-base text-ink sm:text-lg">
                <CheckBubble />
                <span className="text-pretty pt-0.5">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeader title="Co od nás dostanete" />
          <div className="mt-10 sm:mt-14">
            <PainCarousel pains={s.deliverables} label="Co od nás dostanete" />
          </div>

          {/* Where the solution tiles follow, they say the same in more detail. */}
          {solutionsHere.length === 0 && (
            <div className="mt-6 rounded-2xl bg-card p-6 sm:mt-3 sm:p-8">
              <h3 className="text-lg font-medium text-ink">Typické zakázky</h3>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {s.examples.map((e) => (
                  <li key={e} className="flex items-start gap-3 text-ink">
                    <CheckBubble />
                    <span className="text-pretty pt-1">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {solutionsHere.length > 0 && (
        <section className="section-y">
          <div className="container-page">
            <SectionHeader title="Konkrétní řešení" />
            <div className="mt-10 grid gap-3 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
              {solutionsHere.map((o) => (
                <SolutionLinkTile key={o.slug} solution={o} />
              ))}
            </div>
          </div>
        </section>
      )}

      {s.pricing && s.pricing.length > 0 && (
        <section id="cena" className="section-y scroll-mt-20">
          <div className="container-page">
            <SectionHeader
              title="Orientační ceny"
              lead="Přesnou cenu znáte vždy dřív, než začneme."
            />
            <div className="mt-10 sm:mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {s.pricing.map((p) => (
                <div key={p.title} className="rounded-2xl bg-card p-7">
                  <h3 className="text-lg text-ink">{p.title}</h3>
                  <div className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">{p.price}</div>
                  {p.note && <p className="mt-2 text-sm text-muted">{p.note}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(!s.pricing || s.pricing.length === 0) && (
        <section id="cena" className="section-y scroll-mt-20">
          <div className="container-page grid gap-8 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeader title="Jak se počítá cena" className="lg:sticky lg:top-28 lg:self-start" />
            <div className="prose-z max-w-[68ch]">
              {(s.priceModel ?? DEV_PRICE).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <Process {...(s.process ?? {})} />

      <section className="section-y">
        <div className="container-page">
          <SectionHeader
            title="S kým budete mluvit"
            lead="Žádní obchodníci. Kdo s vámi probírá zadání, ten ho i dělá. Klidně zavolejte rovnou."
          />
          <div className="mt-10 sm:mt-14">
            <TeamCards first={s.leadPerson} />
          </div>
        </div>
      </section>

      <Faq items={s.faq} />

      <section className="section-y">
        <div className="container-page">
          <h2 className="text-2xl text-ink">Další služby</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {others.map((o) => (
              <ServiceLinkTile key={o.slug} service={o} />
            ))}
          </div>
          {terms.length > 0 && (
            <>
              <h2 className="mt-12 text-2xl text-ink">Pojmy, které se k tomu hodí</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {terms.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/slovnik/${t.slug}`}
                      title={t.short}
                      className="inline-flex min-h-10 items-center rounded-full bg-card px-4 text-[15px] text-ink transition-colors duration-200 hover:bg-accent hover:text-white pointer-coarse:min-h-11"
                    >
                      {t.term}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <FinalCta {...(s.finalCta ?? {})} />
    </>
  );
}

// How a development price comes together, until there are real ranges to show.
const DEV_PRICE = [
  'Úvodní konzultace je zdarma. Po ní znáte orientační rozpočet: řádově, kolik by řešení stálo a jestli se vyplatí.',
  'Po analýze dostanete přesnou cenu a termín první etapy. Každou další etapu naceníme předem, takže nikdy nečekáte fakturu, o které nevíte.',
  'Cena záleží hlavně na tom, kolik systémů propojujeme, kolik výjimek proces má a kolik obrazovek je potřeba. Když se investice nevrátí v rozumném čase, řekneme vám to rovnou.',
]

// A browser may break a line at the hyphen of "e-shop"; the word stays whole.
function keepTogether(title: string) {
  return title.split(/(e-shop\S*)/).map((part) =>
    part.startsWith('e-shop') ? (
      <span key={part} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// The accent check in a soft bubble used for every list of points on the site.
function CheckBubble() {
  return (
    <span
      aria-hidden
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
    >
      <Check size={16} strokeWidth={2.25} />
    </span>
  );
}
