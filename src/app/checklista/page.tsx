import Link from "next/link";
import Shell from "@/components/Shell";
import PageIntro from "@/components/PageIntro";
import Checklist, { type ShopLink } from "@/components/Checklist";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { CHECKLIST } from "@/lib/checklista";
import { buyLink, product } from "@/lib/products";
import { SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Checklista för hemberedskap – skriv ut",
  description:
    "Checklista för hemberedskap enligt myndigheternas råd: vatten, mat, värme, radio, ljus, kontanter, mediciner och hygien. Bocka av och skriv ut listan.",
  path: "/checklista",
});

// Länkarna tas fram här, så att hela produktlistan inte behöver laddas i webbläsaren.
const SHOP_LINKS: Record<string, ShopLink[]> = Object.fromEntries(
  CHECKLIST.flatMap((g) => g.items)
    .filter((item) => item.products)
    .map((item) => [
      item.id,
      item.products!.map(({ id, label }) => {
        const { url, sponsored } = buyLink(product(id));
        return { label, url, sponsored };
      }),
    ])
);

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
        <Checklist shopLinks={SHOP_LINKS} />
      </div>
      <div className="no-print article mt-16 max-w-3xl">
        <h2>Vad ska man ha hemma vid en kris?</h2>
        <p>
          Myndigheten för civilt försvar råder alla hushåll att kunna klara sig själva i minst en vecka. Grunderna är
          vatten (3–5 liter per person och dygn), mat som inte behöver kyl eller frys, ett sätt att laga mat utan el,
          sovsäckar och varma kläder, ficklampor och batterier, en radio som fungerar utan el, kontanter, egna mediciner
          och hygienartiklar. Checklistan ovan bygger på de råden.
        </p>
        <p>
          Mer om varje del finns i guiderna om <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en
          vecka</Link>, <Link href="/guider/krislada">vad som ska finnas i en krislåda</Link>,{" "}
          <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link> och{" "}
          <Link href="/guider/ficklampa-eller-lykta">ficklampa eller lykta vid strömavbrott</Link>.
        </p>
        <h2>Så använder du checklistan</h2>
        <ul>
          <li>Bocka av det ni redan har. Bockarna sparas i din webbläsare, så du kan fortsätta en annan dag.</li>
          <li>
            Skriv ut listan och sätt den på kylskåpet eller i förrådet. Gå igenom den ett par gånger om året, till
            exempel under Beredskapsveckan på hösten.
            Vill du ha en kortare variant med plats för telefonnummer? Skriv ut{" "}
            <Link href="/guider/beredskapslista">beredskapslistan på en sida</Link>.
          </li>
          <li>
            Vill du veta mängderna för just er familj? Använd <Link href="/min-beredskap">Min beredskap</Link> eller{" "}
            <Link href="/kalkylator">beredskapskalkylatorn</Link>.
          </li>
        </ul>
        <Faq
          items={[
            {
              q: "Vad ska man ha hemma för att klara en vecka?",
              a: "Dricksvatten, mat som klarar rumstemperatur, värme (sovsäckar, filtar, varma kläder), ljus och batterier, en radio som fungerar utan el, kontanter, mediciner för en månad och det som behövs för toalett och hygien utan vatten.",
            },
            {
              q: "Kan man skriva ut checklistan?",
              a: "Ja. Tryck på Skriv ut överst på sidan, så blir det en ren lista utan menyer och knappar.",
            },
            {
              q: "Vem står bakom råden?",
              a: "Checklistan bygger på råd från Myndigheten för civilt försvar, krisinformation.se, Livsmedelsverket och Riksbanken.",
            },
          ]}
        />
        <p className="text-sm text-ink/60">
          Källor:{" "}
          <a href="https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/">
            Myndigheten för civilt försvar – Grunder i hemberedskap
          </a>
          ,{" "}
          <a href="https://www.krisinformation.se/din-beredskap/hemberedskap/">Krisinformation.se – Hemberedskap</a>.
        </p>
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
