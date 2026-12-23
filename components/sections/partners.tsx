import Image from "next/image";
import { partners } from "@/content/partners";

/**
 * Editorial partner logo showcase using curated partner wordmark assets.
 */
export function Partners() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="border-y border-line bg-surface"
    >
      <div className="shell py-20 text-center md:py-28">
        <div
          aria-hidden="true"
          className="mx-auto mb-6 h-8 w-px bg-champagne"
        />
        <p className="eyebrow">Venues, Directories &amp; Collaborators</p>
        <h2
          id="partners-heading"
          className="display-couture mx-auto mt-5 max-w-[26ch] text-[clamp(1.85rem,1.4rem+1.8vw,2.85rem)] text-ink"
        >
          Celebrated alongside Sri Lanka&apos;s finest venues and creative
          partners
        </h2>

        <ul className="mx-auto mt-14 flex max-w-5xl flex-wrap items-center justify-center gap-x-14 gap-y-12 sm:gap-x-20 lg:mt-18 lg:gap-x-24 lg:gap-y-14">
          {partners.map((partner) => (
            <li
              key={partner.id}
              className="flex items-center justify-center opacity-90 transition-opacity duration-300 hover:opacity-100"
            >
              <Image
                src={partner.src}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                sizes="(min-width: 40rem) 240px, 180px"
                quality={75}
                className={`${partner.heightClass} w-auto object-contain`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
