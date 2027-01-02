import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/navigation';
import { detailedCaseStudies, getCaseStudy } from '@/content/case-studies';
import { getService } from '@/content/services';
import { routing } from '@/i18n/routing';
import { PageHero } from '@/components/PageHero';
import { ServiceLinkTile } from '@/components/ServiceLinkTile';
import { Button } from '@/components/ui/Button';
import { TermChip } from '@/components/TermChip';
import { BillingCover, BillingStory } from '@/components/billing/BillingStory';
import { DepoCover, DepoStory } from '@/components/depogp/DepoStory';
import { CaseCare, CaseChapters, CaseCover, CaseReplaces } from '@/components/CaseShowcase';
import { OrderJourney } from '@/components/OrderJourney';
import { PartnerLogos } from '@/components/PartnerLogos';
import { FinalCta } from '@/components/FinalCta';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, caseStudySchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => detailedCaseStudies.map((c) => ({ locale, slug: c.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c?.detail) return {};
  // "Bělehrad 76: E-shop s limitovanou edicí slivovice" runs long; the tab keeps the
  // name and the kicker only while they fit.
  const full = `${c.name}: ${c.kicker}`;
  return pageMetadata({
    title: c.metaTitle ?? (full.length <= 45 ? full : c.name),
    description: c.metaDescription ?? c.summary,
    path: `/reference/${c.slug}`,
    type: 'article',
  });
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 py-10 md:grid-cols-[0.35fr_0.65fr]">
      {/* The label holds beside long text, as the FAQ heading does. */}
      <h2 className="text-2xl text-ink md:sticky md:top-28 md:self-start">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function CasePage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const c = getCaseStudy(slug);
  if (!c?.detail) notFound();
  const d = c.detail;
  const priced = d.priceOf ? getService(d.priceOf) : undefined;

  const idx = detailedCaseStudies.findIndex((x) => x.slug === c.slug);
  const next = detailedCaseStudies[(idx + 1) % detailedCaseStudies.length];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Reference', path: '/reference' },
          { name: c.name, path: `/reference/${c.slug}` },
        ])}
      />
      <JsonLd data={caseStudySchema(c)} />
      <PageHero
        crumbs={[{ name: 'Reference', href: '/reference' }, { name: c.name }]}
        title={c.name}
        lead={c.summary}
        media={
          c.custom === 'billing' ? <BillingCover /> : c.custom === 'depogp' ? <DepoCover /> : <CaseCover study={c} />
        }
        aside={
          <div className="flex flex-col gap-5 rounded-2xl bg-card p-5 sm:max-lg:flex-row sm:max-lg:items-center sm:max-lg:justify-between sm:p-6">
            <dl className="flex flex-col gap-4 sm:max-lg:flex-row sm:max-lg:gap-10">
              <div>
                <dt className="text-xs text-muted">{c.category === 'Pro klienta' ? 'Klient' : 'Pro koho'}</dt>
                <dd className="mt-1 font-medium text-ink">{c.client}</dd>
              </div>
              {/* Said only when the project does not run yet; a running one has the link. */}
              {c.status !== 'V provozu' && (
                <div>
                  <dt className="text-xs text-muted">Stav</dt>
                  <dd className="mt-1 font-medium text-ink">{c.status}</dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-muted">Oblast</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <TermChip key={t} label={t} tone="paper" />
                  ))}
                </dd>
              </div>
            </dl>
            {c.url && (
              <Button href={c.url} arrow className="shrink-0">
                Navštívit {new URL(c.url).hostname.replace(/^www\./, '')}
              </Button>
            )}
          </div>
        }
      >
        {c.partners && (
          <div>
            <div className="text-sm font-medium text-ink-2">Ve spolupráci s</div>
            <PartnerLogos partners={c.partners} className="mt-4" />
          </div>
        )}
      </PageHero>

      <div className="container-page pt-6 md:pt-10">
        <div className="prose-z">
          <Block label="Výchozí situace">
            {d.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Block>
          {!c.custom && !d.replaces && !d.journey && (
            <Block label="Co jsme postavili">
              {d.solution.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {d.pipeline && (
                <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {d.pipeline.map((st) => (
                    <li key={st.title} className="rounded-2xl bg-card p-5">
                      <div className="font-display text-base font-semibold leading-snug text-ink">{st.title}</div>
                      <div className="mt-1 text-[13px] text-muted">{st.sub}</div>
                    </li>
                  ))}
                </ol>
              )}
            </Block>
          )}
        </div>
      </div>

      {c.custom === 'billing' && <BillingStory />}
      {c.custom === 'depogp' && <DepoStory />}

      {d.replaces && <CaseReplaces replaces={d.replaces} text={d.solution} />}

      {d.journey && <OrderJourney journey={d.journey} text={d.solution} />}

      {d.chapters && <CaseChapters chapters={d.chapters} note={d.chaptersNote} />}

      {d.care && <CaseCare care={d.care} />}

      <div className={`container-page pb-4 md:pb-6 ${d.chapters || c.custom ? 'pt-8 md:pt-12' : ''}`}>
        <div className="prose-z">
          {c.facts && c.facts.length > 0 && (
            <Block label="V číslech">
              <dl className="not-prose grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {c.facts.map((f) => (
                  // Label first for screen readers, number first on screen.
                  <div key={f.label} className="flex flex-col-reverse justify-end rounded-2xl bg-card p-6">
                    <dt className="mt-2 text-sm text-ink-2">{f.label}</dt>
                    <dd className="font-display text-4xl font-semibold tracking-tight text-accent">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Block>
          )}
          {d.result && (
            <Block label="Výsledek">
              {/* The point of the story: the one card in the accent, white type on it. */}
              <div className="rounded-2xl bg-accent p-6 text-lg font-medium sm:p-8 [&_p]:text-pretty [&_p]:text-white">
                {d.result.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Block>
          )}
          {c.quote && (
            <Block label="Slovo klienta">
              <figure className="rounded-2xl bg-card p-6 sm:p-8">
                <blockquote className="text-lg text-pretty text-ink">„{c.quote.text}“</blockquote>
                <figcaption className="mt-4 text-sm text-ink-2">
                  <span className="font-medium text-ink">{c.quote.name}</span>, {c.quote.role}
                </figcaption>
              </figure>
            </Block>
          )}
          {priced?.priceHint && (
            <Block label="Cena">
              <Link
                href={`/sluzby/${priced.slug}#cena`}
                className="group flex items-center justify-between gap-6 rounded-2xl bg-card p-6 no-underline transition-colors duration-200 hover-edge"
              >
                <span>
                  <span className="block font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {priced.priceHint.replace(/(\d) (?=\d|Kč)/g, '$1\u00a0')}
                  </span>
                  <span className="mt-1 block text-sm text-ink-2">Co je v ceně a co se počítá zvlášť</span>
                </span>
                <ArrowRight
                  size={20}
                  aria-hidden
                  className="shrink-0 text-ink-2 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </Block>
          )}
          <Block label="Technologie">
            <div className="flex flex-wrap gap-2">
              {d.stack.map((t) => (
                <TermChip key={t} label={t} tone="card" />
              ))}
            </div>
          </Block>
          <Block label="Související služby">
            <div className="grid gap-3 lg:grid-cols-2">
              {d.services.map((slug) => {
                const s = getService(slug);
                return s ? <ServiceLinkTile key={slug} service={s} /> : null;
              })}
            </div>
          </Block>
        </div>
      </div>

      {next && next.slug !== c.slug && (
        <div className="container-page">
          <Link
            href={`/reference/${next.slug}`}
            className={
              'group flex items-center justify-between gap-6 rounded-2xl bg-card p-7 outline-2 -outline-offset-2 outline-transparent transition-[outline-color,translate,box-shadow] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:-translate-y-1.5 hover:outline-accent hover:shadow-[0_24px_48px_-24px_rgb(66_53_229/0.35)] motion-reduce:hover:translate-y-0 sm:p-9' /* taste-skill-ignore: hover-only lift shadow, as the service tiles */
            }
          >
            <div>
              <div className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Další reference: {next.name}
              </div>
              <div className="mt-1 text-sm text-muted">{next.kicker}</div>
            </div>
            <ArrowRight
              size={28}
              className="shrink-0 text-ink transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
      )}

      <FinalCta title="Řešíte něco podobného?" close />
    </>
  );
}
