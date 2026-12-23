import Link from "next/link";
import { AmbientVideo } from "@/components/ui/ambient-video";
import { Photo } from "@/components/ui/photo";
import type { SiteImage, SiteVideo } from "@/content/images";
import { site } from "@/lib/site";

type Props = {
  heading: string;
  text: string;
  /** Preselects the event type on the contact form. */
  event?: string;
  image?: SiteImage;
  /** Renders a full-bleed cinematic ambient video finale when supplied. */
  video?: SiteVideo;
};

export function EnquiryBand({ heading, text, event, image, video }: Props) {
  const href = event ? `/contact?event=${event}` : "/contact";

  if (video) {
    return (
      <section className="on-dark relative overflow-hidden bg-obsidian">
        <AmbientVideo video={video} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-surface-deep/65 to-obsidian/82"
        />
        <div className="shell relative z-10 flex min-h-[34rem] flex-col items-center justify-center py-24 text-center md:min-h-[40rem] md:py-32">
          <p className="eyebrow">Begin the Conversation</p>
          <h2 className="display-couture mt-5 max-w-[18ch] text-display text-white">
            {heading}
          </h2>
          <p className="mt-6 max-w-lg font-display-italic text-[1.45rem] leading-relaxed text-white/90 italic md:text-[1.7rem]">
            {text}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link href={href} className="btn max-sm:w-full">
              Plan your event
            </Link>
            <a href={site.phone.href} className="text-link">
              Call {site.phone.label}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="linen-surface border-t border-line">
      <div
        className={`shell section-y grid items-center gap-x-14 gap-y-12 ${image ? "lg:grid-cols-12" : "lg:grid-cols-[7fr_5fr]"}`}
      >
        {image && (
          <Photo
            image={image}
            sizes="(min-width: 64rem) 38vw, 100vw"
            frame="aspect-[4/3] lg:aspect-[4/5]"
            className="max-lg:order-last lg:col-span-5"
          />
        )}
        <div className={image ? "lg:col-span-6 lg:col-start-7" : ""}>
          <p className="eyebrow">Inquiries &amp; Availability</p>
          <h2 className="display-couture mt-4 max-w-[18ch] text-h2 text-ink">
            {heading}
          </h2>
          <p className="editorial-serif measure mt-5 text-muted">{text}</p>
          {image && <Actions href={href} className="mt-10" />}
        </div>
        {!image && <Actions href={href} className="lg:justify-self-end" />}
      </div>
    </section>
  );
}

function Actions({ href, className }: { href: string; className: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-8 gap-y-4 ${className}`}>
      <Link href={href} className="btn max-sm:w-full">
        Plan your event
      </Link>
      <a href={site.phone.href} className="text-link">
        Call {site.phone.label}
      </a>
    </div>
  );
}
