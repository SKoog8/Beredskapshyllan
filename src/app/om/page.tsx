import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import { OWNER_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Om Beredskapshyllan",
  description: "Beredskapshyllan ger lugna, konkreta råd om hemberedskap. Så arbetar vi med fakta och källor, och så finansieras sajten.",
  alternates: { canonical: "/om" },
};

export default function AboutPage() {
  return (
    <ArticlePage title="Om Beredskapshyllan" subtitle="Hemberedskap utan panik – för vanliga hushåll." path="/om">
      <p>
        Beredskapshyllan finns för att göra hemberedskap enkelt. Vi tror inte på skräckscenarier eller dyra
        överlevnadspaket, utan på att vanliga hushåll med lite planering och en hylla i förrådet klarar sig betydligt
        bättre när något händer.
      </p>
      <h2>Så arbetar vi med fakta</h2>
      <p>
        Våra råd bygger i första hand på myndigheternas rekommendationer – framför allt Myndigheten för civilt försvar
        (tidigare MSB), Riksbanken, Livsmedelsverket och krisinformation.se. Varje guide anger sina källor. När
        rekommendationerna ändras uppdaterar vi guiderna och datumet överst.
      </p>
      <p>
        I en verklig kris gäller alltid myndigheternas besked. Lyssna på Sveriges Radio P4 och följ krisinformation.se.
      </p>
      <h2 id="finansiering">Så finansieras sajten</h2>
      <p>
        Sajten är gratis att läsa. Vissa länkar till butiker är affiliatelänkar: köper du något via dem kan vi få en
        liten provision, utan att det kostar dig något extra. Länkarna är märkta så att sökmotorer förstår att de är
        sponsrade. Vi rekommenderar bara sådant vi själva skulle ha hemma, och vi skriver alltid om det är vanlig mat
        eller saker du redan har som räcker.
      </p>
      <p>Som Amazon-partner tjänar Beredskapshyllan pengar på kvalificerande köp.</p>
      {OWNER_NAME && (
        <>
          <h2>Vem står bakom?</h2>
          <p>Beredskapshyllan drivs av {OWNER_NAME}.</p>
        </>
      )}
    </ArticlePage>
  );
}
