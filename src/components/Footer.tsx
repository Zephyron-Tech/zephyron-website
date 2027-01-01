import { getTranslations } from 'next-intl/server';
import { Link } from '@/navigation';
import { NAV, SITE } from '@/content/site';
import { listedServices } from '@/content/services';
import { solutions } from '@/content/solutions';
import { Logo } from './ui/Logo';
import { CopyLink } from './CopyLink';

export async function Footer() {
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');

  const heading = 'text-sm font-medium text-white';
  // A block with its own padding, so a link that wraps to two lines on a phone
  // keeps a comfortable hit area without pushing the list apart.
  const link = 'block py-1 text-white/75 transition-colors hover:text-white pointer-coarse:py-2';
  const small = 'inline-block hover:text-white pointer-coarse:py-1.5';

  return (
    <footer data-cta-zone className="bg-night text-white">
      <div className="container-page pb-[max(20px,env(safe-area-inset-bottom))] pt-9 md:pt-12">
        <div className="grid grid-cols-[1.35fr_1fr] gap-x-6 gap-y-7 text-sm md:grid-cols-3 md:gap-x-8 lg:grid-cols-[1fr_1.05fr_2.35fr_0.7fr]">
          <div className="max-lg:col-span-full max-lg:flex max-lg:items-center max-lg:justify-between max-lg:gap-4">
            <Logo dark height={28} />
            <div className="lg:mt-4">
              <CopyLink href={`mailto:${SITE.email}`} value={SITE.email} tone="dark" className={link}>
                {SITE.email}
              </CopyLink>
              <CopyLink href={`tel:${SITE.phone.replace(/\s/g, '')}`} value={SITE.phone} tone="dark" className={link}>
                {SITE.phone}
              </CopyLink>
            </div>
          </div>

          <div>
            <h2 className={heading}>{t('services')}</h2>
            <ul className="mt-2">
              {listedServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/sluzby/${s.slug}`} className={link}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Left out on phones, where it doubled the footer: the home page and
              /sluzby list the same links. */}
          <div className="max-md:hidden">
            <h2 className={heading}>Řešení</h2>
            <ul className="mt-2 gap-x-6 lg:columns-2">
              {solutions.map((s) => (
                <li key={s.slug} className="break-inside-avoid">
                  <Link href={`/reseni/${s.slug}`} className={link}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>{t('company')}</h2>
            <ul className="mt-2">
              {NAV.filter((n) => n.href !== '/sluzby').map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>
                    {tn(n.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/kontakt" className={link}>
                  {tn('contact')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* With the e-mail and phone above, this completes the NAP block. No street:
            the company is a service-area business without a public office. */}
        <div className="mt-7 flex flex-col gap-x-8 gap-y-2 border-t border-night-line pt-5 text-[13px] text-white/60 lg:flex-row lg:justify-between">
          <span>
            © {new Date().getFullYear()} {t('copyright')} · {t('ico')} {SITE.ico} · {SITE.area}
          </span>
          <div className="flex flex-wrap gap-x-5">
            <Link href="/slovnik" className={small}>
              Slovník pojmů
            </Link>
            <Link href="/ochrana-osobnich-udaju" className={small}>
              {t('privacy')}
            </Link>
            <Link href="/obchodni-podminky" className={small}>
              {t('terms')}
            </Link>
            <Link href="/zdroje-obrazku" className={small}>
              Zdroje obrázků
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
