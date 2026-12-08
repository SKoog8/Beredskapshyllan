import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import GuideCard from "@/components/GuideCard";
import { guidesIn } from "@/lib/guides";
import { TOPICS } from "@/lib/topics";

export const metadata: Metadata = {
  title: "Alla guider om hemberedskap",
  description:
    "Alla våra guider om hemberedskap, sorterade efter ämne: vatten, mat, värme, kommunikation, pengar, ström och hygien.",
  alternates: { canonical: "/guider" },
};

export default function GuidesPage() {
  return (
    <Shell>
      <PageIntro eyebrow="Guider" title="Alla guider om hemberedskap">
        <p>Sorterade efter ämne. Ny här? Börja med grunderna och ta sedan ett ämne i taget.</p>
      </PageIntro>
      {TOPICS.filter((t) => guidesIn(t.slug).length > 0).map((t) => (
        <section key={t.slug} className="mt-14">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">{t.name}</h2>
            <Link href={`/amnen/${t.slug}`} className="text-sm font-semibold text-olive hover:underline">
              Allt om {t.name.toLowerCase()} →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guidesIn(t.slug).map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      ))}
    </Shell>
  );
}
