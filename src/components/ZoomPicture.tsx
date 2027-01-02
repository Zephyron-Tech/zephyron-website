'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';

interface ZoomPictureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** The picture as it stands on the page. */
  children: React.ReactNode;
}

/** A screenshot that opens over the whole window on a click. Esc, the cross or a click beside it closes it. */
export function ZoomPicture({ src, alt, width, height, className = '', children }: ZoomPictureProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The large picture is loaded only once somebody asks for it.
  const [open, setOpen] = useState(false);
  const tall = height > width;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        className={`group/zoom relative block w-full cursor-zoom-in overflow-hidden rounded-2xl text-left focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#8b80ff] ${className}`}
      >
        {children}
        <span className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-accent text-white shadow-[0_4px_14px_rgb(17_19_30/0.35)] transition-colors duration-200 group-hover/zoom:bg-accent-hover">
          <Maximize2 size={18} aria-hidden />
          <span className="sr-only">Zvětšit obrázek</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (!(e.target instanceof HTMLImageElement)) dialog.current?.close();
        }}
        className="zoom-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-auto overscroll-contain bg-night/95 p-0"
      >
        <div
          className={`flex min-h-full cursor-zoom-out items-center justify-center p-3 sm:p-8 ${tall ? '' : 'max-lg:w-max max-lg:min-w-full'}`}
        >
          {open && (
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              quality={92}
              sizes={tall ? '(min-width: 640px) 420px, 100vw' : '(min-width: 1024px) 100vw, 1200px'}
              // A phone screen keeps its width and scrolls down. A computer screen fits a large window;
              // on a tablet or phone that would enlarge nothing, so there it scrolls sideways.
              className={`h-auto cursor-default rounded-xl ${tall ? 'w-full max-w-[420px]' : 'max-lg:w-[1200px] max-lg:max-w-none lg:max-h-[calc(100dvh-4rem)] lg:w-auto lg:max-w-full'}`}
            />
          )}
        </div>
        <button
          type="button"
          className="fixed right-3 top-3 grid size-12 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-[0_4px_14px_rgb(17_19_30/0.35)] transition-colors hover:bg-accent-soft sm:right-5 sm:top-5"
        >
          <X size={22} aria-hidden />
          <span className="sr-only">Zavřít</span>
        </button>
      </dialog>
    </>
  );
}
