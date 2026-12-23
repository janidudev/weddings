import { site, offers } from "@/lib/site";
import { details } from "@/lib/navigation";
export default function sitemap() {
  return [
    "/",
    ...(details
      ? [
          "/services",
          "/about",
          "/enquire",
          ...offers.map((o) => "/services/" + o.slug),
        ]
      : []),
  ].map((path) => ({ url: new URL(path, site.origin).href }));
}
