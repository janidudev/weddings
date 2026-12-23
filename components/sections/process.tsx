import Image from "next/image";
import Link from "next/link";
import { images } from "@/content/images";
import { site } from "@/lib/site";

const steps = [
  {
    numeral: "I",
    phase: "Vision & Heritage",
    title: "First, we listen",
    text: "You tell us about the occasion, the customs your families treasure, and the atmosphere you want guests to feel the moment they arrive.",
  },
  {
    numeral: "II",
    phase: "Orchestration & Design",
    title: "Then, we plan",
    text: "Concepts become an actionable blueprint. Florals, décor, photography, lighting, timings and family requests are united in one calm studio.",
  },
  {
    numeral: "III",
    phase: "Quiet Command",
    title: "On the day, we coordinate",
    text: "Our planners lead every cue behind the scenes — solving unexpected changes gracefully so you stay present with the people you love.",
  },
];

export function Process() {
  const [first, second] = site.tagline.split(". ");
  return (
    <section className="on-dark nocturne-surface relative overflow-hidden">
      <div className="shell section-y">
        <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">The Planning Philosophy</p>
            <h2 className="display-couture mt-5 text-statement text-white">
              {first}.
              <span className="mt-2 block text-sage">{second}</span>
            </h2>
            <p className="editorial-serif mt-7 max-w-xl text-white/85">
              A serene, personal planning rhythm designed so every family
              tradition, supplier cue and late-evening toast unfolds
              effortlessly — without the weight falling on you.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/about" className="btn btn-outline">
                Our Approach
              </Link>
              <Link href="/contact" className="text-link">
                Begin a conversation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-champagne/40 p-3 sm:p-4">
              <div className="photo-frame aspect-[4/5] bg-obsidian">
                <Image
                  src={images.candlelitBanquet.src}
                  alt={images.candlelitBanquet.alt}
                  width={images.candlelitBanquet.width}
                  height={images.candlelitBanquet.height}
                  sizes="(min-width: 64rem) 36vw, 100vw"
                  quality={68}
                  decoding="async"
                  placeholder="blur"
                  blurDataURL={images.candlelitBanquet.blur}
                  style={{ objectPosition: images.candlelitBanquet.focal }}
                />
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-16 grid gap-10 border-t border-white/15 pt-14 md:mt-24 lg:grid-cols-3 lg:gap-12">
          {steps.map((step) => (
            <li
              key={step.title}
              className="group border-t border-champagne/50 pt-7 transition-colors hover:border-white"
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="font-monument text-[1rem] tracking-[0.26em] text-champagne"
                >
                  {step.numeral}
                </span>
                <span className="font-sans text-[0.6875rem] tracking-[0.22em] text-sage uppercase">
                  {step.phase}
                </span>
              </div>
              <h3 className="mt-5 font-display text-h3 text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-white/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
