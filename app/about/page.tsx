import Image from "next/image";
import Link from "next/link";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { Partners } from "@/components/sections/partners";
import { TrustLine } from "@/components/sections/trust-line";
import { Photo } from "@/components/ui/photo";
import { images } from "@/content/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Our Wedding and Event Planning Team",
  description:
    "Meet JADE Events, a Sri Lankan wedding and event planning team known by its clients for friendly support, creative ideas and calm coordination.",
  path: "/about",
});

const values = [
  {
    num: "01",
    title: "Personal",
    text: "Your families, customs and tastes set the direction. We would rather ask one more question than assume.",
  },
  {
    num: "02",
    title: "Creative",
    text: "Reviewers praise the ideas and décor. We look for details that suit you and the place you have chosen.",
  },
  {
    num: "03",
    title: "Steady",
    text: "Events rarely go exactly to plan. Clients describe the team dealing with problems calmly, behind the scenes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-obsidian">
        <div className="photo-frame absolute inset-0">
          <Image
            src={images.ceremonyGuests.src}
            alt={images.ceremonyGuests.alt}
            width={images.ceremonyGuests.width}
            height={images.ceremonyGuests.height}
            sizes="100vw"
            quality={68}
            preload
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={images.ceremonyGuests.blur}
            style={{ objectPosition: images.ceremonyGuests.focal }}
            className="hero-drift h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/55 to-obsidian/45"
          />
        </div>
        <div className="shell relative z-10 flex min-h-[min(74svh,42rem)] flex-col justify-end pt-24 pb-14 md:pb-20">
          <p className="eyebrow text-sage">About JADE Events</p>
          <h1 className="display-couture mt-5 max-w-[18ch] text-title text-white">
            We look after the details, so you can look after each other
          </h1>
          <div className="mt-8 border-t border-white/20 pt-5">
            <TrustLine tone="dark" />
          </div>
        </div>
      </section>

      <section className="shell section-y grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow">01 · Who We Are</p>
          <h2 className="display-couture mt-4 text-h2 text-ink">
            Calm planning for Sri Lankan weddings, milestones and gatherings
          </h2>
          <p className="editorial-serif mt-6 text-ink">
            JADE Events is a Sri Lankan event planning and coordination company.
            We plan weddings and pre-wedding ceremonies, corporate functions and
            private gatherings.
          </p>
          <p className="mt-5 text-muted">
            A celebration has many moving parts, and most hosts take them on
            alongside work and family. Our part is to carry that load and bring
            your vision to life.
          </p>
          <div className="mt-8">
            <Link href="/services" className="btn btn-outline">
              Explore our services
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Photo
            image={images.gardenReception}
            sizes="(min-width: 64rem) 40vw, 100vw"
            frame="aspect-[4/5]"
          />
        </div>
      </section>

      <section className="linen-surface border-y border-line">
        <div className="shell section-y grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">02 · Guiding Principles</p>
            <h2 className="display-couture mt-4 text-h2 text-ink">
              How we approach an event
            </h2>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {values.map((value) => (
              <div
                key={value.title}
                className="grid gap-x-8 gap-y-3 border-t border-ink/15 py-8 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="font-monument text-micro tracking-[0.22em] text-brass"
                  >
                    {value.num}
                  </span>
                  <span className="font-display text-h3 text-brand">
                    {value.title}
                  </span>
                </dt>
                <dd className="text-muted sm:pt-1">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Partners />

      <section className="shell section-y grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">03 · The People</p>
          <h2 className="display-couture mt-4 text-h2 text-ink">
            The people behind JADE
          </h2>
          <p className="editorial-serif measure mt-6 text-muted">
            Two names come up in our reviews: Manindra and Sheema. Clients thank
            them for their ideas, their professionalism and their support.
          </p>
          <Link href="/testimonials" className="text-link mt-7">
            Read client feedback
          </Link>
        </div>
        <div className="grid grid-cols-12 items-start gap-4 sm:gap-6 lg:col-span-6 lg:col-start-7">
          <Photo
            image={images.goldNecklace}
            sizes="(min-width: 64rem) 28vw, 56vw"
            frame="aspect-[3/4]"
            className="col-span-7"
          />
          <Photo
            image={images.candlelitBanquet}
            sizes="(min-width: 64rem) 20vw, 40vw"
            frame="aspect-[4/5]"
            className="col-span-5 mt-12"
          />
        </div>
      </section>

      <EnquiryBand
        heading="Shall we talk about your event?"
        text="Send a few details, or call if you would rather speak to someone first."
        image={images.hennaHands}
      />
    </>
  );
}
