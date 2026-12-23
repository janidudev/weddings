import { ExternalLink } from "@/components/ui/external-link";
import { site } from "@/lib/site";

type Props = {
  className?: string;
  tone?: "light" | "dark";
};

export function TrustLine({ className = "", tone = "light" }: Props) {
  const { href, rating, reviews } = site.google;
  return (
    <p
      className={`font-sans text-micro tracking-[0.16em] uppercase ${tone === "dark" ? "text-white/85" : "text-muted"} ${className}`}
    >
      <ExternalLink href={href} className="prose-link inline-block py-1">
        Rated {rating} on Google · {reviews} Reviews
      </ExternalLink>
    </p>
  );
}
