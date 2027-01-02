import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Riksbanken: Offlinebetalningar", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/offlinebetalningar/" },
  { name: "Riksbanken: Offlinebetalningar med kort – nu utökas möjligheterna (1 juli 2026)", url: "https://www.riksbank.se/sv/press-och-publicerat/nyheter-och-pressmeddelanden/pressmeddelanden/2026/offlinebetalningar-med-kort---nu-utokas-mojligheterna/" },
  { name: "Riksbanken: Utökade möjligheter att genomföra kortbetalningar offline i Sverige (pm, oktober 2025)", url: "https://www.riksbank.se/globalassets/media/nyheter--pressmeddelanden/pressmeddelanden/2025/251003/pm---utokade-mojligheter-att-genomfora-kortbetalningar-offline-i-sverige.pdf" },
  { name: "Riksbanken: Rekommendationer till allmänheten om betalningar", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/" },
  { name: "Riksbanken: Möjligheten att betala offline bör utökas (Betalningsrapporten 2026)", url: "https://www.riksbank.se/sv/betalningar--kontanter/sa-betalar-svenskarna/betalningsrapport-2026/riksbankens-policyrekommendationer/mojligheten-att-betala-offline-bor-utokas/" },
  { name: "Riksbanken: Samverkan gör betalningssystemet motståndskraftigt (Betalningsrapporten 2026)", url: "https://www.riksbank.se/sv/betalningar--kontanter/sa-betalar-svenskarna/betalningsrapport-2026/hur-sakra-effektiva-och-tillgangliga-ar-betalningar/samverkan-gor-betalningssystemet-motstandskraftigt/" },
  { name: "Myndigheten för civilt försvar: Betalningar och kontanter i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/betalningar-och-kontanter-i-kris/" },
  { name: "Finansinspektionen: Rusta plånboken för kris och krig", url: "https://www.fi.se/sv/for-konsumenter/betala/rusta-planboken-for-kris-och-krig/" },
  { name: "Handelsbanken: Bankkort och kreditkort", url: "https://www.handelsbanken.se/sv/privat/vardagstjanster/bankkort-och-kreditkort" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ja, du kan ofta betala med kort även när internet ligger nere, men bara med det fysiska kortet och
        pinkoden.</strong> Sedan den 1 juli 2026 finns utökade möjligheter att köpa mat, läkemedel och drivmedel på det
        sättet, enligt Riksbanken. Att blippa fungerar inte offline. Det finns också gränser för hur mycket du kan handla
        för, så du behöver fler sätt att betala.
      </p>

      <h2>Hur betalar man med kort utan internet?</h2>
      <p>
        Sätt in kortet i terminalen och slå din pinkod. Om kortet har offlinefunktion kan chipet självt godkänna köpet, upp
        till en viss beloppsgräns, utan kontakt med banken. Så här går det till, enligt Riksbanken:
      </p>
      <ol>
        <li>Terminalen försöker först nå banken som vanligt.</li>
        <li>Om det inte går kan kortets chip godkänna köpet.</li>
        <li>Köpet sparas i butikens terminal.</li>
        <li>När uppkopplingen fungerar igen skickas köpet vidare och pengarna dras från ditt konto.</li>
      </ol>
      <p>
        Pengarna kan alltså dras flera dagar efter köpet. Spara kvittona och räkna själv av det du har handlat för, så att
        det finns täckning på kontot.
      </p>

      <h2>Vad kan man köpa med kort offline?</h2>
      <p>
        Överenskommelsen gäller livsnödvändiga varor i fysiska butiker: livsmedel, apoteksvaror och drivmedel vid bemannade
        stationer. Målet är att det ska fungera vid störningar som pågår i upp till sju dagar. Räkna inte med att kunna betala
        offline för annat, eller vid en obemannad mack.
      </p>

      <h2>Vilka kort fungerar offline?</h2>
      <p>
        De allra flesta Visa- och Mastercardkort som är utgivna till personer över 18 år av de banker som är med i
        överenskommelsen. I juli 2026 var det Danske Bank, Handelsbanken, Ica Banken, Länsförsäkringar Bank, Nordea, SEB och
        Swedbank. Kort från andra utgivare kan ha funktionen i begränsad utsträckning, enligt Riksbanken.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Betalsätt</th><th>Fungerar det utan uppkoppling?</th></tr>
          </thead>
          <tbody>
            <tr><td>Fysiskt kort med chip och pinkod</td><td>Ofta, för mat, läkemedel och drivmedel upp till en gräns</td></tr>
            <tr><td>Blippa med kortet</td><td>Nej</td></tr>
            <tr><td>Mobilen, till exempel Apple Pay och Google Pay</td><td>Nej, offlinefunktionen gäller bara fysiska kort</td></tr>
            <tr><td>Swish</td><td>Nej, Swish kräver uppkoppling. En offlinelösning utreds</td></tr>
            <tr><td>Kontanter</td><td>Ja, om butiken tar emot dem</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Ungdomar under 18 år har i regel kort som alltid måste få kontakt med banken. Detsamma gäller vuxna som inte uppfyller
        bankens villkor för ett offlinekort. Räkna med att sådana kort inte fungerar, och ge gärna tonåringar lite kontanter i
        reserv.
      </p>

      <h2>Hur mycket kan man handla för offline?</h2>
      <p>
        Det beror på ditt kort och på butikens terminal. Det finns två gränser, enligt Riksbankens pm från oktober 2025:
      </p>
      <ul>
        <li><strong>Per köp.</strong> Målet är att butiker med livsnödvändiga varor ska kunna ta emot minst 2 000 kronor per
          köp.</li>
        <li><strong>Totalt för kortet.</strong> Chipet har en samlad gräns för alla köp du gör offline. På kort som ges ut från
          den 1 juli 2026 ska den minst motsvara vad ett hushåll behöver för en veckas inköp av livsnödvändiga varor. Gränsen
          återställs när kortet har använts med kontakt med banken igen.</li>
      </ul>
      <p>
        Äldre kort kan ha en lägre gräns. Bankerna ska arbeta för att uppdatera eller byta ut dem. Vi har inte hittat någon
        samlad lista över bankernas gränser, så fråga din bank vad som gäller för just ditt kort.
      </p>

      <Callout title="Offline är inte samma sak som strömlöst" tone="brick">
        <p>
          Överenskommelsen gäller störningar i datakommunikationen. Vid ett <Link href="/guider/langvarigt-stromavbrott">långt
          strömavbrott</Link> behöver butiken också el till kassa och terminal. Räkna därför inte med att kortet löser allt,
          utan ha kontanter och ett <Link href="/guider/matforrad-vid-kris">matförråd hemma</Link>.
        </p>
      </Callout>

      <h2>Så förbereder du dig</h2>
      <ul>
        <li><strong>Lär dig pinkoden.</strong> Om du alltid blippar är den lätt att glömma. Sätt in kortet och slå koden då och
          då. Förvara aldrig koden tillsammans med kortet.</li>
        <li><strong>Ha det fysiska kortet med dig</strong>, även om du brukar betala med mobilen.</li>
        <li><strong>Fråga banken</strong> om ditt kort har offlinefunktion och vilken gräns som gäller.</li>
        <li><strong>Skaffa ett reservkort</strong> om du kan. Riksbanken rekommenderar kort från olika kortnätverk, till exempel
          Visa och Mastercard. Finansinspektionen föreslår att reservkortet kommer från en annan bank än din vanliga.</li>
        <li><strong>Ha Swish.</strong> Tjänsten använder en annan infrastruktur än korten och kan fungera när bara
          kortbetalningarna ligger nere.</li>
        <li><strong>Ha kontanter hemma.</strong> Riksbankens riktmärke är cirka 1 000 kronor per vuxen i blandade valörer, men
          även ett lägre belopp hjälper. Läs mer om <Link href="/guider/kontanter-hemma">kontanter hemma</Link> och{" "}
          <Link href="/guider/giltiga-sedlar-och-mynt">vilka sedlar som gäller</Link>.</li>
      </ul>
      <p>
        Har du glömt koden? Gör något åt det nu, eftersom det kan ta tid. Hos Handelsbanken behöver du till exempel
        ersätta kortet om du har glömt koden. Andra banker kan ha andra rutiner.
      </p>

      <h2>Vad gör du om kortet inte fungerar i butiken?</h2>
      <p>
        Sätt in kortet i stället för att blippa, och slå koden. Går det ändå inte: prova ett annat kort, sedan Swish och till
        sist kontanter. Fråga personalen vilka sätt som fungerar just nu. En butik får
        säga nej till kontanter om den tydligt har informerat om det, enligt Myndigheten för civilt försvar, så ta gärna reda på
        i förväg vilka butiker nära dig som tar emot dem.
      </p>
      <p>
        Stressa inte i väg för att handla om du har det du behöver hemma. Lämna aldrig ut din pinkod om någon hör av
        sig om ditt kort, utan ring banken på ett nummer som du själv letar upp. Läs mer om <Link href="/guider/ai-bedragerier-klonad-rost">bedrägerier på telefon</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Fungerar det att blippa när internet ligger nere?",
            a: "Nej. Offlinefunktionen gäller bara fysiska kort tillsammans med pinkod, enligt Riksbanken. Sätt in kortet i terminalen och slå koden.",
          },
          {
            q: "Fungerar Swish utan internet?",
            a: "Nej, Swish kräver uppkoppling. Riksbanken meddelade 2026 att den tillsammans med Getswish utreder förutsättningarna för en offlinelösning, men vi har inte hittat något datum för när den kan finnas.",
          },
          {
            q: "Behöver jag kontanter om kortet fungerar offline?",
            a: "Ja, det är en bra reserv. Kortet har en beloppsgräns och butiken behöver el till kassa och terminal. Riksbankens riktmärke är cirka 1 000 kronor i kontanter per vuxen, i blandade valörer.",
          },
        ]}
      />
    </>
  );
}
