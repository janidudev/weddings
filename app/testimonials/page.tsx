import { EnquiryBand } from "@/components/sections/enquiry-band";
import { ExternalLink } from "@/components/ui/external-link";
import { Photo } from "@/components/ui/photo";
import { images } from "@/content/images";
import { testimonials, type TestimonialSummary } from "@/content/testimonials";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Client Reviews and Feedback",
  description: `What clients say about JADE Events: summaries of public Google reviews from weddings, Sangeet and other celebrations in Sri Lanka.`,
  path: "/testimonials",
});

const themes: {
  num: string;
  name: TestimonialSummary["theme"];
  heading: string;
}[] = [
  { num: "01", name: "Coordination", heading: "Keeping everyone together" },
  { num: "02", name: "Calm", heading: "A calmer way to celebrate" },
  { num: "03", name: "Ideas and care", heading: "Ideas, care and attention" },
];

export default function TestimonialsPage() {
  const { rating, reviews, href } = site.google;
  return (
    <>
      <section className="linen-surface border-b border-line">
        <div className="shell grid items-center gap-x-12 gap-y-12 py-14 md:py-22 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Client Feedback · Google Reviews</p>
            <h1 className="display-couture mt-4 text-title text-ink">
              What it is like to plan with JADE
            </h1>
            <p className="editorial-serif measure mt-7 text-muted">
              JADE Event Planners holds a {rating} rating across {reviews}{" "}
              Google reviews. Below are concise summaries of our couples&apos;
              and clients&apos; experiences.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ExternalLink href={href} className="btn btn-outline">
                Read the reviews on Google
              </ExternalLink>
            </div>
          </div>
          <Photo
            image={images.greenLinenTable}
            sizes="(min-width: 64rem) 38vw, 100vw"
            eager
            frame="aspect-[4/3] lg:aspect-[4/5]"
            className="lg:col-span-4 lg:col-start-9"
          />
        </div>
      </section>

      <div className="shell section-y grid gap-y-20">
        {themes.map((theme) => {
          const [first, ...rest] = testimonials.filter(
            (item) => item.theme === theme.name,
          );
          return (
            <section key={theme.name} className="border-t border-brand/50 pt-10">
              <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <span
                    aria-hidden="true"
                    className="font-monument block text-micro tracking-[0.24em] text-brass"
                  >
                    {theme.num}
                  </span>
                  <h2 className="mt-2 text-h3 text-brand">{theme.heading}</h2>
                </div>
                <div className="lg:col-span-8 lg:col-start-5">
                  <p className="font-display text-[clamp(1.65rem,1.2rem+1.7vw,2.75rem)] leading-[1.22] text-ink">
                    {first.summary}
                  </p>
                  <p className="mt-5 font-sans text-micro font-medium tracking-[0.22em] text-brass uppercase">
                    — {first.reviewer}
                  </p>
                  <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                    {rest.map((item) => (
                      <li
                        key={item.reviewer}
                        className="border-t border-line py-6"
                      >
                        <p className="text-ink/90">{item.summary}</p>
                        <p className="mt-3 font-sans text-micro font-medium tracking-[0.2em] text-muted uppercase">
                          — {item.reviewer}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <EnquiryBand
        heading="Your celebration, well looked after"
        text="Tell us about the day and what would make it feel easier."
      />
    </>
  );
}
