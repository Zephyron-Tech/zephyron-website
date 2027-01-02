'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ZoomPicture } from './ZoomPicture';

export interface ScreenStep {
  title: string;
  text: string;
  /** File name in `dir`: `<img>.webp` from a computer and `<img>-mobil.webp` from a phone. */
  img: string;
  alt: string;
}

interface ScreenWayProps {
  title: string;
  lead: string;
  dir: string;
  steps: ScreenStep[];
}

/**
 * One way through an app, screen by screen. On wide screens the steps scroll past
 * a screen that stays put and changes with them; elsewhere each step carries its own picture.
 */
export function ScreenWay({ title, lead, dir, steps }: ScreenWayProps) {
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
        <h2 className="max-w-[18ch] text-4xl text-white sm:text-5xl lg:text-6xl">{title}</h2>
        <p className="mt-5 max-w-[56ch] text-lg text-white/75">{lead}</p>
        <div className="mt-12 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-12">
          <ol className="grid gap-14 lg:gap-0">
            {steps.map((s, i) => (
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
                    src={`${dir}/${s.img}.webp`}
                    alt={s.alt}
                    width={2640}
                    height={1848}
                    className="max-sm:hidden"
                  >
                    <Image
                      src={`${dir}/${s.img}.webp`}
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
                    src={`${dir}/${s.img}-mobil.webp`}
                    alt={s.alt}
                    width={1170}
                    height={2400}
                    className="aspect-[4/5] sm:hidden"
                  >
                    <Image
                      src={`${dir}/${s.img}-mobil.webp`}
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
                src={`${dir}/${steps[active].img}.webp`}
                alt={steps[active].alt}
                width={2640}
                height={1848}
                className="aspect-[10/7]"
              >
                {steps.map((s, i) => (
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
                      src={`${dir}/${s.img}.webp`}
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
                {steps.map((s, i) => (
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
