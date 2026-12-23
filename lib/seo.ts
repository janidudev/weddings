import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Use the title as written instead of adding the site name. */
  absolute?: boolean;
  noindex?: boolean;
};

export function pageMeta(page: PageMeta): Metadata {
  const fullTitle = page.absolute ? page.title : `${page.title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description: page.description,
    alternates: { canonical: page.path },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      locale: "en_LK",
      siteName: site.name,
      title: fullTitle,
      description: page.description,
      url: page.path,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${site.name}. ${site.tagline}`,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

const absolute = (path: string) => new URL(path, site.origin).href;

export function organisationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absolute("/#organisation"),
    name: site.businessName,
    alternateName: site.name,
    url: absolute("/"),
    description: site.description,
    email: site.email,
    telephone: site.phone.label,
    sameAs: site.social.map((s) => s.href),
  };
}

export function serviceSchema(service: {
  name: string;
  metaDescription: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    url: absolute(`/services/${service.slug}`),
    provider: {
      "@id": absolute("/#organisation"),
      "@type": "Organization",
      name: site.businessName,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
