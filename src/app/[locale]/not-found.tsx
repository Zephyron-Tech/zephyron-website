import { useTranslations } from 'next-intl';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Link } from '@/navigation';
import { NAV } from '@/content/site';

export const metadata: Metadata = { title: 'Stránka nenalezena' };

export default function NotFound() {
  const t = useTranslations('notFound');
  const tn = useTranslations('nav');
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-24">
      <div className="text-sm text-muted">404</div>
      <h1 className="mt-4 text-4xl text-ink sm:text-6xl">{t('title')}</h1>
      <p className="mt-5 text-lg text-ink-2">{t('body')}</p>
      <div className="mt-9">
        <Button href="/" arrow>
          {t('back')}
        </Button>
      </div>
      <nav aria-label={t('links')} className="mt-10">
        <p className="text-sm text-muted">{t('links')}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {[...NAV, { href: '/kontakt', key: 'contact' } as const].map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className="inline-flex min-h-11 items-center rounded-full bg-card px-4 text-[15px] text-ink transition-colors duration-200 hover:bg-accent hover:text-white"
              >
                {tn(n.key)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
