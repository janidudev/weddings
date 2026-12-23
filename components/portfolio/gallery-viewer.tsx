"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { SiteImage } from "@/content/images";

/** Editorial masonry gallery with a darkroom native dialog viewer. */
export function GalleryViewer({ photos }: { photos: SiteImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];
  const move = (step: number) =>
    setIndex((i) => ((i ?? 0) + step + photos.length) % photos.length);
  const control =
    "min-h-11 px-3 font-sans text-micro font-medium tracking-[0.2em] uppercase text-white underline-offset-[0.4em] hover:text-sage hover:underline";

  return (
    <>
      <ul className="columns-1 gap-8 sm:columns-2">
        {photos.map((photo, i) => (
          <li key={photo.src} className="mb-8 break-inside-avoid">
            <button
              type="button"
              className="group block w-full overflow-hidden bg-surface-warm text-left"
              aria-label={`View larger: ${photo.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <div className="photo-frame">
                <Image
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 40rem) 45vw, 100vw"
                  quality={68}
                  className="h-auto w-full"
                />
              </div>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="viewer on-dark"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        {current && index !== null && (
          <div className="flex h-dvh flex-col">
            <div className="flex items-center justify-between border-b border-white/15 px-(--gutter) py-4">
              <p
                className="font-sans text-micro font-medium tracking-[0.22em] text-sage uppercase"
                role="status"
              >
                Photo {index + 1} of {photos.length}
              </p>
              <button
                type="button"
                className={`${control} -mr-3`}
                onClick={() => dialog.current?.close()}
              >
                Close
              </button>
            </div>
            <div className="relative min-h-0 flex-1 p-4 sm:p-8">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                quality={75}
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/15 px-(--gutter) py-4">
              {photos.length > 1 && (
                <div className="-mx-3 flex gap-2">
                  <button
                    type="button"
                    className={control}
                    onClick={() => move(-1)}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className={control}
                    onClick={() => move(1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
