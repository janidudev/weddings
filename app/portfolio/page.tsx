import Link from "next/link";
import { EmptyPortfolio } from "@/components/portfolio/empty-portfolio";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { PortfolioFilter } from "@/components/portfolio/portfolio-filter";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { ServiceName } from "@/components/ui/service-name";
import { services } from "@/content/services";
import { publishedEvents } from "@/lib/portfolio";
import { pageMeta } from "@/lib/seo";

const isEmpty = publishedEvents.length === 0;

export const metadata = pageMeta({
  title: "Wedding and Event Portfolio",
  description:
    "Weddings, pre-wedding celebrations and events planned and coordinated by JADE Events in Sri Lanka, shared with permission.",
  path: "/portfolio",
  // Nothing useful to index until the first approved event is added.
  noindex: isEmpty,
});

export default function PortfolioPage() {
  const cards = publishedEvents.map((event) => ({
    id: event.slug,
    type: event.type,
    card: (
      <PortfolioCard
        event={event}
        frame="aspect-[4/5]"
        sizes="(min-width: 48rem) 44vw, 100vw"
      />
    ),
  }));
  const canFilter =
    cards.length >= 6 && new Set(cards.map((card) => card.type)).size > 1;

  return (
    <>
      <section className="linen-surface border-b border-line">
        <div
          className={`shell py-14 md:py-22 ${isEmpty ? "grid items-end gap-x-12 gap-y-10 lg:grid-cols-12" : ""}`}
        >
          <div className={isEmpty ? "lg:col-span-6" : "max-w-3xl"}>
            <p className="eyebrow">Selected Celebrations</p>
            <h1 className="mt-4 display-couture max-w-[16ch] text-title text-ink">
              {isEmpty
                ? "Event stories, shared with permission"
                : "Events we have brought to life"}
            </h1>
          </div>
          {isEmpty && (
            <div className="lg:col-span-5 lg:col-start-8">
              <EmptyPortfolio>
                <Link href="/testimonials" className="text-link">
                  Read client feedback
                </Link>
              </EmptyPortfolio>
            </div>
          )}
        </div>
      </section>

      {isEmpty && (
        <nav aria-label="Explore by occasion" className="shell section-y">
          <p className="eyebrow">By Occasion</p>
          <h2 className="display-couture mt-3 text-h2 text-ink">Explore by occasion</h2>
          <ul className="mt-8 border-b border-line lg:columns-2 lg:gap-x-14 lg:border-b-0">
            {services.map((service, idx) => (
              <li
                key={service.slug}
                className="break-inside-avoid border-t border-line"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-6"
                >
                  <span className="font-display text-h3 text-ink decoration-champagne decoration-1 underline-offset-[0.22em] transition-colors group-hover:text-brand group-hover:underline">
                    <ServiceName name={service.name} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-monument text-micro tracking-[0.2em] text-brass"
                  >
                    0{idx + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {!isEmpty && (
        <section
          aria-labelledby="events-heading"
          className="shell section-y"
        >
          <h2 id="events-heading" className="sr-only">
            All events
          </h2>
          {canFilter ? (
            <PortfolioFilter items={cards} />
          ) : (
            <ul className="grid gap-x-12 gap-y-16 md:grid-cols-2">
              {cards.map((item) => (
                <li key={item.id} className="md:even:mt-24">
                  {item.card}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <EnquiryBand
        heading="Could yours be next?"
        text="Tell us what you have in mind and when you hope to celebrate."
      />
    </>
  );
}
