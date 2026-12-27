import type { Metadata } from "next";
import Link from "next/link";
import { ORGANIZATION } from "@/components/ArticlePage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideCard from "@/components/GuideCard";
import JsonLd from "@/components/JsonLd";
import TopicGrid from "@/components/TopicGrid";
import Faq from "@/components/Faq";
import { GUIDES } from "@/lib/guides";
import { TERMS, alphabetical } from "@/lib/fakta";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

const TITLE = "Hemberedskap: guider och checklista | Beredskapshyllan";
export const metadata: Metadata = {
  ...pageMeta({
    title: TITLE,
    description:
      "Lugna, konkreta guider om hemberedskap: vatten, mat, värme, kommunikation och pengar – så att familjen klarar en vecka när samhället slutar fungera.",
    path: "/",
  }),
  title: { absolute: TITLE },
};

// Byggs om en gång per dygn, så att nyårslänken nedan försvinner av sig själv.
export const revalidate = 86400;

/** Länken till fyrverkeriguiden visas 15 december–1 januari. */
function isNewYearSeason() {
  const [month, day] = new Date()
    .toLocaleDateString("sv-SE", { timeZone: "Europe/Stockholm" })
    .split("-")
    .slice(1)
    .map(Number);
  return (month === 12 && day >= 15) || (month === 1 && day === 1);
}

const HOME_LIST: [string, string][] = [
  ["Dricksvatten: 3–5 liter per person och dygn", "/guider/hur-mycket-vatten-behover-man"],
  ["Krismat som inte behöver kyl eller frys", "/guider/krismat-for-en-vecka"],
  ["Värme: sovsäckar, filtar och varma kläder", "/guider/hall-varmen-vid-stromavbrott"],
  ["Radio som fungerar utan el", "/guider/kommunikation-i-kris"],
  ["Ficklampor, batterier och powerbanks", "/guider/stromavbrott-ljus-och-laddning"],
  ["Kontanter: cirka 1 000 kr per vuxen", "/guider/kontanter-hemma"],
  ["Egna mediciner för en månad", "/guider/hemapotek-och-mediciner"],
  ["Nödtoalett och hygienartiklar", "/guider/toalett-utan-vatten"],
];

const HOME_FAQ = [
  {
    q: "Vad är hemberedskap?",
    a: "Hemberedskap betyder att hushållet har det som behövs för att klara sig själv i minst en vecka om el, vatten, värme, betalningar eller varuleveranser slutar fungera.",
  },
  {
    q: "Hur länge ska man kunna klara sig själv?",
    a: "Minst en vecka, enligt Myndigheten för civilt försvar. Receptbelagda mediciner bör räcka en månad.",
  },
  {
    q: "Vad är det viktigaste att ha hemma?",
    a: "Dricksvatten (3–5 liter per person och dygn), mat som inte behöver kyl, sätt att hålla värmen, ljus, en radio som fungerar utan el, kontanter och egna mediciner.",
  },
];

const BASICS = [
  ["3–5 liter", "vatten per person och dygn"],
  ["1 vecka", "utan samhällets hjälp"],
  ["1 000 kr", "i kontanter per vuxen"],
  ["1 månad", "av dina egna mediciner"],
];

export default function Home() {
  const featured = GUIDES.filter((g) => g.featured);
  const someTerms = alphabetical(TERMS).filter((_, i) => i % 3 === 0).slice(0, 10);
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-20 pb-12">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] items-center">
            <div>
              <p className="eyebrow mb-4">Hemberedskap utan panik</p>
              <h1 className="text-[2.6rem] sm:text-6xl font-extrabold leading-[1.02] text-ink">
                <span className="text-olive">Hemberedskap:</span> klara en vecka när el, vatten och affärer slutar
                fungera.
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-ink/70 leading-relaxed max-w-xl">
                Konkreta guider, en checklista och en faktabas om allt du behöver hemma – från vatten och krismat till
                radio, värme och kontanter. Byggt på myndigheternas råd.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/guider/hemberedskap-for-en-vecka" className="btn-olive">
                  Börja här
                </Link>
                <Link href="/min-beredskap" className="btn-ghost">
                  Testa er beredskap
                </Link>
              </div>
            </div>
            <div className="rounded-3xl bg-ink p-7 sm:p-9 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Grunderna i fyra siffror</p>
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6">
                {BASICS.map(([n, label]) => (
                  <div key={label}>
                    <dt className="font-display text-3xl sm:text-4xl font-extrabold text-amber">{n}</dt>
                    <dd className="mt-1 text-white/75 leading-snug">{label}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm text-white/55">
                Källor: Myndigheten för civilt försvar och Riksbanken.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">Välj ett ämne</h2>
          <TopicGrid />
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">Vad är hemberedskap?</h2>
              <div className="mt-5 space-y-4 text-lg text-ink/75 leading-relaxed">
                <p>
                  <strong className="text-ink">Hemberedskap betyder att du har det du och dina närstående behöver
                  hemma för att klara er i minst en vecka</strong> – utan el, vatten i kranen, värme eller möjlighet att
                  handla. Det är Myndigheten för civilt försvars råd till alla hushåll i Sverige.
                </p>
                <p>
                  Ju fler som klarar sig själva, desto mer kan samhällets hjälp gå till dem som behöver den mest. Och det
                  behöver inte vara dyrt: det mesta handlar om vatten, mat från skafferiet, varma kläder, ljus och en
                  radio.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/guider/hemberedskap-for-en-vecka" className="btn-olive">Läs grundguiden</Link>
                <Link href="/guider/krislada" className="btn-ghost">Vad ska finnas i en krislåda?</Link>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-7 sm:p-8">
              <h3 className="text-xl font-extrabold text-ink">Det här behöver ni hemma</h3>
              <ul className="mt-4 grid gap-3 text-ink/80">
                {HOME_LIST.map(([text, href]) => (
                  <li key={href} className="flex gap-3">
                    <span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss text-xs font-bold text-olive">✓</span>
                    <Link href={href} className="hover:text-olive hover:underline">{text}</Link>
                  </li>
                ))}
              </ul>
              <Link href="/checklista" className="mt-5 inline-block font-semibold text-olive hover:underline">
                Hela checklistan för hemberedskap →
              </Link>
            </div>
          </div>
          <div className="max-w-3xl">
            <Faq items={HOME_FAQ} />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">Börja med de här guiderna</h2>
            <Link href="/guider" className="hidden sm:inline text-sm font-semibold text-olive hover:underline">
              Alla guider →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
          {isNewYearSeason() && (
            <p className="mt-6 text-lg text-ink/75">
              Inför nyår:{" "}
              <Link href="/guider/fyrverkerier-pa-nyar" className="font-semibold text-olive underline underline-offset-2">
                regler och råd för fyrverkerier på nyår
              </Link>
            </p>
          )}
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
          <Link href="/min-beredskap" className="group mb-4 block rounded-3xl bg-ink p-7 text-white sm:p-9 transition-transform hover:-translate-y-1">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Min beredskap</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">Hur väl förberedda är ni – och vad saknas?</h2>
            <p className="mt-3 max-w-2xl text-white/75 leading-relaxed">
              Fyll i vad ni har hemma och få en lista över vad ni ska komplettera med, det viktigaste först.
            </p>
            <span className="mt-5 inline-block font-semibold text-amber">
              Testa ert hushåll <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
          <div className="grid gap-4 lg:grid-cols-2">
            <Link href="/checklista" className="group rounded-3xl bg-moss p-7 sm:p-9 transition-transform hover:-translate-y-1">
              <p className="eyebrow">Checklista</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-ink">Bocka av det du redan har</h2>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Över 30 punkter i sju ämnen. Sparas i din webbläsare och går att skriva ut och sätta på kylskåpet.
              </p>
              <span className="mt-5 inline-block font-semibold text-ink">
                Öppna checklistan <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
            <Link href="/kalkylator" className="group rounded-3xl bg-straw p-7 sm:p-9 transition-transform hover:-translate-y-1">
              <p className="eyebrow">Kalkylator</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-ink">Hur mycket behöver just ni?</h2>
              <p className="mt-3 text-ink/70 leading-relaxed">
                Fyll i vuxna, barn och husdjur – få liter vatten, kalorier, kontanter och antal pannlampor.
              </p>
              <span className="mt-5 inline-block font-semibold text-ink">
                Räkna nu <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
          <div className="rounded-3xl bg-white p-7 sm:p-10">
            <p className="eyebrow">Faktabas A–Ö</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-ink">Vad betyder egentligen …?</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {someTerms.map((t) => (
                <li key={t.slug}>
                  <Link href={`/fakta/${t.slug}`} className="inline-block rounded-full bg-canvas px-4 py-2 font-semibold text-ink/80 hover:text-olive">
                    {t.term}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/fakta" className="inline-block rounded-full bg-olive px-4 py-2 font-semibold text-white hover:bg-olive-dark">
                  Alla {TERMS.length} ord →
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: "sv-SE" },
            ORGANIZATION,
          ],
        }}
      />
    </div>
  );
}
