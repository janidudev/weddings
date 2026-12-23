import Link from "next/link";
import { site, offers } from "@/lib/site";
import { contact, details } from "@/lib/navigation";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="hero">
        <small>{site.title}</small>
        <h1>{site.headline}</h1>
        <p>{site.description}</p>
        <Link className="btn" href={contact}>
          Start a project ↗
        </Link>
      </section>
      <h2 id="services">Our services</h2>
      <div className="grid">
        {offers.map((o, i) => (
          <section className="card" key={o.slug}>
            <small>
              0{i + 1} / {o.category}
            </small>
            <h3>{o.title}</h3>
            {details ? (
              <Link href={"/services/" + o.slug}>Explore service ↗</Link>
            ) : (
              <p>{o.description}</p>
            )}
          </section>
        ))}
      </div>
      <section id="contact">
        <h2>Have a project in mind?</h2>
        <Link className="btn" href={contact}>
          Get in touch ↗
        </Link>
      </section>
    </>
  );
}
