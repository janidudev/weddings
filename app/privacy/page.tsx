import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Notice",
  description:
    "How JADE Events uses the details you send through the website enquiry form, who receives them and how to ask about your information.",
  path: "/privacy",
});

const sections = [
  {
    heading: "What the form collects",
    body: [
      "We ask for your name, email address, phone number and the type of event. You can also give a preferred date, venue, guest numbers, budget and a message.",
      "Please do not include sensitive information, such as health details, identity numbers or payment details.",
    ],
  },
  {
    heading: "Why we use it",
    body: [
      "We use these details to reply to your enquiry and discuss your event. Sending an enquiry does not add you to a marketing list.",
    ],
  },
  {
    heading: "How it reaches us",
    body: [
      "Your enquiry is sent to JADE by email through Resend, our email delivery provider. The website does not keep its own copy.",
      "To prevent abuse, the site counts form attempts from each internet connection. This uses a scrambled version of your IP address, held by Upstash, which expires after about two minutes. Our hosting provider may also keep standard technical logs.",
    ],
  },
  {
    heading: "Cookies and tracking",
    body: [
      "This website does not use analytics, advertising trackers or marketing cookies. Links to Google, Instagram, Facebook and TikTok open services that have their own privacy policies.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Your enquiry stays in our email while we respond and plan with you. You can ask us to delete it.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="linen-surface border-b border-line">
        <div className="shell py-14 md:py-22">
          <div className="mx-auto max-w-[44rem]">
            <p className="eyebrow">Privacy &amp; Data Handling</p>
            <h1 className="display-couture mt-4 text-title text-ink">
              Privacy notice
            </h1>
          </div>
        </div>
      </section>

      <div className="shell section-y">
        <div className="mx-auto max-w-[44rem]">
          <p className="editorial-serif text-ink/90">
            This notice explains what happens to the details you share with{" "}
            {site.businessName} through this website.
          </p>
          {sections.map((section, idx) => (
            <section
              key={section.heading}
              className="mt-12 border-t border-line pt-8"
            >
              <span
                aria-hidden="true"
                className="font-monument block text-micro tracking-[0.22em] text-brass"
              >
                0{idx + 1}
              </span>
              <h2 className="mt-2 text-h3 text-brand">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <section className="mt-12 border-t border-line pt-8">
            <span
              aria-hidden="true"
              className="font-monument block text-micro tracking-[0.22em] text-brass"
            >
              06
            </span>
            <h2 className="mt-2 text-h3 text-brand">
              Ask about your information
            </h2>
            <p className="mt-4 text-muted">
              To see, correct or delete the details you have sent, email{" "}
              <a
                href={`mailto:${site.email}`}
                className="prose-link inline-block wrap-anywhere"
              >
                {site.email}
              </a>{" "}
              or call{" "}
              <a
                href={site.phone.href}
                className="prose-link whitespace-nowrap"
              >
                {site.phone.label}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
