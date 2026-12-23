import Image from "next/image";
import Link from "next/link";
import { EmptyPortfolio } from "@/components/portfolio/empty-portfolio";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { Partners } from "@/components/sections/partners";
import { Process } from "@/components/sections/process";
import { ServiceFeature } from "@/components/sections/service-feature";
import { TrustLine } from "@/components/sections/trust-line";
import { ExternalLink } from "@/components/ui/external-link";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { faqPreview } from "@/content/faq";
import { ambientVideo, images } from "@/content/images";
import { services } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { publishedEvents } from "@/lib/portfolio";
import { organisationSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "JADE Events | Wedding and Event Planners in Sri Lanka",
  absolute: true,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const [planning, coordination, preWedding, corporate, celebrations] =
    services;
  const [interlude, lead, ...others] = testimonials.slice(0, 5);

  return (
    <>
      <JsonLd data={organisationSchema()} />

      {/* Act I — Full-Bleed Cinematic Opening with Sculptural Brand Crest */}
      <section className="on-dark relative flex min-h-[min(calc(100svh-5rem),58rem)] flex-col justify-between overflow-hidden bg-obsidian">
        <div className="photo-frame absolute inset-0">
          <Image
            src={images.mandapAisle.src}
            alt={images.mandapAisle.alt}
            width={images.mandapAisle.width}
            height={images.mandapAisle.height}
            sizes="100vw"
            quality={68}
            preload
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={images.mandapAisle.blur}
            style={{ objectPosition: images.mandapAisle.focal }}
            className="hero-drift h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-obsidian/48 to-obsidian/84"
          />
        </div>

        <div className="shell relative z-10 flex flex-1 flex-col items-center justify-center py-16 text-center md:py-24">
          <p className="eyebrow text-sage">
            Sri Lanka · Luxury Weddings &amp; Bespoke Celebrations
          </p>

          <div
            aria-hidden="true"
            className="mt-7 flex flex-col items-center select-none"
          >
            <span className="font-monument text-[clamp(3.25rem,1.8rem+6vw,6.75rem)] leading-[0.9] tracking-[0.26em] text-white uppercase">
              JADE
            </span>
            <span className="mt-2.5 flex items-center gap-3 font-sans text-[0.75rem] tracking-[0.44em] text-white/90 uppercase">
              <span className="inline-block h-px w-8 bg-champagne" />
              <span>Events</span>
              <span className="inline-block h-px w-8 bg-champagne" />
            </span>
          </div>

          <h1 className="display-couture mt-8 max-w-[20ch] text-[clamp(1.75rem,1.25rem+2vw,3.15rem)] text-white">
            Your vision, beautifully brought to life
          </h1>

          <p className="mt-5 max-w-xl font-[family-name:var(--font-editorial)] text-[1.0625rem] leading-[1.7] text-white/90 md:text-[1.1875rem]">
            JADE Events plans weddings, pre-wedding celebrations and corporate
            occasions in Sri Lanka with creativity, care and calm coordination.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link href="/contact" className="btn max-sm:w-full">
              Plan your event
            </Link>
            <Link href="/portfolio" className="btn btn-outline max-sm:w-full">
              Explore our portfolio
            </Link>
          </div>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-white/20 py-4 text-center">
          <TrustLine tone="dark" />
        </div>
      </section>

      {/* Act II — Asymmetric Editorial Collage Manifesto */}
      <section className="shell section-y grid items-center gap-x-14 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 items-start gap-4 sm:gap-6">
            <Photo
              image={images.sareeBack}
              sizes="(min-width: 64rem) 28vw, 58vw"
              frame="aspect-[3/4]"
              className="col-span-7"
            />
            <div className="col-span-5 flex flex-col gap-5 pt-8 sm:gap-7 sm:pt-14">
              <Photo
                image={images.poolsideTables}
                sizes="(min-width: 64rem) 20vw, 40vw"
                frame="aspect-[4/5]"
              />
              <div className="border-t border-champagne/70 pt-4">
                <p className="eyebrow">Thoughtful Craft</p>
                <p className="mt-2 font-display-italic text-[1.1875rem] leading-snug text-ink italic">
                  Personalised planning grounded in family customs and quiet
                  precision.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">01 · The Atelier</p>
          <h2 className="display-couture mt-4 text-h2 text-ink">
            Fully enjoy your wedding celebration
          </h2>
          <div className="editorial-serif mt-7 flex flex-col gap-5 text-muted">
            <p className="text-ink">
              Each event begins with your story: the customs you want to keep,
              the ideas you love and the people you want beside you.
            </p>
            <p>
              From there we coordinate the teams and the timing, and stay close
              when plans change. Clients call it stress-free, and that is what
              we work towards.
            </p>
          </div>
          <div className="mt-9">
            <Link href="/about" className="btn btn-outline">
              How JADE works
            </Link>
          </div>
        </div>
      </section>

      {/* Act III — Full-Bleed Atmospheric Client Reflection Plate */}
      <section
        aria-label="Client reflection"
        className="on-dark relative overflow-hidden bg-obsidian"
      >
        <div className="photo-frame absolute inset-0">
          <Image
            src={images.floralTablescape.src}
            alt={images.floralTablescape.alt}
            width={images.floralTablescape.width}
            height={images.floralTablescape.height}
            sizes="100vw"
            quality={68}
            decoding="async"
            placeholder="blur"
            blurDataURL={images.floralTablescape.blur}
            style={{ objectPosition: images.floralTablescape.focal }}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-surface-deep/75 to-obsidian/80"
          />
        </div>
        <div className="shell relative z-10 flex min-h-[26rem] flex-col items-center justify-center py-20 text-center md:min-h-[32rem] md:py-28">
          <p className="eyebrow text-sage">Client Reflection</p>
          <p className="mt-6 max-w-4xl font-display-italic text-[clamp(1.75rem,1.25rem+2.1vw,3.15rem)] leading-[1.22] text-white italic">
            {interlude.summary}
          </p>
          <div aria-hidden="true" className="mt-8 h-px w-14 bg-champagne" />
          <p className="mt-5 font-sans text-micro font-medium tracking-[0.24em] text-white/90 uppercase">
            — {interlude.reviewer}
          </p>
        </div>
      </section>

      {/* Act IV — Venues, Directories & Creative Collaborators */}
      <Partners />

      {/* Act V — Stacked Cinematic Service Portals + Editorial Diptych */}
      <section aria-labelledby="services-heading" className="pt-(--section)">
        <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pb-12 md:pb-16">
          <div>
            <p className="eyebrow">02 · Curated Services</p>
            <h2
              id="services-heading"
              className="display-couture mt-3 text-h2 text-ink"
            >
              What we plan
            </h2>
          </div>
          <Link href="/services" className="btn btn-outline">
            All services
          </Link>
        </div>

        <div className="grid gap-1">
          <ServiceFeature
            service={planning}
            variant="portal"
            indexLabel="01"
            sizes="100vw"
            frame="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[26rem]"
          />
          <ServiceFeature
            service={coordination}
            variant="portal"
            indexLabel="02"
            sizes="100vw"
            frame="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[26rem]"
          />
          <ServiceFeature
            service={preWedding}
            variant="portal"
            indexLabel="03"
            sizes="100vw"
            frame="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] min-h-[26rem]"
          />
        </div>

        <div className="linen-surface border-y border-line">
          <div className="shell section-y grid items-end gap-x-12 gap-y-16 lg:grid-cols-12">
            <ServiceFeature
              service={celebrations}
              indexLabel="04"
              sizes="(min-width: 64rem) 34vw, 100vw"
              frame="aspect-[4/5]"
              className="lg:col-span-5"
            />
            <ServiceFeature
              service={corporate}
              indexLabel="05"
              sizes="(min-width: 64rem) 50vw, 100vw"
              frame="aspect-[4/3] lg:aspect-[16/10]"
              className="lg:col-span-6 lg:col-start-7"
            />
          </div>
        </div>
      </section>

      {/* Act VI — Rebalanced Planning Philosophy with Framed Editorial Photography */}
      <Process />

      {/* Act VII — People Behind JADE & Selected Work */}
      <section className="shell section-y">
        <div className="grid items-center gap-x-12 gap-y-12 border-b border-line pb-16 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-5">
            <p className="eyebrow">03 · The Team</p>
            <h2 className="display-couture mt-4 text-h2 text-ink">
              Calm leadership, felt in every room
            </h2>
            <p className="editorial-serif mt-6 text-muted">
              Across client reviews, Manindra and Sheema are thanked for steady
              vendor management, thoughtful ideas and warm, unflustered care
              from planning through to the final farewell.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/about" className="btn btn-outline">
                Meet the studio
              </Link>
              <Link href="/testimonials" className="text-link">
                Read client feedback
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-12 gap-4 sm:gap-6">
              <Photo
                image={images.goldNecklace}
                sizes="(min-width: 64rem) 28vw, 58vw"
                frame="aspect-[3/4]"
                className="col-span-7"
              />
              <Photo
                image={images.chandelierStage}
                sizes="(min-width: 64rem) 22vw, 40vw"
                frame="aspect-[4/5]"
                className="col-span-5 mt-10 sm:mt-16"
              />
            </div>
          </div>
        </div>

        <div className="pt-16 lg:pt-24">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">04 · Portfolio</p>
              <h2
                id="work-heading"
                className="display-couture mt-3 text-h2 text-ink"
              >
                Selected work
              </h2>
            </div>
            {publishedEvents.length ? (
              <div className="grid gap-12 lg:col-span-12 lg:grid-cols-2">
                {publishedEvents.slice(0, 2).map((event) => (
                  <PortfolioCard
                    key={event.slug}
                    event={event}
                    frame="aspect-[4/5]"
                    sizes="(min-width: 64rem) 45vw, 100vw"
                  />
                ))}
                <div>
                  <Link href="/portfolio" className="btn btn-outline">
                    Explore our portfolio
                  </Link>
                </div>
              </div>
            ) : (
              <div className="lg:col-span-7">
                <EmptyPortfolio />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Act VIII — Editorial Review Salon */}
      <section
        aria-labelledby="feedback-heading"
        className="linen-surface border-y border-line"
      >
        <div className="shell section-y">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <p className="eyebrow">05 · Client Notes</p>
              <h2
                id="feedback-heading"
                className="display-couture mt-3 text-h2 text-ink"
              >
                What clients remember
              </h2>
            </div>
            <Link href="/testimonials" className="text-link">
              All client feedback
            </Link>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-12 lg:mt-16 lg:grid-cols-12">
            <div className="border-t border-champagne/70 pt-8 lg:col-span-7">
              <p className="font-display text-[clamp(1.75rem,1.25rem+2vw,3rem)] leading-[1.2] text-brand">
                {lead.summary}
              </p>
              <p className="mt-6 font-sans text-micro font-medium tracking-[0.22em] text-ink uppercase">
                — {lead.reviewer}
              </p>
            </div>
            <ul className="lg:col-span-4 lg:col-start-9">
              {others.map((item) => (
                <li
                  key={item.reviewer}
                  className="border-t border-line py-6 first:pt-0 first:lg:border-t first:lg:pt-6"
                >
                  <p className="text-ink/90">{item.summary}</p>
                  <p className="mt-3 font-sans text-micro font-medium tracking-[0.2em] text-brass uppercase">
                    — {item.reviewer}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-12 border-t border-line pt-6 text-label text-muted">
            Summaries of public Google reviews.{" "}
            <ExternalLink href={site.google.href} className="prose-link">
              Read the originals on Google
            </ExternalLink>{" "}
            or{" "}
            <Link href="/testimonials" className="prose-link">
              see more feedback
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Act IX — Curated Questions */}
      <section
        aria-labelledby="questions-heading"
        className="shell section-y grid gap-x-12 gap-y-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-4">
          <p className="eyebrow">06 · Practical Details</p>
          <h2
            id="questions-heading"
            className="display-couture mt-3 text-h2 text-ink"
          >
            Before you ask
          </h2>
          <p className="editorial-serif mt-4 text-muted">
            Straightforward answers about how we work, dates and enquiries.
          </p>
          <Link href="/faq" className="text-link mt-6">
            All questions
          </Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={faqPreview} />
        </div>
      </section>

      {/* Act X — Cinematic Ambient Video Finale */}
      <EnquiryBand
        heading="What are you celebrating?"
        text="Tell us a little about it. An enquiry is simply the start of a conversation."
        video={ambientVideo}
      />
    </>
  );
}
