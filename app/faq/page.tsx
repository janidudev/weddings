import Link from "next/link";
import { FaqList } from "@/components/ui/faq-list";
import { faqGroups } from "@/content/faq";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Event Planning Questions Answered",
  description:
    "Answers about planning a wedding or event with JADE Events in Sri Lanka: services, dates, locations, costs and what happens after you enquire.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <section className="linen-surface border-b border-line">
        <div className="shell py-14 md:py-22">
          <p className="eyebrow">Frequently Asked Questions</p>
          <h1 className="mt-4 display-couture max-w-[18ch] text-title text-ink">
            Questions, answered plainly
          </h1>
          <p className="measure mt-5 text-lead text-muted">
            Practical details on planning with JADE, dates, locations and how
            enquiries work.
          </p>
        </div>
      </section>

      <div className="shell section-y">
        <div className="grid gap-y-16 lg:gap-y-24">
          {faqGroups.map((group, idx) => (
            <section
              key={group.heading}
              className="grid gap-x-12 gap-y-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span
                  aria-hidden="true"
                  className="font-monument block text-micro tracking-[0.24em] text-brass"
                >
                  0{idx + 1}
                </span>
                <h2 className="mt-2 text-h3 text-brand">{group.heading}</h2>
              </div>
              <div className="lg:col-span-8">
                <FaqList items={group.items} />
              </div>
            </section>
          ))}
        </div>

        <div className="mt-20 border-t border-champagne/60 pt-10 lg:ml-[calc(100%/3+1rem)]">
          <p className="text-lead text-ink">
            Still wondering about something?{" "}
            <Link href="/contact" className="prose-link">
              Send us a message
            </Link>{" "}
            or call{" "}
            <a href={site.phone.href} className="prose-link whitespace-nowrap">
              {site.phone.label}
            </a>
            . How we handle your details is set out in the{" "}
            <Link href="/privacy" className="prose-link">
              privacy notice
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
