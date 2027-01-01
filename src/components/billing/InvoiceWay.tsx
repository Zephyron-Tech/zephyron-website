'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ZoomPicture } from './ZoomPicture';

const DIR = '/screenshots/billing';

const STEPS = [
  {
    title: 'Píšu fakturu a rovnou ji vidím',
    text: 'Při psaní se hned kreslí přesně to PDF, které klient dostane. Firmu podle IČO doplní ARES a opakované položky vložím z ceníku.',
    img: 'editor',
    alt: 'Editor faktury: vlevo formulář s odběratelem a daty, vpravo živý náhled hotové faktury',
  },
  {
    title: 'Vystavím a pošlu',
    text: 'Číslo přidělí systém až při vystavení, takže v řadě nevznikne mezera. E-mail je předvyplněný a PDF se přiloží samo.',
    img: 'odeslani',
    alt: 'Okno Odeslat e-mailem s předvyplněným příjemcem, předmětem a textem zprávy',
  },
  {
    title: 'Klient otevře odkaz a zaplatí',
    text: 'Bez přihlášení uvidí fakturu, QR platbu a PDF ke stažení. My vidíme, kdy ji otevřel.',
    img: 'odkaz',
    alt: 'Stránka faktury pro klienta s částkou, číslem účtu a QR kódem k platbě',
  },
  {
    title: 'Banka ohlásí platbu',
    text: 'Když sedí variabilní symbol i částka, faktura se sama označí jako uhrazená. V historii zůstane, co se s ní kdy stalo.',
    img: 'uhrazeno',
    alt: 'Detail uhrazené faktury s datem úhrady, otevřením klientem a historií',
  },
  {
    title: 'Účetní dostane jeden balíček',
    text: 'Vydané i přijaté doklady za měsíc, čtvrtletí nebo rok v jednom ZIPu: PDF, ISDOC pro účetní program a přehledy pro Excel.',
    img: 'export',
    alt: 'Export pro účetní: výběr období, tlačítko Stáhnout ZIP a seznam obsahu balíčku',
  },
];

/**
 * One invoice from draft to the accountant. On wide screens the steps scroll past
 * a screen that stays put and changes with them; elsewhere each step carries its own picture.
 */
export function InvoiceWay() {
  const [active, setActive] = useState(0);
  // Whether the large screen is about to come into view; it never does where it is hidden.
  const [near, setNear] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // The step that crosses the middle of the window is the one on show.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const el of items.current) if (el) io.observe(el);
    const ahead = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        ahead.disconnect();
      },
      { rootMargin: '150% 0px' },
    );
    if (stage.current) ahead.observe(stage.current);
    return () => {
      io.disconnect();
      ahead.disconnect();
    };
  }, []);

  return (
    <section className="bg-night py-20 text-white md:py-28">
      <div className="container-page">
        <h2 className="max-w-[18ch] text-4xl text-white sm:text-5xl lg:text-6xl">Cesta jedné faktury</h2>
        <p className="mt-5 max-w-[56ch] text-lg text-white/75">
          Od prvního řádku po podklady pro účetní. Nikde se nic neopisuje.
        </p>
        <div className="mt-12 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-12">
          <ol className="grid gap-14 lg:gap-0">
            {STEPS.map((s, i) => (
              <li
                key={s.img}
                data-step={i}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className="lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:first:min-h-[calc(100svh-72px)] lg:last:min-h-[calc(100svh-72px)]"
              >
                <div className={`transition-opacity duration-500 ${active === i ? '' : 'lg:opacity-55'}`}>
                  <h3 className="text-2xl text-white sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-pretty text-white/80">{s.text}</p>
                </div>
                <div className="mt-6 lg:hidden">
                  <ZoomPicture
                    src={`${DIR}/${s.img}.webp`}
                    alt={s.alt}
                    width={2640}
                    height={1848}
                    className="max-sm:hidden"
                  >
                    <Image
                      src={`${DIR}/${s.img}.webp`}
                      alt={s.alt}
                      width={2640}
                      height={1848}
                      quality={92}
                      sizes="100vw"
                      className="h-auto w-full"
                    />
                  </ZoomPicture>
                  {/* A computer screen is unreadable at this width: phones get the phone screen, its top part. */}
                  <ZoomPicture
                    src={`${DIR}/${s.img}-mobil.webp`}
                    alt={s.alt}
                    width={1170}
                    height={2400}
                    className="aspect-[4/5] sm:hidden"
                  >
                    <Image
                      src={`${DIR}/${s.img}-mobil.webp`}
                      alt={s.alt}
                      width={1170}
                      height={2400}
                      quality={92}
                      sizes="100vw"
                      className="h-auto w-full"
                    />
                  </ZoomPicture>
                </div>
              </li>
            ))}
          </ol>

          <div ref={stage} className="max-lg:hidden">
            {/* Centred under the header. Reaches past the text column towards the edge of the window,
                as far as its height lets it: the larger the screen, the more of it can be read. */}
            <div className="sticky top-[72px] flex h-[calc(100svh-72px)] w-[min(calc(100%+clamp(0px,50vw-600px,200px)),calc((100svh-190px)/0.7))] flex-col justify-center">
              <ZoomPicture
                src={`${DIR}/${STEPS[active].img}.webp`}
                alt={STEPS[active].alt}
                width={2640}
                height={1848}
                className="aspect-[10/7]"
              >
                {STEPS.map((s, i) => (
                  // Each screen slides up over the one before it, like the next sheet on a pile.
                  // Moved, not clipped, so the browser can slide it without painting it again.
                  <span
                    key={s.img}
                    aria-hidden={active !== i}
                    className={`absolute inset-0 transition-transform duration-700 ease-[var(--ease-in-out)] ${
                      i <= active ? '' : 'translate-y-full'
                    }`}
                  >
                    <Image
                      src={`${DIR}/${s.img}.webp`}
                      alt={s.alt}
                      fill
                      // A screen waiting below the frame would load only as it arrives, in the middle of its slide.
                      loading={near ? 'eager' : 'lazy'}
                      decoding="sync"
                      quality={92}
                      sizes="(min-width: 1500px) 930px, (min-width: 1200px) 860px, 64vw"
                      className="object-cover object-top"
                    />
                  </span>
                ))}
              </ZoomPicture>
              <div aria-hidden className="mt-5 flex gap-2">
                {STEPS.map((s, i) => (
                  <span key={s.img} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                    <span
                      className={`block h-full origin-left bg-[#8b80ff] transition-transform duration-700 ease-[var(--ease-in-out)] ${i <= active ? '' : 'scale-x-0'}`}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
