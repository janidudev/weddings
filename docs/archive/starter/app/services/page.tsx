import { offers } from "@/lib/site";
import Link from "next/link";
export const metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
};
export default function Services() {
  return (
    <>
      <h1>Services</h1>
      {offers.map((o) => (
        <article key={o.slug}>
          <small>{o.category}</small>
          <h2>{o.title}</h2>
          <Link href={"/services/" + o.slug}>Explore service ↗</Link>
        </article>
      ))}
    </>
  );
}
