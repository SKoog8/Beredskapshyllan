import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Giftinformationscentralen: Elda säkert – se upp för kolmonoxidförgiftning", url: "https://giftinformation.se/sv/nyheter/elda-sakert--se-upp-for-kolmonoxidforgiftning" },
  { name: "Giftinformationscentralen: Kolmonoxid", url: "https://giftinformation.se/sv/allmanhet/sok-forgiftningsmedel/kemiska-produkter/kolmonoxid/" },
  { name: "Myndigheten för civilt försvar: Brandsäkerhet vid kris och krig", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandsakerhet-vid-kris-och-krig/" },
  { name: "Myndigheten för civilt försvar: Gasol i hemmet och på fritiden", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/gasol-hemma/" },
  { name: "Careium: Användarhandbok CO-detektor i10 (pdf)", url: "https://www.careium.com/app/uploads/sites/3/2025/05/co-detektor-i10-anvandarhandbok-v10-careium-sv.pdf" },
  { name: "Housegard: Bruksanvisning kolmonoxidvarnare CA108 (pdf)", url: "https://shop.anticimex.com/pub_docs/files/604024-Manual-Housegard-CA108-Global.pdf" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En kolmonoxidvarnare är ett larm som mäter halten kolmonoxid i luften, och den behövs hemma hos dig som
        eldar eller använder gasol inomhus.</strong> Gasen har varken färg, lukt eller smak, så du märker den inte själv.
        Giftinformationscentralen kallar varnaren ett effektivt skydd och råder dig att placera den nära platsen där du
        eldar. Exakt höjd och avstånd står i bruksanvisningen för din modell.
      </p>

      <h2>När behövs en kolmonoxidvarnare?</h2>
      <p>
        <Link href="/fakta/kolmonoxid">Kolmonoxid</Link> bildas när något brinner långsamt och ofullständigt. Skaffa en
        varnare om du har, eller vid ett strömavbrott tänker använda, något av det här:
      </p>
      <ul>
        <li>kamin, öppen spis eller vedspis</li>
        <li>gasolvärmare som tillverkaren anger är avsedd för inomhusbruk</li>
        <li>gasolspis eller annan utrustning som bränner bränsle inne i bostaden.</li>
      </ul>
      <p>
        Myndigheten för civilt försvar (MCF) skriver att du gärna ska installera en kolmonoxidvarnare om du behöver
        använda kamin, gasolvärmare eller andra reservlösningar för värmen. Har du bara el eller fjärrvärme och aldrig
        eldar inne är behovet mindre.
      </p>

      <Callout title="Varnaren gör inte farliga saker säkra" tone="brick">
        <p>
          Använd aldrig grill inomhus, varken för värme eller matlagning, och ta inte in en kolgrill som nyligen har
          använts. Värmare för utomhusbruk ska inte användas inne, och ett{" "}
          <Link href="/guider/elverk-for-villan">elverk</Link> ska alltid stå utomhus, en bit från fönster och ventiler.
          Det gäller även om du har en varnare.
        </p>
      </Callout>

      <h2>Var ska kolmonoxidvarnaren sitta?</h2>
      <p>
        Det finns ingen placering som passar alla modeller. Så här skriver två tillverkare i sina bruksanvisningar:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Fråga</th>
              <th>Careium i10</th>
              <th>Housegard CA108</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vilka rum?</td>
              <td>Helst varje rum där något förbränns, och helst varje sovrum</td>
              <td>Nära sovplatserna, minst en per våning och helst i varje rum där något förbränns</td>
            </tr>
            <tr>
              <td>Avstånd till källan</td>
              <td>1–3 meter i sidled</td>
              <td>1–3 meter</td>
            </tr>
            <tr>
              <td>Höjd på vägg</td>
              <td>Nära taket och högre än dörrar och fönster, men minst 15 cm från taket</td>
              <td>Minst 1,8 meter över golvet</td>
            </tr>
            <tr>
              <td>Sovrum utan eldstad</td>
              <td>Ungefär i höjd med huvudet när du ligger i sängen</td>
              <td>Inget särskilt råd om höjden, men larmet ska höras i sovrummet</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Har du bara en varnare: börja med rummet där du eldar, och kontrollera att larmet hörs där ni sover. Undvik
        platser bakom gardiner och möbler, intill fönster, fläktar och ventiler, nära spisen eller ovanför diskhon och
        i fuktiga utrymmen som badrum.
      </p>

      <h2>Vad ska man tänka på när man köper?</h2>
      <ul>
        <li><strong>Standarden EN 50291.</strong> MCF nämner den som ett bra exempel på vad en kolmonoxidvarnare ska
          uppfylla.</li>
        <li><strong>Batteridrift,</strong> så att den fungerar även när strömmen är borta.</li>
        <li><strong>Rätt sorts varnare.</strong> En <Link href="/guider/brandvarnare">brandvarnare</Link> reagerar på rök
          och en gasolvarnare på läckande gasol. Ingen av dem ersätter en kolmonoxidvarnare, om det inte uttryckligen är
          en kombinerad modell.</li>
        <li><strong>Temperatur.</strong> Ska den sitta i ett fritidshus som står kallt på vintern? Kontrollera vilka
          temperaturer den klarar.</li>
      </ul>
      <Products ids={["kolmonoxidvarnare"]} />

      <h2>Testa och byt i tid</h2>
      <p>
        Giftinformationscentralens råd är att testa varnaren minst en gång i månaden och byta batterier regelbundet.
        Anger tillverkaren ett tätare intervall följer du det. Använd testknappen – försök aldrig prova varnaren med
        riktig kolmonoxid.
      </p>
      <p>
        Själva varnaren åldras också. De två modellerna i tabellen har en angiven livslängd eller batteritid på 10 år,
        och signalerar när det är dags att byta. Skriv gärna inköpsåret på baksidan och lär dig skillnaden mellan
        larmet och signalen för svagt batteri.
      </p>

      <h2>Vad gör du om kolmonoxidvarnaren larmar?</h2>
      <ol>
        <li><strong>Ta larmet på allvar</strong> och få ut alla i friska luften direkt.</li>
        <li><strong>Öppna fönster och dörrar och stäng av värmaren eller spisen,</strong> men bara om det går på vägen ut
          utan att du dröjer dig kvar.</li>
        <li><strong>Ring 112</strong> om någon kräks, har kraftig huvudvärk, är förvirrad eller medvetslös, eller om du är
          osäker på om alla är ute.</li>
        <li><strong>Gå inte in igen</strong> förrän det är ordentligt vädrat och larmet har tystnat. Har räddningstjänsten
          kommit: vänta på deras besked.</li>
        <li><strong>Elda inte igen</strong> förrän en fackman, till exempel en sotare, har hittat orsaken.</li>
      </ol>
      <Callout title="Symtom på kolmonoxidförgiftning" tone="straw">
        <p>
          De första tecknen är ofta huvudvärk och illamående. Yrsel, trötthet och hjärtklappning är också vanligt. Gå ut
          direkt, även om varnaren är tyst, och kontakta vården. Giftinformationscentralen svarar dygnet runt på
          010-456 67 00 i mindre akuta fall. Vid akuta fall ringer du 112 och begär Giftinformation.
        </p>
      </Callout>

      <h2>Förebygg innan det larmar</h2>
      <p>
        Se till att ventilationen är god, att spjället är öppet och att skorstenen fungerar. Elda bara med torr ved och
        lämna aldrig värmekällan utan uppsikt. Läs mer i guiderna om{" "}
        <Link href="/guider/braskamin-som-reservvarme">braskamin som reservvärme</Link> och{" "}
        <Link href="/guider/gasolvarmare-inomhus">gasolvärmare inomhus</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Räcker det med en brandvarnare mot kolmonoxid?",
            a: "Nej. En vanlig brandvarnare reagerar på rök, inte på kolmonoxid. Eldar du eller använder gasol inomhus behöver du både brandvarnare och kolmonoxidvarnare, eller en modell som är gjord för båda.",
          },
          {
            q: "Ska kolmonoxidvarnaren sitta högt eller lågt?",
            a: "Följ bruksanvisningen. I rum med eldstad anger de tillverkare vi har läst en hög placering, 1–3 meter från källan. I ett sovrum utan eldstad kan den sitta lägre, ungefär i höjd med huvudet när du ligger ner.",
          },
          {
            q: "Hur ofta ska man testa en kolmonoxidvarnare?",
            a: "Minst en gång i månaden enligt Giftinformationscentralen. En del tillverkare vill att du testar oftare, till exempel varje vecka. Följ i så fall det.",
          },
        ]}
      />
    </>
  );
}
