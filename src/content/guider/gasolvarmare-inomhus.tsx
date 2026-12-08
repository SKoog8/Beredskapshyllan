import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Mängd brandfarlig vätska och gas du får förvara hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/mangd-brandfarlig-vatska-och-gas-du-far-forvara-hemma/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En gasolvärmare för inomhusbruk kan hålla ett rum varmt vid strömavbrott – men den kräver respekt.</strong>{" "}
        Den förbrukar syre, kan bilda kolmonoxid och innebär en brandrisk. Här är vad du ska tänka på innan du köper en,
        och vilka regler som gäller för gasolen.
      </p>

      <h2>Bara värmare som är gjorda för inomhusbruk</h2>
      <p>
        Det finns gasolvärmare för utomhusbruk (terrassvärmare) och för inomhusbruk. Endast de som tillverkaren anger
        är avsedda för inomhusbruk får användas inne. De har ofta säkerhetsfunktioner som:
      </p>
      <ul>
        <li><strong>Syrevakt</strong> som stänger av värmaren om syrehalten i rummet sjunker.</li>
        <li><strong>Tippskydd</strong> som stänger av gasen om värmaren välter.</li>
        <li><strong>Termoelement</strong> som stänger gasen om lågan slocknar.</li>
      </ul>
      <p>Kontrollera att värmaren är CE-märkt och läs bruksanvisningen innan du använder den.</p>

      <h2>Så använder du den säkert</h2>
      <ul>
        <li>Ventilera – öppna ett fönster på glänt, även om det känns fel när det är kallt.</li>
        <li>Lämna den aldrig obevakad och stäng av den innan ni somnar.</li>
        <li>Håll minst det avstånd tillverkaren anger till möbler, gardiner och filtar.</li>
        <li>Använd den inte i små, slutna rum som badrum.</li>
        <li>Sätt upp en batteridriven kolmonoxidvarnare och kontrollera brandvarnaren.</li>
        <li>Byt gasolflaska utomhus eller med god ventilation, och kontrollera slang och regulator.</li>
      </ul>
      <Callout title="Symtom på kolmonoxidförgiftning" tone="brick">
        <p>
          Huvudvärk, yrsel, illamående, trötthet och förvirring. Stäng av värmaren, gå ut i friska luften och ring 112.
          Läs mer om <Link href="/fakta/kolmonoxid">kolmonoxid</Link>.
        </p>
      </Callout>
      <Products ids={["kolmonoxidvarnare"]} />

      <h2>Hur mycket gasol får man ha hemma?</h2>
      <p>
        Enligt Myndigheten för civilt försvar får ett hushåll utan tillstånd hantera högst 60 liter gasol. Det är
        behållarens volym som räknas – en P11-flaska med 11 kilo gasol har en volym på 26 liter, oavsett hur mycket gas
        som finns kvar i den.
      </p>
      <ul>
        <li><strong>Villa och småhus:</strong> högst 30 liter brandfarlig gas inne i bostaden. Resten förvaras till
          exempel i ett förråd eller garage.</li>
        <li><strong>Lägenhet i flerbostadshus med flera våningar:</strong> högst 5 liter inne i lägenheten – en liten
          campingbehållare. En gasolvärmare med P11-flaska är alltså inte tillåten där.</li>
      </ul>

      <h2>Finns det bättre alternativ?</h2>
      <p>
        Det säkraste sättet att hålla värmen är att samla familjen i ett rum, täta och använda sovsäckar och varma
        kläder. Har du en godkänd eldstad är den en bättre reservvärme. Läs mer i guiderna{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link> och{" "}
        <Link href="/guider/braskamin-som-reservvarme">braskamin som reservvärme</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Får man använda gasolvärmare inomhus?",
            a: "Bara en värmare som tillverkaren anger är avsedd för inomhusbruk, med ventilation, under uppsikt och aldrig medan ni sover. Terrassvärmare och andra utomhusvärmare får aldrig användas inne.",
          },
          {
            q: "Hur mycket gasol får man ha i en villa?",
            a: "Utan tillstånd högst 60 liter gasol totalt, räknat som behållarnas volym. Inne i ett småhus högst 30 liter brandfarlig gas. En P11-flaska har en volym på 26 liter.",
          },
          {
            q: "Får man ha gasolvärmare i lägenhet?",
            a: "I en lägenhet i ett flerbostadshus med flera våningar får du bara ha behållare som rymmer högst 5 liter brandfarlig gas, så en värmare med vanlig gasolflaska är inte tillåten.",
          },
        ]}
      />
    </>
  );
}
