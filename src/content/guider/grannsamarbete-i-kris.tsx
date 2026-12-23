import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Lär känna dina grannar och öka din beredskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/engagera-dig/grannsamarbete-i-kris/" },
  { name: "Krisinformation.se: Hemberedskap – Preppa med grannarna", url: "https://www.krisinformation.se/din-beredskap/hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Kurser och föreläsningar om hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/kurser-och-forelasningar-om-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Grannsamarbete i kris är att ni som bor nära varandra vet vilka ni är, vad var och en kan och hur ni
        hjälps åt om något händer.</strong> Det kräver varken en förening eller dyra inköp. Börja med att säga hej, byt
        telefonnummer och prata igenom vad ni gör om strömmen eller vattnet försvinner.
      </p>

      <h2>Varför är grannarna viktiga i en kris?</h2>
      <p>
        Grannarna finns redan på plats. Myndigheten för civilt försvar (MCF) beskriver det som en viktig del av Sveriges
        civila försvar att vi lär känna varandra, och Krisinformation.se skriver att den som känner sina grannar har
        större chans att hantera en kris på ett bra sätt.
      </p>
      <p>
        Samarbetet ersätter inte din egen <Link href="/fakta/hemberedskap">hemberedskap</Link>. Alla som kan bör klara sig
        själva i minst en vecka. Men har fler ett eget förråd är det också fler som orkar hjälpa någon annan.
      </p>

      <h2>Så kommer ni i gång</h2>
      <ol>
        <li><strong>Säg hej.</strong> Presentera dig för dem som bor närmast, om ni inte redan känner varandra.</li>
        <li>
          <strong>Kolla intresset.</strong> Ta upp frågan med grannarna, hyresvärden, samfälligheten eller styrelsen.
        </li>
        <li>
          <strong>Använd tillfällen som redan finns.</strong> En städdag, ett årsmöte eller en gårdsfest räcker för ett
          första samtal.
        </li>
        <li><strong>Bestäm en sak.</strong> Börja med en kontaktlista. Resten kan ni bygga på efter hand.</li>
      </ol>
      <p>
        Bor du i bostadsrätt har föreningen ett eget ansvar för till exempel skyddsrum och brandskydd. Det går vi igenom i
        guiden om <Link href="/guider/beredskap-i-bostadsrattsforeningen">beredskap i bostadsrättsföreningen</Link>.
      </p>

      <h2>Vem kan vad? Gör en enkel inventering</h2>
      <p>
        MCF föreslår att ni tar reda på vilka kunskaper som finns bland de boende. Tabellen ger exempel på vad ni kan
        fråga om:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Område</th>
              <th>Fråga grannarna</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Vård och omsorg</td><td>Vem är van att ta hand om sjuka eller barn?</td></tr>
            <tr><td>Teknik</td><td>Vem kan något om vatten, avlopp, el, lås eller brandskydd?</td></tr>
            <tr><td>Transport</td><td>Vem har körkort för olika fordon? Vem har en kärra att låna ut?</td></tr>
            <tr><td>Mat och friluftsliv</td><td>Vem kan laga mat utan el, odla eller är van vid friluftsliv?</td></tr>
            <tr><td>Erfarenhet</td><td>Vem har varit med om en kris tidigare, eller gjort militärtjänst?</td></tr>
            <tr><td>Språk</td><td>Vilka språk behövs för att alla ska förstå informationen?</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Att någon kan något om el betyder inte att den ska koppla om i huset. Elinstallationer ska göras av ett
        registrerat elinstallationsföretag, även när det är bråttom.
      </p>

      <h2>Kontaktlista och mötesplats</h2>
      <p>
        En chattgrupp är en bra start, men den hjälper inte när mobilnätet ligger nere. Skriv därför också en lista med
        telefonnummer på papper. Det ska vara frivilligt att vara med på den. Bestäm även var ni ses eller sätter upp
        lappar om telefonerna inte fungerar.
      </p>
      <p>
        Har ni en gemensamhetslokal kan ni ställa en batteriradio där, så att alla kan följa nyheterna tillsammans.
        Viktig information i en kris sänds i <Link href="/fakta/p4-beredskapskanal">Sveriges Radio P4</Link>.
      </p>
      <Products ids={["batteriradio"]} />

      <h2>Gör en plan B för el, vatten och värme</h2>
      <p>Gå igenom vad som slutar fungera där ni bor, och vad ni gör då:</p>
      <ul>
        <li>Fungerar portlås, hiss, värme, vatten och avlopp utan ström?</li>
        <li>Vem kan hämta <Link href="/fakta/nodvatten">nödvatten</Link> åt någon som inte orkar bära?</li>
        <li>Finns det en lokal eller en bostad med vedeldad värme där flera kan samlas?</li>
        <li>Vilka risker finns i närheten, till exempel översvämning? Fråga kommunen om dess riskanalys.</li>
      </ul>
      <p>
        Öva gärna på något trevligt: laga mat tillsammans utan el på nästa städdag. Grilla bara utomhus. Grillar och
        elverk som används inne kan ge livsfarlig <Link href="/fakta/kolmonoxid">kolmonoxid</Link>. Fler sätt att laga
        maten finns i guiden om att <Link href="/guider/laga-mat-utan-el">laga mat utan el</Link>.
      </p>

      <h2>Vad kan ni ha gemensamt?</h2>
      <p>
        MCF tipsar om att gå ihop om saker som är lite dyrare och som går att dela på. Ett gemensamt förråd kan också
        innehålla torrvaror och vatten. Skriv upp vad som finns, vem som har nyckel och vem som kollar datumen.
      </p>
      <Callout title="Var försiktig med bränsle i gemensamma förråd" tone="brick">
        <p>
          Gasol får inte förvaras i ett garage eller en förrådsbyggnad som är till för flera hushåll, och inte heller på
          vinden eller i källaren i ett flerbostadshus med mer än ett plan. För brandfarliga vätskor gäller särskilda
          gränser. Läs reglerna i guiden om att{" "}
          <Link href="/guider/forvara-bensin-hemma">förvara bränsle hemma</Link> innan ni ställer in något.
        </p>
      </Callout>

      <h2>Vem kan behöva extra hjälp?</h2>
      <p>
        Fundera på vilka som kan behöva stöd, till exempel för att ta sig ut vid en utrymning. Fråga personen själv vad
        som skulle hjälpa, och låt den bestämma vad andra får veta. Kom överens om vem som knackar på och vem som är
        reserv. Fler råd finns i guiden om{" "}
        <Link href="/guider/beredskap-for-aldre-och-funktionsnedsattning">beredskap för äldre och personer med
        funktionsnedsättning</Link>.
      </p>
      <p>
        Vid fara för liv ringer ni alltid 112 först. Grannhjälp är ett komplement till vården, räddningstjänsten och
        kommunen, inte en ersättning.
      </p>

      <h2>Lär er mer tillsammans</h2>
      <p>
        MCF har filmserien och övningen ”Rädd eller beredd?”, som utspelar sig bland grannar på en gårdsstädning. Det
        finns också kurser, föreläsningar och studiecirklar för grannskap och föreningar, bland annat genom{" "}
        <Link href="/guider/frivilliga-forsvarsorganisationer">frivilliga försvarsorganisationer</Link> och studieförbund.
        MCF listar aktuella utbildningar på sin webbplats.
      </p>

      <Faq
        items={[
          {
            q: "Hur börjar man prata om beredskap med grannarna?",
            a: "Börja med något vardagligt, till exempel vad ni skulle göra vid ett långt strömavbrott. Ta upp det på en städdag eller ett årsmöte och föreslå en enkel kontaktlista som första steg.",
          },
          {
            q: "Vad ska stå på en kontaktlista för grannar?",
            a: "Namn, telefonnummer och var personen bor räcker långt. Det ska vara frivilligt att vara med. Skriv listan på papper så att den går att läsa när mobilen eller internet inte fungerar.",
          },
          {
            q: "Behöver jag egen hemberedskap om vi samarbetar?",
            a: "Ja. Alla som kan bör klara sig i minst en vecka med eget vatten, mat, värme och information. Det ni har tillsammans är ett komplement.",
          },
        ]}
      />
    </>
  );
}
