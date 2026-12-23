import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "About", alternates: { canonical: "/about" } };
export default function About() {
  return (
    <section className="hero">
      <small>About us</small>
      <h1>{site.name}</h1>
      <p>{site.description}</p>
      <p>
        We begin with a conversation about your goals. You get a written scope
        and timeline before work begins.
      </p>
      <Link className="btn" href="/enquire">
        Get in touch ↗
      </Link>
    </section>
  );
}
