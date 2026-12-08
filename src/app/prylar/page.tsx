import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import ProductCard from "@/components/ProductCard";
import { TOPICS } from "@/lib/topics";
import { productsIn } from "@/lib/products";

export const metadata: Metadata = {
  title: "Prylar för hemberedskap – det här ska du titta efter",
  description:
    "Vevradio, vattendunkar, stormkök, pannlampor, powerbanks och kolmonoxidvarnare: vad du behöver för hemberedskapen och vad du ska titta efter.",
  alternates: { canonical: "/prylar" },
};

export default function ProductsPage() {
  return (
    <Shell>
      <PageIntro eyebrow="Prylar" title="Prylar för hemberedskap">
        <p>
          Det mesta du behöver är vanlig mat och saker du redan har. Här är de prylar som är värda att köpa – och vad du
          ska titta efter när du väljer. Länkarna kan vara affiliatelänkar.
        </p>
      </PageIntro>
      {TOPICS.filter((t) => productsIn(t.slug).length > 0).map((t) => (
        <section key={t.slug} className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-5">{t.name}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productsIn(t.slug).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </Shell>
  );
}
