import { offers } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { slugs } from "@/lib/catalog";
import { service } from "@/lib/store";
export const revalidate = 900;
export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = offers.find((c) => c.slug === slug);
  return {
    title: item?.title + " · " + item?.category,
    alternates: { canonical: "/services/" + slug },
  };
}
export default async function Detail({ params }: Props) {
  const row = await service((await params).slug);
  if (!row) notFound();
  return (
    <section className="hero">
      <small>{row.category}</small>
      <h1>{row.title}</h1>
      <p>{row.description}</p>
      <Link className="btn" href={"/enquire?service=" + row.slug}>
        Ask for a quote ↗
      </Link>
    </section>
  );
}
