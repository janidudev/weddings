import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { ServiceName } from "@/components/ui/service-name";
import type { Service } from "@/content/services";

type Props = {
  service: Service;
  sizes: string;
  frame: string;
  className?: string;
  textClass?: string;
  captionClass?: string;
  variant?: "editorial" | "portal";
  indexLabel?: string;
};

export function ServiceFeature({
  service,
  sizes,
  frame,
  className = "",
  textClass = "mt-6",
  captionClass,
  variant = "editorial",
  indexLabel,
}: Props) {
  if (variant === "portal") {
    return (
      <article
        className={`portal on-dark group relative overflow-hidden bg-obsidian ${className}`}
      >
        <div className={`photo-frame ${frame}`}>
          <Image
            src={service.image.src}
            alt={service.image.alt}
            width={service.image.width}
            height={service.image.height}
            sizes={sizes}
            quality={68}
            decoding="async"
            placeholder="blur"
            blurDataURL={service.image.blur}
            style={{ objectPosition: service.image.focal }}
            className="portal-media h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-obsidian/55 via-obsidian/65 to-obsidian/80 transition-opacity duration-500 group-hover:opacity-90"
          />
        </div>
        <div className="shell absolute inset-0 flex flex-col items-center justify-center py-12 text-center">
          <p className="eyebrow text-sage">
            {indexLabel ? `${indexLabel} · ${service.group}` : service.group}
          </p>
          <h3 className="display-couture mt-4 max-w-[20ch] text-h2 text-white">
            <Link
              href={`/services/${service.slug}`}
              className="card-link focus-visible:outline-white"
            >
              <ServiceName name={service.name} />
            </Link>
          </h3>
          <p className="editorial-serif mt-4 max-w-xl text-white/90">
            {service.summary}
          </p>
          <span
            aria-hidden="true"
            className="mt-7 inline-block border-b border-white/70 pb-1.5 font-sans text-micro font-medium tracking-[0.24em] text-white uppercase transition-colors group-hover:border-white"
          >
            Explore Service
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className={`group relative ${className}`}>
      <Photo
        image={service.image}
        sizes={sizes}
        frame={frame}
        captionClass={captionClass}
      />
      <div className={textClass}>
        <p className="eyebrow">
          {indexLabel ? `${indexLabel} · ${service.group}` : service.group}
        </p>
        <h3 className="display-couture mt-2.5 text-h3 text-ink decoration-champagne decoration-1 underline-offset-[0.22em] group-hover:text-brand group-hover:underline">
          <Link href={`/services/${service.slug}`} className="card-link">
            <ServiceName name={service.name} />
          </Link>
        </h3>
        <p className="mt-3 max-w-md text-muted">{service.summary}</p>
      </div>
    </article>
  );
}
