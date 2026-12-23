import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ExternalLink } from "@/components/ui/external-link";
import { Photo } from "@/components/ui/photo";
import { images } from "@/content/images";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact and Event Enquiries",
  description:
    "Send an enquiry to JADE Events about your wedding, Sangeet, corporate event or private celebration in Sri Lanka, or connect with our planning team directly.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="linen-surface border-b border-line">
        <div className="shell py-14 md:py-22">
          <p className="eyebrow">Get In Touch</p>
          <h1 className="display-couture mt-4 max-w-[16ch] text-title text-ink">
            Tell us what you are planning
          </h1>
          <p className="editorial-serif measure mt-5 text-muted">
            Share as much or as little as you have decided. An enquiry simply
            starts a conversation with the JADE team.
          </p>
        </div>
      </section>

      <div className="shell section-y">
        <div className="grid gap-x-14 gap-y-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Photo
              image={images.hennaHands}
              sizes="(min-width: 64rem) 30vw, 100vw"
              frame="aspect-[4/5]"
              eager
              className="mb-10 hidden lg:block"
            />
            <div className="border-t border-champagne/70 pt-6">
              <p className="eyebrow">Direct Concierge</p>
              <h2 className="mt-2 text-h3 text-brand">Prefer to talk?</h2>
              <ul className="mt-4">
                <li>
                  <a
                    href={site.phone.href}
                    className="prose-link inline-block py-2 text-lead"
                  >
                    {site.phone.label}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="prose-link inline-block py-2 wrap-anywhere"
                  >
                    {site.email}
                  </a>
                </li>
                {site.whatsapp && (
                  <li>
                    <ExternalLink
                      href={`https://wa.me/${site.whatsapp}`}
                      className="prose-link inline-block py-2"
                    >
                      Message us on WhatsApp
                    </ExternalLink>
                  </li>
                )}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-4">
                {site.social.map((channel) => (
                  <li key={channel.label}>
                    <ExternalLink href={channel.href} className="text-link">
                      {channel.label}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
              <p className="mt-6 hidden text-label text-muted lg:block">
                An enquiry does not reserve a date. Your booking is confirmed
                only when JADE agrees it with you directly.
              </p>
            </div>
          </aside>

          <section
            aria-labelledby="form-heading"
            className="border border-line bg-white/80 p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12"
          >
            <p className="eyebrow">Event Enquiry Form</p>
            <h2
              id="form-heading"
              className="display-couture mt-2.5 text-[clamp(2rem,1.6rem+1.4vw,2.75rem)] leading-[1.08] text-ink"
            >
              Send an enquiry
            </h2>
            <noscript>
              <p className="mt-3 text-error">
                The form needs JavaScript. Please call or email us instead.
              </p>
            </noscript>
            <EnquiryForm phone={site.phone} email={site.email} />
            <p className="mt-6 text-label text-muted lg:hidden">
              An enquiry does not reserve a date. Your booking is confirmed only
              when JADE agrees it with you directly.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
