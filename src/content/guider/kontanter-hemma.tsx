import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Riksbanken: Rekommendationer till allmänheten om betalningar", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/" },
  { name: "Myndigheten för civilt försvar: Betalningar och kontanter i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/betalningar-och-kontanter-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        Sverige är ett av världens mest kontantlösa länder, och det gör oss sårbara. Vid ett längre strömavbrott, ett
        it-angrepp eller ett stort avbrott i datatrafiken kan kortterminaler och Swish sluta fungera. Därför har
        Riksbanken gått ut med konkreta råd om hur hushåll ska kunna betala även när något krånglar.
      </p>

      <h2>Riksbankens fyra råd</h2>
      <p>Riksbanken rekommenderar att hushåll, så långt det är möjligt, har:</p>
      <ol>
        <li>
          <strong>Kort från olika kortnätverk</strong>, till exempel ett Visa- och ett Mastercard. Om det ena nätverket
          har problem kan det andra fungera.
        </li>
        <li>
          <strong>En betaltjänst i mobilen</strong>, som Swish. Den använder en annan teknik än kortbetalningar och kan
          fungera när korten inte gör det.
        </li>
        <li>
          <strong>Fysiska kort och pinkoder lätt tillgängliga</strong>. Betalar du vanligtvis med mobilen behöver du
          ändå ha kortet med dig om mobilen laddar ur. Kortets chip kan i vissa fall användas för betalningar även när
          terminalen inte har kontakt med banken. Läs mer om att{" "}
          <Link href="/guider/betala-med-kort-offline">betala med kort offline</Link>.
        </li>
        <li>
          <strong>Cirka 1 000 kronor i kontanter per vuxen</strong>, i blandade valörer.
        </li>
      </ol>
      <Callout title="Två vuxna = cirka 2 000 kronor" tone="straw">
        <p>
          Riksbanken beskriver beloppet som ett riktmärke. Även ett lägre belopp stärker beredskapen, så börja med det du
          har råd med.
        </p>
      </Callout>

      <h2>Varför blandade valörer?</h2>
      <p>
        I en kris kan det vara svårt för en butik att ge växel. Med 20-, 50- och 100-lappar och några mynt kan du betala
        jämna belopp. Undvik att bara ha 500-lappar.
      </p>

      <h2>Använd kontanterna ibland</h2>
      <p>
        Riksbanken uppmanar också hushållen att betala med kontanter regelbundet i vardagen. Ju fler som använder
        kontanter, desto bättre fungerar kontanthanteringen – och desto lättare blir det att använda dem i en kris. Det
        gör det också lättare att känna igen äkta sedlar.
      </p>
      <p>
        Det fungerar som med maten: ett <Link href="/fakta/rullande-lager">rullande lager</Link>. Använd sedlarna och
        fyll på nästa gång du tar ut pengar. Då vet du också att sedlarna är giltiga – Riksbanken byter sedlar och mynt
        ibland, och gamla sedlar slutar då gälla.
      </p>

      <h2>Förvara kontanterna säkert</h2>
      <ul>
        <li>Ha pengarna på ett ställe som hela familjen känner till, men inte i öppen dag.</li>
        <li>Kontrollera vad din hemförsäkring ersätter om pengarna blir stulna eller brinner upp – beloppet för kontanter
          är ofta begränsat.</li>
        <li>Lägg en mindre summa i krisväskan eller bilen om ni kan behöva lämna hemmet.</li>
      </ul>

      <h2>Mer än pengar</h2>
      <p>
        Betalningsberedskap handlar också om att ha papperskopior på viktiga saker: kontonummer, försäkringsnummer,
        telefonnummer till banken och en lista över återkommande räkningar. Skriv också ner hur du kan nå banken om
        internetbanken inte fungerar.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket kontanter ska man ha hemma?",
            a: "Riksbanken rekommenderar som riktmärke cirka 1 000 kronor i kontanter per vuxen, i blandade valörer. Även ett lägre belopp stärker beredskapen.",
          },
          {
            q: "Varför ska man ha kort från olika kortnätverk?",
            a: "Om ett kortnätverk, till exempel Visa eller Mastercard, har störningar kan ett kort från det andra nätverket fortfarande fungera. Riksbanken rekommenderar därför minst två kort från olika nätverk.",
          },
          {
            q: "Fungerar Swish vid strömavbrott?",
            a: "Swish kräver att både din och mottagarens mobil har täckning och att bankernas system fungerar. Det använder en annan infrastruktur än kortbetalningar och kan därför fungera när kortbetalningar inte gör det – men inte alltid. Därför behövs flera betalsätt.",
          },
        ]}
      />
    </>
  );
}
