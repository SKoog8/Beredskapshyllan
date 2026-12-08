import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import Checklist from "@/components/Checklist";
import JsonLd from "@/components/JsonLd";
import { CHECKLIST } from "@/lib/checklista";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checklista för hemberedskap – bocka av och skriv ut",
  description:
    "Interaktiv checklista för hemberedskap: vatten, mat, värme, radio, ljus, kontanter, mediciner och hygien. Bocka av det du har och skriv ut listan.",
  alternates: { canonical: "/checklista" },
};

export default function ChecklistPage() {
  return (
    <Shell>
      <PageIntro eyebrow="Checklista" title="Checklista för hemberedskap">
        <p>
          Allt ett hushåll behöver för att klara en vecka, enligt myndigheternas råd. Bocka av det du har – listan sparas
          i din webbläsare. Vill du veta mängderna för just er familj, använd{" "}
          <Link href="/kalkylator" className="font-semibold text-olive underline underline-offset-2">
            beredskapskalkylatorn
          </Link>
          .
        </p>
      </PageIntro>
      <div className="mt-6">
        <Checklist />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Checklista för hemberedskap",
          url: `${SITE_URL}/checklista`,
          itemListElement: CHECKLIST.flatMap((g) => g.items).map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.note ? `${item.text} (${item.note})` : item.text,
          })),
        }}
      />
    </Shell>
  );
}
