import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/external-link";
import { images } from "@/content/images";
import { services } from "@/content/services";
import { site } from "@/lib/site";
import { Wordmark } from "./wordmark";

const pages = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Client feedback", href: "/testimonials" },
  { label: "Questions", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const moodStrip = [
  images.gardenReception,
  images.sareeBack,
  images.candlelitBanquet,
  images.poolsideTables,
  images.hennaHands,
  images.floralTablescape,
];

const link =
  "inline-block py-1.5 text-label text-white/85 decoration-champagne underline-offset-[0.4em] transition-colors hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-dark nocturne-surface border-t border-white/10">
      <div className="shell pt-20 pb-14 md:pt-28 md:pb-16">
        <div className="flex flex-col items-center text-center">
          <Wordmark
            stacked
            className="text-[2.25rem] text-white md:text-[3rem]"
          />
          <p className="mt-5 max-w-md font-display-italic text-[1.4rem] leading-relaxed text-white/85 italic">
            {site.tagline}
          </p>
          <p className="mt-2 font-sans text-micro tracking-[0.2em] text-white/70 uppercase">
            Sri Lanka · Weddings &amp; Celebrations
          </p>
        </div>

        <div className="hairline-rule my-14 md:my-16" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          <nav aria-label="Services" className="lg:col-span-5">
            <p className="eyebrow mb-4">Services</p>
            <ul className="grid gap-y-1 sm:grid-cols-2 sm:gap-x-6">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={link}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="eyebrow mb-4">Atelier</p>
            <ul className="flex flex-col gap-y-1">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={link}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Direct &amp; Social</p>
            <ul className="flex flex-col gap-y-1">
              <li>
                <a href={site.phone.href} className={link}>
                  {site.phone.label}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className={`${link} wrap-anywhere`}
                >
                  {site.email}
                </a>
              </li>
            </ul>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 border-t border-white/15 pt-4">
              {site.social.map((channel) => (
                <li key={channel.label}>
                  <ExternalLink
                    href={channel.href}
                    className="inline-block py-1.5 font-sans text-micro font-medium tracking-[0.18em] text-sage uppercase transition-colors hover:text-white"
                  >
                    {channel.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="shell pb-12">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
          {moodStrip.map((img) => (
            <div
              key={img.src}
              className="photo-frame aspect-[4/5] bg-obsidian/40"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 40rem) 180px, 128px"
                quality={60}
                loading="eager"
                fetchPriority="low"
                decoding="async"
                placeholder="blur"
                blurDataURL={img.blur}
                style={{ objectPosition: img.focal }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-caption text-white/75">
          <p>
            {site.businessName}
            {site.locality ? `, ${site.locality}` : ""} · Sri Lanka
          </p>
          <ExternalLink
            href={site.google.href}
            className="text-white/80 underline decoration-champagne/70 underline-offset-4 hover:text-white"
          >
            {site.google.rating} on Google · {site.google.reviews} Reviews
          </ExternalLink>
          <Link
            href="/privacy"
            className="text-white/80 underline decoration-champagne/70 underline-offset-4 hover:text-white"
          >
            Privacy notice
          </Link>
        </div>
      </div>
    </footer>
  );
}
