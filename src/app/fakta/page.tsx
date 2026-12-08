import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import JsonLd from "@/components/JsonLd";
import { TERMS, alphabetical } from "@/lib/fakta";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Faktabas A–Ö: ord och begrepp inom hemberedskap",
  description:
    "Uppslagsverk om hemberedskap och prepping: VMA, Hesa Fredrik, rullande lager, nödvatten, skyddsrum, kolmonoxid och fler begrepp förklarade.",
  alternates: { canonical: "/fakta" },
};

export default function FaktaPage() {
  const terms = alphabetical(TERMS);
  const groups = new Map<string, typeof terms>();
  for (const t of terms) {
    const letter = /[0-9]/.test(t.term[0]) ? "0–9" : t.term[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), t]);
  }
  return (
    <Shell>
      <PageIntro eyebrow="Faktabas" title="Hemberedskap från A till Ö">
        <p>
          Korta, raka förklaringar av ord och begrepp du stöter på när du förbereder dig. Faktabasen växer hela tiden.
        </p>
      </PageIntro>
      <nav aria-label="Bokstäver" className="mt-8 flex flex-wrap gap-2">
        {[...groups.keys()].map((l) => (
          <a key={l} href={`#${l}`} className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-ink hover:text-olive">
            {l}
          </a>
        ))}
      </nav>
      <div className="mt-10 space-y-10">
        {[...groups.entries()].map(([letter, list]) => (
          <section key={letter} id={letter} className="scroll-mt-6">
            <h2 className="text-3xl font-extrabold text-olive mb-4">{letter}</h2>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {list.map((t) => (
                <div key={t.slug}>
                  <dt>
                    <Link href={`/fakta/${t.slug}`} className="text-lg font-bold text-ink hover:text-olive">
                      {t.term}
                    </Link>
                  </dt>
                  <dd className="text-ink/70 leading-relaxed">{t.short}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          "@id": `${SITE_URL}/fakta#set`,
          name: "Beredskapshyllans faktabas",
          url: `${SITE_URL}/fakta`,
          inLanguage: "sv-SE",
          hasDefinedTerm: terms.map((t) => ({
            "@type": "DefinedTerm",
            name: t.term,
            description: t.short,
            url: `${SITE_URL}/fakta/${t.slug}`,
          })),
        }}
      />
    </Shell>
  );
}
