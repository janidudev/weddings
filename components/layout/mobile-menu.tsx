"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Full-viewport Nocturne Jade editorial overlay menu built on the native
 * modal dialog for built-in focus trap, Escape handling and focus return.
 */
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => dialog.current?.close(), [pathname]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="-mr-2 inline-flex min-h-11 items-center gap-3 px-2 font-sans text-micro font-medium tracking-[0.22em] text-brand uppercase"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span aria-hidden="true" className="flex w-6 flex-col gap-1.5">
          <span className="block h-px w-full bg-current" />
          <span className="block h-px w-4 self-end bg-champagne" />
        </span>
        <span>Menu</span>
      </button>

      <dialog
        ref={dialog}
        id="site-menu"
        className="menu on-dark nocturne-surface"
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a"))
            dialog.current?.close();
        }}
      >
        <div className="shell flex min-h-full flex-col pb-12">
          <div className="flex h-(--header) items-center justify-between border-b border-white/15">
            <span
              aria-hidden="true"
              className="font-monument text-[1.25rem] tracking-[0.26em] text-white uppercase"
            >
              JADE
            </span>
            <button
              type="button"
              className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 font-sans text-micro font-medium tracking-[0.22em] text-white uppercase hover:text-sage"
              onClick={() => dialog.current?.close()}
            >
              <span>Close</span>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </div>
  );
}
