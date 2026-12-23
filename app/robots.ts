import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { isLiveStage } from "@/lib/stage";

/**
 * Previews stay crawlable on purpose. Every preview page sends "noindex", and
 * a crawler has to be able to fetch a page to see that.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(isLiveStage()
      ? { sitemap: new URL("/sitemap.xml", site.origin).href }
      : {}),
  };
}
