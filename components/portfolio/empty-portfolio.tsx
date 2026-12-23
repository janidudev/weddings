import { ExternalLink } from "@/components/ui/external-link";
import { site } from "@/lib/site";

const instagram = site.social[0].href;

/** Shown while there are no approved events. */
export function EmptyPortfolio({ children }: { children?: React.ReactNode }) {
  return (
    <div className="border-t border-champagne/70 pt-7">
      <p className="measure text-lead text-ink/90">
        We publish an event here only when the people it belongs to have agreed.
        The first stories are still to come. For recent celebrations, visit us
        on Instagram.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <ExternalLink href={instagram} className="btn btn-outline">
          See JADE on Instagram
        </ExternalLink>
        {children}
      </div>
    </div>
  );
}
