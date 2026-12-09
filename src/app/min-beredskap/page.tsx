import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import MinBeredskap from "@/components/MinBeredskap";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Min beredskap – testa hur väl förberett ert hushåll är",
  description:
    "Fyll i vad ni har hemma och se direkt vad som saknas för att klara en vecka: vatten, mat, värme, radio, kontanter och mediciner – viktigast först.",
  alternates: { canonical: "/min-beredskap" },
};

export default function MinBeredskapPage() {
  return (
    <Shell>
      <PageIntro eyebrow="Verktyg" title="Min beredskap">
        <p>
          Fyll i vilka ni är och vad ni redan har hemma. Du får direkt se hur långt ni har kommit och en lista över vad
          ni behöver komplettera med – det viktigaste först. Svaren sparas bara i din webbläsare.
        </p>
      </PageIntro>
      <div className="mt-10">
        <MinBeredskap />
      </div>
      <div className="max-w-3xl">
        <Faq
          items={[
            {
              q: "Hur räknas resultatet ut?",
              a: "Varje sak vägs efter hur viktig den är. Vatten, mat, värme, radio, ljus och egna mediciner väger tyngst, sådant som kort från två kortnätverk eller en krisväska väger lättast. Mängderna bygger på myndigheternas riktmärken: 3–5 liter vatten per person och dygn, cirka 1 000 kronor i kontanter per vuxen och receptbelagda mediciner för en månad.",
            },
            {
              q: "Sparas det jag fyller i någonstans?",
              a: "Bara i din egen webbläsare, så att du kan fortsätta senare. Inget skickas till oss eller någon annan. Tryck på Börja om för att rensa allt.",
            },
            {
              q: "Måste man köpa allt på listan?",
              a: "Nej. Mycket finns redan hemma – det handlar ofta om att samla ihop det och fylla på skafferiet lite i taget. Börja med det som står som Gör först.",
            },
          ]}
        />
        <p className="mt-8 text-ink/70">
          Vill du hellre bocka av en lista? Använd <Link href="/checklista" className="font-semibold text-olive underline">checklistan</Link>,
          eller räkna fram mängderna i <Link href="/kalkylator" className="font-semibold text-olive underline">beredskapskalkylatorn</Link>.
        </p>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Min beredskap",
          url: `${SITE_URL}/min-beredskap`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Alla",
          inLanguage: "sv-SE",
          offers: { "@type": "Offer", price: "0", priceCurrency: "SEK" },
        }}
      />
    </Shell>
  );
}
