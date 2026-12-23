import { Suspense } from "react";
import Form from "./form";
export const metadata = {
  title: "Request a quote",
  alternates: { canonical: "/enquire" },
};
export default function Page() {
  return (
    <section className="panel">
      <small>GET IN TOUCH</small>
      <h1>Request a quote</h1>
      <Suspense fallback={<p>Loading form…</p>}>
        <Form />
      </Suspense>
    </section>
  );
}
