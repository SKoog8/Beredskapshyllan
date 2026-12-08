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
        <strong>Ekonomisk beredskap är hushållets förmåga att klara en kris utan att ekonomin rasar</strong> – oavsett om
        krisen är ett strömavbrott, en arbetslöshet eller ett läge där priserna stiger kraftigt. Det handlar om buffert,
        flera sätt att betala, rätt försäkringar och papper som går att hitta.
      </p>

      <h2>1. En buffert på kontot</h2>
      <p>
        Ett vanligt råd är att ha motsvarande en eller ett par månadslöner på ett sparkonto som är lätt att ta ut
        pengar från. Bufferten gör att en oväntad utgift – en trasig bil, en sjukskrivning, ett avbrott i inkomsten –
        inte blir en kris. Börja med ett litet månatligt sparande om det känns stort.
      </p>

      <h2>2. Flera sätt att betala</h2>
      <p>
        Riksbanken rekommenderar kort från två olika kortnätverk, Swish eller annan mobil betaltjänst, fysiska kort och
        pinkoder lätt tillgängliga och cirka 1 000 kronor i kontanter per vuxen. Läs mer i guiden{" "}
        <Link href="/guider/kontanter-hemma">kontanter hemma</Link>.
      </p>

      <h2>3. Kolla dina försäkringar</h2>
      <ul>
        <li>Vad ersätter hemförsäkringen vid brand, översvämning eller inbrott – och hur mycket kontanter?</li>
        <li>Ingår skydd för frysta varor om strömmen går?</li>
        <li>Har du inkomstförsäkring via facket eller a-kassan?</li>
        <li>Notera att krig och vissa katastrofer ofta är undantagna i försäkringsvillkoren – läs dina villkor.</li>
      </ul>

      <h2>4. Viktiga papper på ett ställe</h2>
      <p>Samla kopior i en pärm eller ett brandsäkert skåp, och gärna digitalt också:</p>
      <ul>
        <li>Id-handlingar och pass</li>
        <li>Försäkringsbrev med nummer och telefon till bolaget</li>
        <li>Kontonummer och telefonnummer till banken</li>
        <li>Lista över återkommande räkningar och autogiron</li>
        <li>Lån, hyreskontrakt eller köpekontrakt</li>
        <li>Recept och journal-uppgifter om mediciner</li>
      </ul>
      <Callout title="Om internetbanken inte fungerar" tone="straw">
        <p>
          Skriv upp bankens telefonnummer och adress till närmaste kontor. Ta reda på hur du betalar räkningar om
          BankID eller internetbanken ligger nere i flera dagar.
        </p>
      </Callout>

      <h2>5. Minska sårbarheten</h2>
      <p>
        Ett förråd med mat, vatten och mediciner för en vecka är också ekonomisk beredskap: du behöver inte handla
        när priserna rusar eller hyllorna töms. Använd det som ett <Link href="/fakta/rullande-lager">rullande lager</Link>,
        så blir det inte dyrare än vanlig mat. Se <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en
        vecka</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur stor buffert bör man ha?",
            a: "Ett vanligt råd är motsvarande en eller ett par månadslöner på ett sparkonto som är lätt att ta ut pengar från. Även en mindre buffert gör stor skillnad.",
          },
          {
            q: "Vilka papper ska man ha i ordning för en kris?",
            a: "Kopior på id-handlingar, försäkringsbrev, kontonummer och bankens telefonnummer, lista över räkningar och autogiron, avtal och information om mediciner.",
          },
        ]}
      />
    </>
  );
}
