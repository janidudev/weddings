import Link from "next/link";

type Props = {
  className?: string;
  stacked?: boolean;
};

/** Sculptural typographic wordmark for JADE Events. */
export function Wordmark({ className = "", stacked = false }: Props) {
  return (
    <Link
      href="/"
      className={`group inline-flex ${stacked ? "flex-col items-center gap-1.5" : "flex-col items-center"} leading-none ${className}`}
    >
      <span className="font-monument font-semibold tracking-[0.26em] uppercase">
        JADE
      </span>
      <span
        className={`flex items-center gap-2 font-sans font-semibold tracking-[0.34em] uppercase ${stacked ? "text-[0.75rem]" : "mt-1 text-[0.625rem]"}`}
      >
        <span
          aria-hidden="true"
          className="inline-block h-[1.5px] w-4 bg-champagne"
        />
        <span> Events</span>
        <span
          aria-hidden="true"
          className="inline-block h-[1.5px] w-4 bg-champagne"
        />
      </span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
