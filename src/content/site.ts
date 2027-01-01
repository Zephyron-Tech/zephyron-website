export const SITE = {
  url: 'https://zephyron.tech',
  name: 'Zephyron Tech',
  legalName: 'Zephyron Tech s.r.o.',
  email: 'hello@zephyron.tech',
  phone: '+420 722 635 417',
  ico: '23793538',
  // Where we work. The company is a service-area business: the registered
  // seat below belongs in billing and legal text only, never as a public office.
  area: 'Plzeň, Praha a celá ČR',
  // Registered seat (billing / legal information only).
  address: {
    street: 'Čermákova 2587/60',
    district: 'Jižní Předměstí',
    zip: '301 00',
    city: 'Plzeň',
  },
  // Public profiles that belong to the company (LinkedIn, Firmy.cz, GitHub...).
  // Feeds `sameAs` in the Organization schema; add URLs once the profiles exist.
  sameAs: [
    'https://www.firmy.cz/detail/14088569-zephyron-tech-plzen-jizni-predmesti.html',
    'https://github.com/Zephyron-Tech',
    'https://www.linkedin.com/company/145354009',
  ] as string[],
  // Cal.com event slug, e.g. "zephyron/konzultace". Without it the contact
  // page falls back to the form only.
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? '',
  // Public review profile (e.g. the Google Business Profile). Set it once there
  // are real reviews; until then no rating appears anywhere on the site.
  reviews: null as { url: string; label: string; rating: number; count: number } | null,
} as const;

export const NAV = [
  { href: '/sluzby', key: 'services' },
  { href: '/reference', key: 'cases' },
  { href: '/startup-support', key: 'startup' },
  { href: '/o-nas', key: 'about' },
] as const;
