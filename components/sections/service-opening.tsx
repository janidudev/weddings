import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { Service } from "@/content/services";

export function ServiceOpening({ service }: { service: Service }) {
  const enquire = (
    <Link
      href={`/contact?event=${service.slug}`}
      className="btn mt-8 max-sm:w-full"
    >
      Enquire about your event
    </Link>
  );
  const back = (
    <Link href="/services" className="text-link">
      All services
    </Link>
  );

  if (service.opening === "wide")
    return (
      <section className="on-dark relative overflow-hidden bg-obsidian">
        <div className="photo-frame absolute inset-0">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            width={service.image.width}
            height={service.image.height}
            sizes="100vw"
            quality={68}
            preload
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={service.image.blur}
            style={{ objectPosition: service.image.focal }}
            className="hero-drift h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/50 to-obsidian/45"
          />
        </div>
        <div className="shell relative z-10 flex min-h-[min(78svh,44rem)] flex-col justify-end pt-20 pb-16 md:pb-22">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {back}
              <span className="eyebrow text-sage">{service.group}</span>
            </div>
            <h1 className="display-couture mt-5 text-title text-white">
              {service.title}
            </h1>
            <p className="editorial-serif mt-5 max-w-xl text-white/90">
              {service.lead}
            </p>
            {enquire}
          </div>
        </div>
      </section>
    );

  if (service.opening === "portrait")
    return (
      <section className="linen-surface border-b border-line">
        <div className="shell grid items-center gap-x-14 gap-y-12 py-14 md:py-22 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {back}
              <span className="eyebrow">{service.group}</span>
            </div>
            <h1 className="display-couture mt-6 text-title text-ink">
              {service.title}
            </h1>
            <p className="editorial-serif mt-6 max-w-lg text-muted">
              {service.lead}
            </p>
            {enquire}
          </div>
          <Photo
            image={service.image}
            sizes="(min-width: 64rem) 40vw, 100vw"
            eager
            frame="aspect-[4/5]"
            className="lg:col-span-5 lg:col-start-8"
          />
        </div>
      </section>
    );

  return (
    <section className="lg:grid lg:min-h-[min(82svh,46rem)] lg:grid-cols-[minmax(0,13fr)_minmax(0,11fr)]">
      <Photo
        image={service.image}
        sizes="(min-width: 64rem) 62vw, 100vw"
        eager
        className="flex flex-col"
        frame="aspect-[4/3] lg:aspect-auto lg:min-h-[38rem] lg:flex-1"
      />
      <div className="on-dark nocturne-surface flex flex-col justify-center px-(--gutter) py-14 lg:py-20 lg:pr-(--edge) lg:pl-14">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {back}
          <span className="eyebrow">{service.group}</span>
        </div>
        <h1 className="display-couture mt-6 text-title text-white">
          {service.title}
        </h1>
        <p className="editorial-serif mt-6 max-w-lg text-white/85">
          {service.lead}
        </p>
        <div>{enquire}</div>
      </div>
    </section>
  );
}
