import Image from "next/image";
import Link from "next/link";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { Photo } from "@/components/ui/photo";
import { ServiceName } from "@/components/ui/service-name";
import { images } from "@/content/images";
import { services, type ServiceGroup } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Wedding and Event Planning Services",
  description:
    "Explore JADE Events services in Sri Lanka: wedding planning, wedding day coordination, Sangeet, corporate events and private celebrations.",
  path: "/services",
});

const groups: { name: ServiceGroup; num: string }[] = [
  { name: "Weddings", num: "01" },
  { name: "Celebrations", num: "02" },
  { name: "Corporate", num: "03" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-obsidian">
        <div className="photo-frame absolute inset-0">
          <Image
            src={images.chandelierStage.src}
            alt={images.chandelierStage.alt}
            width={images.chandelierStage.width}
            height={images.chandelierStage.height}
            sizes="100vw"
            quality={68}
            preload
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={images.chandelierStage.blur}
            style={{ objectPosition: images.chandelierStage.focal }}
            className="hero-drift h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/60 to-obsidian/50"
          />
        </div>
        <div className="shell relative z-10 flex min-h-[min(70svh,40rem)] flex-col justify-end pt-24 pb-16 md:pb-22">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-sage">Our Services</p>
              <h1 className="display-couture mt-4 text-title text-white">
                Planning for every kind of gathering
              </h1>
            </div>
            <p className="editorial-serif text-white/85 lg:col-span-4 lg:col-start-9">
              Choose the kind of event you are hosting to see how JADE can help.
              If yours does not fit neatly, ask us anyway.
            </p>
          </div>
        </div>
      </section>

      <div className="shell section-y">
        {groups.map(({ name, num }) => (
          <section
            key={name}
            className="grid gap-x-12 border-t border-brand/50 pt-8 pb-16 last:pb-0 lg:grid-cols-12"
          >
            <div className="mb-6 lg:col-span-3 lg:mb-0 lg:pt-4">
              <span
                aria-hidden="true"
                className="font-monument block text-micro tracking-[0.26em] text-brass"
              >
                {num}
              </span>
              <h2 className="mt-2 font-display text-h3 text-brand">{name}</h2>
            </div>
            <ul className="lg:col-span-9">
              {services
                .filter((service) => service.group === name)
                .map((service) => (
                  <li
                    key={service.slug}
                    className="group relative grid items-center gap-x-10 gap-y-6 border-t border-line py-8 first:border-t-0 sm:grid-cols-[1fr_14rem] lg:grid-cols-[1fr_19rem]"
                  >
                    <div>
                      <h3 className="display-couture text-h2 text-ink decoration-champagne decoration-1 underline-offset-[0.18em] transition-colors group-hover:text-brand group-hover:underline">
                        <Link
                          href={`/services/${service.slug}`}
                          className="card-link"
                        >
                          <ServiceName name={service.name} />
                        </Link>
                      </h3>
                      <p className="mt-4 max-w-lg text-muted">
                        {service.summary}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-5 inline-block border-b border-champagne/70 pb-1 font-sans text-micro font-medium tracking-[0.2em] text-brand uppercase transition-colors group-hover:border-brand"
                      >
                        View details
                      </span>
                    </div>
                    <Photo
                      image={service.image}
                      sizes="(min-width: 64rem) 19rem, (min-width: 40rem) 14rem, 100vw"
                      frame="aspect-[3/2]"
                    />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>

      <EnquiryBand
        heading="Not sure which one you need?"
        text="Describe the occasion in your own words and we will talk through what would help."
        event="other"
      />
    </>
  );
}
