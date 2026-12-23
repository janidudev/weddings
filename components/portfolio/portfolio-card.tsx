import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { PortfolioEvent } from "@/content/portfolio-types";

type Props = { event: PortfolioEvent; frame: string; sizes: string };

export function PortfolioCard({ event, frame, sizes }: Props) {
  const facts = [event.type, event.venue, event.date].filter(Boolean);
  return (
    <article className="group relative">
      <Photo image={event.cover} sizes={sizes} frame={frame} />
      <div className="mt-5 border-t border-line pt-4">
        <p className="eyebrow">{facts.join(" · ")}</p>
        <h3 className="mt-2 text-h3 text-ink decoration-champagne decoration-1 underline-offset-[0.22em] transition-colors group-hover:text-brand group-hover:underline">
          <Link href={`/portfolio/${event.slug}`} className="card-link">
            {event.title}
          </Link>
        </h3>
      </div>
    </article>
  );
}
