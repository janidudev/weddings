import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryViewer } from "@/components/portfolio/gallery-viewer";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { ExternalLink } from "@/components/ui/external-link";
import { JsonLd } from "@/components/ui/json-ld";
import type { EventType } from "@/content/portfolio-types";
import { getEvent, publishedEvents, relatedEvents } from "@/lib/portfolio";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedEvents.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const enquiryType: Record<EventType, string> = {
  Wedding: "wedding-planning",
  "Pre-wedding": "pre-wedding-celebrations",
  Corporate: "corporate-events",
  "Private celebration": "private-celebrations",
};

export async function generateMetadata({ params }: Props) {
  const event = getEvent((await params).slug);
  if (!event) return {};
  return pageMeta({
    title: event.title,
    description: event.summary,
    path: `/portfolio/${event.slug}`,
  });
}

export default async function EventPage({ params }: Props) {
  const event = getEvent((await params).slug);
  if (!event) notFound();
  const related = relatedEvents(event.slug);
  const facts = [
    ["Event", event.type],
    ["Venue", event.venue],
    ["Location", event.location],
    ["Date", event.date],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <article>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Portfolio", path: "/portfolio" },
          { name: event.title, path: `/portfolio/${event.slug}` },
        ])}
      />

      <header className="on-dark relative overflow-hidden bg-obsidian">
        <div className="photo-frame absolute inset-0">
          <Image
            src={event.cover.src}
            alt={event.cover.alt}
            width={event.cover.width}
            height={event.cover.height}
            sizes="100vw"
            quality={68}
            preload
            fetchPriority="high"
            placeholder={event.cover.blur ? "blur" : "empty"}
            blurDataURL={event.cover.blur || undefined}
            style={{ objectPosition: event.cover.focal }}
            className="hero-drift h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/45 to-obsidian/40"
          />
        </div>
        <div className="shell relative z-10 flex min-h-[min(76svh,44rem)] flex-col justify-between py-12 md:py-16">
          <div>
            <Link href="/portfolio" className="text-link">
              All events
            </Link>
          </div>
          <div className="mx-auto my-auto max-w-3xl py-10 text-center">
            <p className="eyebrow text-sage">
              {[event.type, event.venue, event.location]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <h1 className="display-couture mt-4 text-title text-white">
              {event.title}
            </h1>
            <p className="editorial-serif mx-auto mt-5 max-w-xl text-white/90">
              {event.summary}
            </p>
          </div>
          <div aria-hidden="true" />
        </div>
      </header>

      <section className="shell section-y grid gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">Celebration Details</p>
          <dl>
            {facts.map(([term, value]) => (
              <div
                key={term}
                className="grid grid-cols-[6.5rem_1fr] border-t border-line py-3.5"
              >
                <dt className="font-sans text-micro font-medium tracking-[0.16em] text-muted uppercase">
                  {term}
                </dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-10 text-h3 text-brand">What JADE did</h2>
          <ul className="mt-4">
            {event.role.map((item) => (
              <li
                key={item}
                className="border-t border-line py-3.5 text-ink/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="sr-only">The story</h2>
          <p className="eyebrow mb-4">About the Day</p>
          {event.story.map((paragraph) => (
            <p
              key={paragraph}
              className="editorial-serif measure mb-5 text-ink/90"
            >
              {paragraph}
            </p>
          ))}
          {event.testimonial && (
            <blockquote className="mt-12 border-l-2 border-champagne pl-6">
              <p className="font-display-italic text-h3 text-brand italic">
                “{event.testimonial.quote}”
              </p>
              <footer className="mt-4 font-sans text-micro font-medium tracking-[0.2em] text-ink uppercase">
                {event.testimonial.name}
              </footer>
            </blockquote>
          )}
        </div>
      </section>

      <section className="shell pb-(--section)">
        <div className="mb-10 border-t border-line pt-12">
          <p className="eyebrow">Visual Story</p>
          <h2 className="display-couture mt-2 text-h2 text-ink">Gallery</h2>
        </div>
        <GalleryViewer photos={event.gallery} />
        {event.credits && (
          <div className="mt-12 border-t border-line pt-10">
            <h3 className="text-h3 text-brand">With thanks to</h3>
            <ul className="mt-4 grid gap-x-10 gap-y-2 text-label text-muted sm:grid-cols-2 lg:grid-cols-3">
              {event.credits.map((credit) => (
                <li key={credit.role + credit.name} className="py-1">
                  <span className="font-medium text-ink">{credit.role}:</span>{" "}
                  {credit.href ? (
                    <ExternalLink href={credit.href} className="prose-link">
                      {credit.name}
                    </ExternalLink>
                  ) : (
                    credit.name
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="linen-surface border-t border-line">
          <div className="shell section-y">
            <p className="eyebrow">Continue Exploring</p>
            <h2 className="display-couture mt-2 mb-12 text-h2 text-ink">
              More events
            </h2>
            <div className="grid gap-12 md:grid-cols-2">
              {related.map((item) => (
                <PortfolioCard
                  key={item.slug}
                  event={item}
                  frame="aspect-[3/2]"
                  sizes="(min-width: 48rem) 44vw, 100vw"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquiryBand
        heading="Planning something similar?"
        text="Tell us what caught your eye and what you would do differently."
        event={enquiryType[event.type]}
      />
    </article>
  );
}
