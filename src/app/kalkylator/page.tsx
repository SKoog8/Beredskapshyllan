import type { Metadata } from "next";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import Kalkylator from "@/components/Kalkylator";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Beredskapskalkylator – hur mycket vatten och mat behöver ni?",
  description:
    "Räkna ut hur mycket vatten, mat, kontanter och annat ditt hushåll behöver för att klara en vecka eller längre. Bygger på myndigheternas råd.",
  alternates: { canonical: "/kalkylator" },
};

export default function KalkylatorPage() {
  return (
    <Shell>
      <PageIntro eyebrow="Verktyg" title="Beredskapskalkylator">
        <p>
          Fyll i hur många ni är och hur länge ni vill klara er. Kalkylatorn räknar ut vatten, mat, kontanter och de
          viktigaste sakerna – utifrån myndigheternas riktmärken.
        </p>
      </PageIntro>
      <div className="mt-10">
        <Kalkylator />
      </div>
      <div className="max-w-3xl">
        <Faq
          items={[
            {
              q: "Hur räknar kalkylatorn?",
              a: "Vatten räknas som 3–5 liter per person och dygn, enligt Myndigheten för civilt försvar och kommunerna. Kontanter räknas som 1 000 kronor per vuxen enligt Riksbankens riktmärke. Energibehovet är ett ungefärligt medelvärde: 2 200 kcal för vuxna, 1 600 för barn 3–12 år och 1 000 för småbarn.",
            },
            {
              q: "Hur länge ska man kunna klara sig?",
              a: "Minst en vecka, enligt Myndigheten för civilt försvar. Mediciner som skrivs ut av vården bör räcka en månad.",
            },
          ]}
        />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Beredskapskalkylator",
          url: `${SITE_URL}/kalkylator`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Alla",
          inLanguage: "sv-SE",
          offers: { "@type": "Offer", price: "0", priceCurrency: "SEK" },
        }}
      />
    </Shell>
  );
}
