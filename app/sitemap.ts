import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { publishedEvents } from "@/lib/portfolio";
import { site } from "@/lib/site";

/** Indexable pages only. The portfolio joins once it has an approved event. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    ...(publishedEvents.length ? ["/portfolio"] : []),
    ...publishedEvents.map((event) => `/portfolio/${event.slug}`),
    "/testimonials",
    "/faq",
    "/contact",
    "/privacy",
  ];
  return paths.map((path) => ({ url: new URL(path, site.origin).href }));
}
