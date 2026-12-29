import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import GuideCard from "@/components/GuideCard";
import AdNotice from "@/components/AdNotice";
import ProductCard from "@/components/ProductCard";
import TopicIcon from "@/components/TopicIcon";
import JsonLd from "@/components/JsonLd";
import { TOPICS, topic as findTopic } from "@/lib/topics";
import { guidesIn } from "@/lib/guides";
import { alphabetical, termsIn } from "@/lib/fakta";
import { productsIn } from "@/lib/products";
import { SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = findTopic(slug);
  if (!t) return {};
  return pageMeta({ title: t.title, description: t.description, path: `/amnen/${t.slug}` });
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = findTopic(slug);
  if (!t) notFound();
  const guides = guidesIn(t.slug);
  const terms = alphabetical(termsIn(t.slug));
  const products = productsIn(t.slug);
  return (
    <Shell>
      <nav aria-label="Brödsmulor" className="text-sm text-ink/60 mb-6">
        <Link href="/" className="hover:text-ink">Start</Link>
        <span className="mx-2">/</span>
        <Link href="/amnen" className="hover:text-ink">Ämnen</Link>
      </nav>
      <div className="flex items-start gap-5">
        <TopicIcon icon={t.icon} className="hidden sm:block w-16 h-16 text-olive shrink-0 mt-1" />
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] text-ink">{t.title}</h1>
          <p className="mt-5 text-lg sm:text-xl text-ink/70 leading-relaxed">{t.intro}</p>
        </div>
      </div>

      {guides.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-5">Guider</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      )}

      {terms.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-5">Ord och begrepp</h2>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {terms.map((term) => (
              <div key={term.slug}>
                <dt>
                  <Link href={`/fakta/${term.slug}`} className="font-bold text-ink hover:text-olive">
                    {term.term}
                  </Link>
                </dt>
                <dd className="text-ink/70 leading-relaxed">{term.short}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {products.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">Bra att ha hemma</h2>
          <p className="text-ink/65 mb-2">Det här ska du titta efter.</p>
          <AdNotice className="mb-5" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: t.title,
          description: t.description,
          url: `${SITE_URL}/amnen/${t.slug}`,
          inLanguage: "sv-SE",
          hasPart: guides.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE_URL}/guider/${g.slug}` })),
        }}
      />
    </Shell>
  );
}
