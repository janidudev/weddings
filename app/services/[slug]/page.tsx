import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { ServiceOpening } from "@/components/sections/service-opening";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { ServiceName } from "@/components/ui/service-name";
import { getService, services } from "@/content/services";
import { publishedEvents } from "@/lib/portfolio";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";

export const revalidate = 900;
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const links = [
    ...service.related.flatMap((slug) => {
      const item = getService(slug);
      return item
        ? { name: item.name, text: item.summary, href: `/services/${slug}` }
        : [];
    }),
    publishedEvents.length
      ? {
          name: "Portfolio",
          text: "See events JADE has planned.",
          href: "/portfolio",
        }
      : {
          name: "Client feedback",
          text: "What people say about working with JADE.",
          href: "/testimonials",
        },
  ];

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />

      <ServiceOpening service={service} />

      <section className="shell section-y grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">01 · The Approach</p>
          <h2 className="display-couture mt-3 text-h2 text-ink">{service.story.heading}</h2>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-6 lg:col-start-7">
          {service.story.body.map((paragraph, index) => (
            <p
              key={paragraph}
              className={index === 0 ? "text-lead text-ink/90" : "text-muted"}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="linen-surface border-y border-line">
        <div className="shell section-y grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">02 · Scope of Support</p>
            <h2 className="display-couture mt-3 text-h2 text-ink">{service.scopeHeading}</h2>
            <dl className="mt-10 grid sm:grid-cols-2 sm:gap-x-10">
              {service.scope.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-ink/15 py-6"
                >
                  <dt className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="font-monument text-micro tracking-[0.2em] text-brass"
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display text-h3 text-brand">
                      {item.title}
                    </span>
                  </dt>
                  <dd className="mt-2.5 text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-label text-muted">
              Every event is different, so ask JADE to confirm what is included
              for yours.
            </p>
          </div>
          <Photo
            image={service.detail}
            sizes={`(min-width: 64rem) ${service.detail.width > service.detail.height ? 58 : 34}vw, 100vw`}
            frame="aspect-[4/3] lg:aspect-[4/5]"
            className="lg:col-span-4 lg:col-start-9"
          />
        </div>
      </section>

      <section className="shell section-y grid gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="border border-line bg-white/75 p-7 lg:col-span-4 lg:self-start lg:p-9">
          <p className="eyebrow">Before We Speak</p>
          <h2 className="mt-3 text-h3 text-brand">{service.helpful.heading}</h2>
          <ul className="mt-6">
            {service.helpful.items.map((item) => (
              <li
                key={item}
                className="border-t border-line py-3.5 text-ink/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="eyebrow">03 · Practical Answers</p>
          <h2 className="display-couture mt-3 mb-7 text-h2 text-ink">Common questions</h2>
          <FaqList items={service.questions} />
        </div>
      </section>

      <nav
        aria-label="Related pages"
        className="shell border-t border-line py-16 lg:py-20"
      >
        <p className="eyebrow">Continue Reading</p>
        <h2 className="mt-2 text-h3 text-ink">Keep exploring</h2>
        <ul className="mt-6 grid gap-x-12 md:auto-cols-fr md:grid-flow-col">
          {links.map((item) => (
            <li key={item.href} className="border-t border-line">
              <Link href={item.href} className="group block h-full py-6">
                <span className="font-display text-h3 text-brand decoration-champagne decoration-1 underline-offset-[0.22em] group-hover:underline">
                  <ServiceName name={item.name} />
                </span>
                <span className="mt-2 block max-w-md text-muted">
                  {item.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <EnquiryBand {...service.enquiry} event={service.slug} />
    </>
  );
}
