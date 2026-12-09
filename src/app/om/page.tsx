import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import KvittraLogo from "@/components/KvittraLogo";
import { COMPANY_NAME, COMPANY_URL, CONTACT_EMAIL, CONTACT_URL, OWNER_NAME } from "@/lib/site";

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
      <h2 id="om-oss">Vem står bakom?</h2>
      <a
        href={COMPANY_URL}
        className="not-prose my-6 flex flex-col gap-3 rounded-3xl bg-[#16120f] p-6 no-underline sm:flex-row sm:items-center sm:gap-6 sm:p-7"
        aria-label={`${COMPANY_NAME} – till kvittramedia.se`}
      >
        <KvittraLogo className="h-10 w-auto" />
        <span className="text-[0.95rem] leading-relaxed text-white/70 sm:border-l sm:border-white/15 sm:pl-6">
          Ett litet, oberoende svenskt mediehus bakom konsument- och guidesajter.{" "}
          <span className="font-semibold text-[#E08A5A]">kvittramedia.se →</span>
        </span>
      </a>
      <p>
        Beredskapshyllan ges ut av <a href={COMPANY_URL}>{COMPANY_NAME}</a>{OWNER_NAME ? <>, och drivs av {OWNER_NAME}</> : null}. Sajten finansieras genom
        provision från märkta annonslänkar – aldrig genom att du som läser betalar.
      </p>
      <h2 id="kontakt">Kontakt</h2>
      <p>
        Har du hittat ett fel, en uppgift som har ändrats eller vill du föreslå ett samarbete? Hör av dig
        {CONTACT_EMAIL ? (
          <>
            {" "}på <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> eller via{" "}
          </>
        ) : (
          " via "
        )}
        <a href={CONTACT_URL}>kontaktformuläret hos {COMPANY_NAME}</a>. Vi kan inte svara på frågor om enskilda
        nödsituationer – ring 112 vid fara för liv och 113 13 för information om allvarliga händelser.
      </p>
    </ArticlePage>
  );
}
