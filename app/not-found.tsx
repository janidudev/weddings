import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Page not found | JADE Events",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="shell grid gap-x-12 gap-y-12 py-20 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow">404 · Not Found</p>
        <h1 className="display-couture mt-4 text-title text-ink">
          This page is not on the guest list
        </h1>
        <p className="measure mt-6 text-lead text-muted">
          The address may have changed, or the page may no longer exist.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/" className="btn">
            Go to the homepage
          </Link>
          <Link href="/contact" className="text-link">
            Contact us
          </Link>
        </div>
      </div>
      <nav aria-label="Find a service" className="lg:col-span-4 lg:col-start-9">
        <p className="eyebrow">Services</p>
        <h2 className="mt-2 text-h3 text-brand">Looking for a service?</h2>
        <ul className="mt-5">
          {services.map((service) => (
            <li key={service.slug} className="border-t border-line">
              <Link
                href={`/services/${service.slug}`}
                className="block py-4 text-ink transition-colors hover:text-brand hover:underline"
              >
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
