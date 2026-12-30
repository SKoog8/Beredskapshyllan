import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
  { name: "Riksbanken: Rekommendationer till allmänheten om betalningar", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/" },
  { name: "Krisinformation.se: Så låter de olika varningssignalerna", url: "https://www.krisinformation.se/detta-gor-samhallet/vma-sa-varnas-allmanheten/sa-later-de-olika-varningssignalerna/" },
  { name: "Giftinformationscentralen: Kolmonoxid", url: "https://giftinformation.se/sv/allmanhet/sok-forgiftningsmedel/kemiska-produkter/kolmonoxid/" },
];

// Allt utom själva listan döljs vid utskrift, och måtten dras ihop så att listan ryms på en A4-sida.
const PRINT_CSS = `@media print {
  nav, article > section, main ~ section, h1 + p { display: none !important; }
  h1 { font-size: 24px !important; }
  div:has(> h1) { padding-top: 0 !important; padding-bottom: 0 !important; }
  main { padding-top: 0 !important; padding-bottom: 0 !important; }
  .article { font-size: 14px !important; }
  .article h2 { font-size: 18px !important; margin: 14px 0 6px !important; }
  .article ul { margin-bottom: 0 !important; }
  .article li { margin-top: 3px !important; }
  .article td { padding: 11px 8px !important; border: 1px solid #999 !important; }
  .article table { margin-bottom: 8px !important; border-radius: 0 !important; }
}`;

export default function Content() {
  return (
    <>
      <style>{PRINT_CSS}</style>
      <p className="no-print !text-xl !text-ink">
        <strong>En beredskapslista är ett papper med det viktigaste för att klara minst en vecka hemma: vad ni ska ha, vem
        ni ska ringa och var ni får information.</strong> Den ska gå att läsa när strömmen är borta och mobilen är
        urladdad. Skriv ut listan här nedanför, fyll i era uppgifter och häng den där alla hittar den.
      </p>

      <h2>Det här ska ni ha hemma</h2>
      <ul className="!list-none !pl-0">
        <li>☐ <strong>Vatten:</strong> 3–5 liter per vuxen och dygn, alltså 21–35 liter för en vecka</li>
        <li>☐ <strong>Mat</strong> för en vecka som klarar sig utan kyl och frys</li>
        <li>☐ <strong>Stormkök</strong> med bränsle och tändstickor, helst för användning utomhus</li>
        <li>☐ <strong>Värme:</strong> sovsäckar, filtar och varma kläder</li>
        <li>☐ <strong>Radio</strong> som går på batterier, vev eller solceller</li>
        <li>☐ <strong>Ljus och laddning:</strong> ficklampor, extra batterier och laddade powerbanks</li>
        <li>☐ <strong>Kontanter:</strong> cirka 1 000 kronor per vuxen i olika valörer</li>
        <li>☐ <strong>Medicin:</strong> receptbelagd långtidsmedicin för en månad, och ett husapotek</li>
        <li>☐ <strong>Hygien:</strong> våtservetter, handsprit, blöjor och mensskydd</li>
      </ul>

      <h2>Hit vänder ni er</h2>
      <ul>
        <li><strong>112</strong> vid akut fara. Fungerar inte telefonen: gå till närmaste brandstation.</li>
        <li><strong>113 13</strong> för information om stora olyckor och kriser</li>
        <li><strong>Sveriges Radio P4</strong> för nyheter och viktiga meddelanden</li>
        <li><strong>Vid VMA-signal:</strong> gå in, stäng fönster, dörrar och ventilation, och lyssna på P4</li>
      </ul>

      <h2>Fyll i själva</h2>
      <table>
        <tbody>
          <tr><td className="w-1/2">P4:s frekvens här</td><td></td></tr>
          <tr><td>Familj och anhöriga</td><td></td></tr>
          <tr><td>Grannar</td><td></td></tr>
          <tr><td>Kommunen och närmaste trygghetspunkt</td><td></td></tr>
          <tr><td>Vården</td><td></td></tr>
          <tr><td>Elbolaget</td><td></td></tr>
          <tr><td>Vår mötesplats</td><td></td></tr>
          <tr><td>Här finns vatten, radio och lampor</td><td></td></tr>
        </tbody>
      </table>
      <p className="hidden print:block !text-xs !mb-0">
        Källor: Myndigheten för civilt försvar, Riksbanken och krisinformation.se, december 2026. beredskapshyllan.se
      </p>

      <div className="no-print">
        <h2>Hur skriver man ut beredskapslistan?</h2>
        <p>
          Använd webbläsarens egen utskrift: Ctrl + P på en pc, Cmd + P på en Mac. I mobilen brukar valet finnas i
          delningsmenyn eller webbläsarens meny. Listan kommer med på utskriften, men inte den förklarande texten. Den är gjord för att rymmas på en A4-sida. Har
          du ingen skrivare går det lika bra att skriva av den för hand.
        </p>
        <p>
          Gör gärna två exemplar. Sätt ett på insidan av en skåpdörr och lägg ett
          i <Link href="/guider/krislada">krislådan</Link>. Skriv inte pinkoder eller lösenord på ett papper som hänger framme.
        </p>

        <h2>Vad är viktigast på listan?</h2>
        <p>
          Vatten går före mat. Brist på vatten är mycket allvarligare än brist på mat, enligt Myndigheten för civilt försvar
          (MCF, tidigare MSB). Har du inte möjlighet att ordna allt för en vecka är myndighetens råd att göra vad du kan
          och börja med några enkla saker:
        </p>
        <ol>
          <li>Skaffa en billig radio som går på batteri.</li>
          <li>Ha lite extra hemma av mat som ni brukar äta och som håller länge utan kyla.</li>
          <li>Skriv upp de viktigaste telefonnumren.</li>
          <li>Fyll några flaskor eller dunkar med vatten.</li>
          <li>Hör efter om du kan hämta ut receptbelagd medicin så att den räcker en månad.</li>
          <li>Lär känna grannarna. Då är det lättare att samarbeta och dela på saker.</li>
        </ol>
        <p>
          Rådet om medicin gäller inte alla läkemedel. Fråga vården eller apoteket om du är osäker, och läs mer
          om <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
        </p>

        <Callout title="Säkerhet när ni lagar mat och värmer" tone="brick">
          <p>
            Använd aldrig grill inomhus, och helst stormköket utomhus. Allt som brinner kan bilda kolmonoxid, en giftig gas
            som varken syns eller luktar. Läs om <Link href="/guider/laga-mat-utan-el">att laga mat utan el</Link> och{" "}
            <Link href="/guider/hall-varmen-vid-stromavbrott">att hålla värmen</Link> innan ni behöver göra det.
          </p>
        </Callout>
      <Products ids={["batteriradio", "vattendunk"]} />

        <h2>Vad ska du fylla i på listan?</h2>
        <p>
          Fyll i det som bara gäller er och som du annars skulle leta upp i mobilen. MCF föreslår nummer till familj,
          anhöriga, grannar, sjukhus, kommun, räddningstjänst och elleverantör.
        </p>
        <ul>
          <li>
            <strong>P4:s frekvens:</strong> P4 är <Link href="/fakta/p4-beredskapskanal">beredskapskanal</Link> och
            fortsätter att sända vid kris och krig. Leta upp kanalen på er radio och anteckna var den ligger.
          </li>
          <li>
            <strong>Trygghetspunkt:</strong> en bemannad plats där kommunen kan erbjuda information, värme, dricksvatten och
            laddning av mobilen. Hör med kommunen om det finns någon nära er.
          </li>
          <li>
            <strong>Mötesplats:</strong> bestäm var ni ses om ni inte når varandra. Guiden
            om <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link> hjälper er vidare.
          </li>
        </ul>
        <p>
          Fler nummer, och när du ska ringa vilket, finns i guiden
          om <Link href="/guider/viktiga-telefonnummer">viktiga telefonnummer</Link>.
        </p>

        <h2>Vad är skillnaden mot en checklista?</h2>
        <p>
          Beredskapslistan är kortversionen som ska hänga framme. När du handlar och går igenom förrådet är{" "}
          <Link href="/checklista">checklistan för hemberedskap</Link> bättre. Den har fler punkter, och du kan bocka av dem
          direkt på sidan. I <Link href="/kalkylator">kalkylatorn</Link> räknar du ut mängderna för just ert hushåll.
        </p>

        <h2>Hur ofta ska listan uppdateras?</h2>
        <p>
          Gå igenom den när något ändras: ett nytt telefonnummer, en flytt, en ny medicin eller ett nytt husdjur. Välj också en
          fast dag om året, och kontrollera då vatten, mat och batterier samtidigt. Skriv datumet på pappret så ser ni hur
          gammalt det är.
        </p>

        <Faq
          items={[
            {
              q: "Vad ska stå på en beredskapslista?",
              a: "Det ni ska ha hemma för minst en vecka: vatten, mat, värme, radio, ljus, kontanter, medicin och hygienartiklar. Skriv också upp viktiga telefonnummer, P4:s frekvens och er mötesplats.",
            },
            {
              q: "Hur mycket vatten ska jag skriva upp?",
              a: "Myndigheten för civilt försvar räknar med 3–5 liter per vuxen och dygn. För en vecka blir det 21–35 liter per vuxen. Har ni husdjur behöver även de vatten.",
            },
            {
              q: "Varför ska listan finnas på papper?",
              a: "Mobilnät och internet kan sluta fungera i en kris, och mobilen kan ladda ur. Ett papper går alltid att läsa.",
            },
          ]}
        />
      </div>
    </>
  );
}
