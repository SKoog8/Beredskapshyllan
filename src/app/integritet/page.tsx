import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Integritet och kakor",
  description: "Så hanterar Beredskapshyllan personuppgifter, besöksstatistik och kakor.",
  alternates: { canonical: "/integritet" },
};

export default function PrivacyPage() {
  return (
    <ArticlePage title="Integritet och kakor" subtitle="Kort sagt: vi samlar in så lite som möjligt." path="/integritet">
      <h2>Besöksstatistik</h2>
      <p>
        Vi använder Vercel Analytics för att se hur många som besöker sidorna. Verktyget använder inga kakor och sparar
        inga uppgifter som kan identifiera dig.
      </p>
      <h2>Checklistan</h2>
      <p>
        Det du bockar av i checklistan sparas bara i din egen webbläsare (localStorage). Det skickas aldrig till oss.
      </p>
      <h2>Länkar till butiker</h2>
      <p>
        När du klickar på en länk till en butik lämnar du Beredskapshyllan. Butiken eller affiliatenätverket kan då
        använda kakor för att registrera att du kom från oss. Läs butikens egen integritetspolicy för mer information.
      </p>
    </ArticlePage>
  );
}
