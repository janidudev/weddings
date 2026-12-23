import Link from "next/link";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/lib/site";
import { links } from "@/lib/navigation";
import "./style.css";
export const metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: site.name + " · " + site.title,
    template: "%s | " + site.name,
  },
  description: site.description,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link className="logo" href="/">
            ✳ {site.name}
          </Link>
          <nav>
            {links.map(([label, url]) => (
              <Link key={url} href={url}>
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          {site.name} · <a href={"mailto:" + site.email}>{site.email}</a>
        </footer>
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
