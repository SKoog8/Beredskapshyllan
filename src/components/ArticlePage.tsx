import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import GuideCard from "./GuideCard";
import { SITE_NAME, SITE_URL, formatDate, COMPANY_ID, COMPANY_NAME, COMPANY_URL, CONTACT_EMAIL } from "@/lib/site";
import { relatedGuides, type GuideMeta } from "@/lib/guides";
import { topic as findTopic } from "@/lib/topics";
import { termsForGuide } from "@/lib/fakta";

export interface Source {
  name: string;
  url: string;
}

interface Props {
  title: string;
  subtitle: string;
  path: string;
  /** Sätts för guider: ger brödsmulor, datum, källor, fler guider och artikelmärkning för sökmotorer. */
  guide?: GuideMeta;
  sources?: Source[];
  children: React.ReactNode;
}

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: CONTACT_EMAIL,
  parentOrganization: { "@type": "Organization", "@id": COMPANY_ID, name: COMPANY_NAME, url: COMPANY_URL },
};

// Gemensam ram för guider och informationssidor.
export default function ArticlePage({ title, subtitle, path, guide, sources, children }: Props) {
  const t = guide ? findTopic(guide.topic) : undefined;
  const terms = guide ? termsForGuide(guide.slug) : [];
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-8 sm:pt-14 pb-4">
        {guide && t && (
          <nav aria-label="Brödsmulor" className="text-sm text-ink/60 mb-6">
            <Link href="/" className="hover:text-ink">Start</Link>
            <span className="mx-2">/</span>
            <Link href={`/amnen/${t.slug}`} className="hover:text-ink">{t.name}</Link>
          </nav>
        )}
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.08] text-ink">
          {/* Mjukt bindestreck: orden är för breda för smala mobiler */}
          {title.replace(/(brandskydds|beredskaps|mönstrings|kolmonoxid|försvars|bostadsrätts|funktions|avbrotts|krisberedskaps|informations|trygghets)(kontroll|lager|pärm|underlag|varnare|organisation|förening|nedsättning|ersättning|ansvar|punkt|hyllan)/gi, "$1\u00AD$2")}
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-ink/70 leading-relaxed">{subtitle}</p>
        {guide && (
          <p className="mt-6 text-sm text-ink/60">
            Uppdaterad <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> · {guide.minutes} min läsning
          </p>
        )}
      </div>
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8">
        <article className="article">
          {children}
          {guide && guide.slug !== "hemberedskap-for-en-vecka" && (
            <p className="no-print not-prose mt-12 rounded-2xl bg-moss px-5 py-4 text-ink/80">
              <strong className="text-ink">Ny på hemberedskap?</strong> Börja med grundguiden{" "}
              <Link href="/guider/hemberedskap-for-en-vecka" className="font-semibold text-olive underline underline-offset-2">
                hemberedskap för en vecka
              </Link>{" "}
              eller bocka av <Link href="/checklista" className="font-semibold text-olive underline underline-offset-2">checklistan</Link>.
            </p>
          )}
          {sources && sources.length > 0 && (
            <section className="not-prose mt-14 border-t border-canvas-dark pt-6">
              <h2 className="text-lg font-bold text-ink mb-2">Källor</h2>
              <ul className="space-y-1 text-[0.95rem] text-ink/70">
                {sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener" className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {terms.length > 0 && (
            <section className="not-prose mt-10">
              <h2 className="text-lg font-bold text-ink mb-3">Ord i faktabasen</h2>
              <ul className="flex flex-wrap gap-2">
                {terms.map((term) => (
                  <li key={term.slug}>
                    <Link
                      href={`/fakta/${term.slug}`}
                      className="inline-block rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink/80 hover:text-olive"
                    >
                      {term.term}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      {guide && (
        <>
          <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-6">Läs vidare</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedGuides(guide.slug).map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </section>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Article",
                  headline: title,
                  description: subtitle,
                  image: `${SITE_URL}${path}/opengraph-image`,
                  datePublished: guide.published,
                  dateModified: guide.updated,
                  inLanguage: "sv-SE",
                  mainEntityOfPage: `${SITE_URL}${path}`,
                  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
                  ...(t ? { articleSection: t.name, about: [t.name, ...terms.map((term) => term.term)] } : {}),
                  timeRequired: `PT${guide.minutes}M`,
                  author: { "@id": `${SITE_URL}/#organization` },
                  publisher: ORGANIZATION,
                  ...(sources?.length ? { citation: sources.map((s) => s.url) } : {}),
                },
                ORGANIZATION,
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
                    { "@type": "ListItem", position: 2, name: t?.name, item: `${SITE_URL}/amnen/${t?.slug}` },
                    { "@type": "ListItem", position: 3, name: title, item: `${SITE_URL}${path}` },
                  ],
                },
              ],
            }}
          />
        </>
      )}
      <Footer />
    </div>
  );
}
