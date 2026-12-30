import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import GuideCard from "@/components/GuideCard";
import { Products } from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { TERMS, term as findTerm, termDescription } from "@/lib/fakta";
import { guide as findGuide } from "@/lib/guides";
import { topic as findTopic } from "@/lib/topics";
import { avstava } from "@/lib/avstava";
import { SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return TERMS.map((t) => ({ slug: t.slug }));
}

const metaTitle = (term: string) => `Vad är ${term.replace(/ –.*$/, "")}?`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = findTerm(slug);
  if (!t) return {};
  return pageMeta({ title: metaTitle(t.term), description: termDescription(t), path: `/fakta/${t.slug}` });
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = findTerm(slug);
  if (!t) notFound();
  const topic = findTopic(t.topic)!;
  const guides = (t.guides ?? []).map(findGuide).filter((g) => g !== undefined);
  const related = (t.related ?? []).map(findTerm).filter((r) => r !== undefined);
  return (
    <Shell>
      <div className="max-w-3xl">
        <nav aria-label="Brödsmulor" className="text-sm text-ink/60 mb-6">
          <Link href="/" className="hover:text-ink">Start</Link>
          <span className="mx-2">/</span>
          <Link href="/fakta" className="hover:text-ink">Faktabas</Link>
        </nav>
        <p className="eyebrow mb-3">
          <Link href={`/amnen/${topic.slug}`} className="hover:underline">{topic.name}</Link>
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] text-ink">{avstava(t.term)}</h1>
        <p className="mt-5 text-xl text-ink leading-relaxed">{t.short}</p>
        <div className="article mt-6">
          {t.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {t.source && (
          <p className="mt-4 text-sm text-ink/60">
            Källa:{" "}
            <a href={t.source.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ink">
              {t.source.name}
            </a>
          </p>
        )}
        {t.products && (
          <section className="no-print mt-10">
            <h2 className="-mb-5 text-lg font-bold text-ink">Rekommenderad utrustning</h2>
            <Products ids={t.products} />
          </section>
        )}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-bold text-ink mb-3">Se även</h2>
            <ul className="flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/fakta/${r.slug}`} className="inline-block rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink/80 hover:text-olive">
                    {r.term}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {guides.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-5">Läs mer i guiderna</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: t.term,
          description: t.short,
          url: `${SITE_URL}/fakta/${t.slug}`,
          inDefinedTermSet: `${SITE_URL}/fakta#set`,
        }}
      />
    </Shell>
  );
}
