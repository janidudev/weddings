import Link from "next/link";
import { mainNav, site } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { Wordmark } from "./wordmark";

const leftLinks = mainNav.slice(0, 3);
const rightLinks = [
  { label: "Feedback", href: "/testimonials" },
  ...mainNav.slice(3),
];

const desktopLink =
  "relative py-3 font-sans text-micro font-semibold tracking-[0.18em] uppercase text-ink transition-colors hover:text-brand after:absolute after:inset-x-0 after:bottom-2 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-300 hover:after:scale-x-100 data-active:text-brand data-active:after:scale-x-100";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/96 backdrop-blur-md">
      <div className="shell flex h-(--header) items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <nav
          aria-label="Main"
          className="hidden items-center justify-between lg:contents"
        >
          <div className="flex items-center gap-8">
            <NavLinks links={leftLinks} className={desktopLink} />
          </div>

          <Wordmark className="justify-self-center text-[1.55rem] text-brand" />

          <div className="flex items-center justify-end gap-8">
            <NavLinks links={rightLinks} className={desktopLink} />
            <Link
              href="/contact"
              className="btn min-h-[2.75rem] px-5 py-2 text-[0.75rem]"
            >
              Plan your event
            </Link>
          </div>
        </nav>

        <Wordmark className="text-[1.45rem] text-brand lg:hidden" />

        <MobileMenu>
          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
            <NavLinks
              links={[
                { label: "Home", href: "/" },
                ...mainNav,
                { label: "Client feedback", href: "/testimonials" },
                { label: "Questions", href: "/faq" },
              ]}
              className="border-b border-white/15 py-4 font-display text-[2.15rem] leading-tight font-semibold text-white transition-colors hover:text-sage aria-[current=page]:font-display-italic aria-[current=page]:text-sage aria-[current=page]:italic"
            />
          </nav>
          <Link href="/contact" className="btn mt-9 w-full">
            Plan your event
          </Link>
          <div className="mt-auto flex flex-col items-start gap-1 border-t border-white/15 pt-8 text-label text-white/90">
            <p className="eyebrow mb-2">Direct Concierge</p>
            <a
              href={site.phone.href}
              className="py-1.5 font-medium text-white hover:underline"
            >
              {site.phone.label}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-block py-1.5 wrap-anywhere text-white/90 hover:text-white hover:underline"
            >
              {site.email}
            </a>
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}
