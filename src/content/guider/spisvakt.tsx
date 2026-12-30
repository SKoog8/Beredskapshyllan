import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: För de som behöver extra brandskydd", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/for-de-som-behover-extra-brandskydd/" },
  { name: "Myndigheten för civilt försvar: Spisvakt", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandskyddsutrustning-i-hemmet/spisvakt/" },
  { name: "Myndigheten för civilt försvar: Om det börjar brinna hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/om-det-borjar-brinna-hemma/" },
  { name: "Boverket: Vad är bostadsanpassningsbidrag?", url: "https://www.boverket.se/sv/babhandboken/for-dig-som-soker/vad-ar-bostadsanpassningsbidrag/" },
  { name: "Boverket: Krav på spisvakt", url: "https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/brandskydd/uppkomst-brand/spisvakt/" },
  { name: "Safera: Bruksanvisning Aurora spisvakt (pdf)", url: "https://www.stgeorge.se/cdn/shop/files/Spisvakt_Safera_Aurora_Anvandarmanual_SWE.pdf" },
  { name: "CTM Lyng: Bruksanvisning mKomfy (pdf)", url: "https://www.elbutik.se/dokument/Bruksanvisning%20mKomfy%20Bluetooth%201340236_1340237%20250618.pdf" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En spisvakt är en apparat som kopplas till spisen och kan larma eller bryta strömmen om spisen blir för
        varm eller glöms på.</strong> Den är till hjälp för äldre och andra som ibland glömmer spisen. Har du en
        funktionsnedsättning kan du söka bidrag hos kommunen. Spisvakten är en del av ett bra brandskydd, men den
        ersätter varken uppsikt eller brandvarnare.
      </p>

      <h2>Hur fungerar en spisvakt?</h2>
      <p>
        Myndigheten för civilt försvar (MCF) beskriver att en spisvakt känner av rök, värme eller rörelse, eller en
        kombination. En del modeller larmar, andra bryter elen och några släcker också elden. I den europeiska
        standarden SS-EN 50615 delas de in i klasser:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Vad den gör</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Spisvakt klass B</td>
              <td>Har överhettningsskydd: stänger av spisen vid hög värme</td>
            </tr>
            <tr>
              <td>Spisvakt klass AB</td>
              <td>Har överhettningsskydd och en släckande funktion</td>
            </tr>
            <tr>
              <td>Spistimer</td>
              <td>Räknas inte som spisvakt enligt Boverket, men kan vara ett sätt att minska brandrisken</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout title="Spisvakten stoppar inte alla bränder" tone="brick">
        <p>
          Tillverkaren av mKomfy skriver att deras spisvakt inte kan förhindra en brand om hällen är täckt med brännbart
          material, till exempel papper, och att en kraftig häll kan hinna starta en brand innan vakten reagerar. Använd
          aldrig spisen som avlastningsyta och stanna i köket när du lagar mat.
        </p>
      </Callout>

      <h2>Kan man få bidrag för en spisvakt?</h2>
      <p>
        Ja, ibland. Bostadsanpassningsbidraget är ett kommunalt bidrag för dig som har en bestående eller långvarig
        funktionsnedsättning, och Boverket nämner spisvakt som ett vanligt exempel. Hög ålder räcker alltså inte i sig,
        men till exempel minnesproblem kan vara skäl att fråga. Kommunen avgör varje ansökan.
      </p>
      <ol>
        <li><strong>Kontakta kommunen</strong> och fråga efter handläggaren för bostadsanpassningsbidrag. Ansök helst
          innan spisvakten installeras.</li>
        <li><strong>Ordna ett intyg</strong> om det behövs, till exempel från en arbetsterapeut eller läkare. Det ska visa
          varför spisvakten är nödvändig.</li>
        <li><strong>Be om skriftligt medgivande</strong> från hyresvärden eller bostadsrättsföreningen.</li>
        <li><strong>Be om hjälp med ansökan</strong> om det är svårt att göra den själv. En anhörig kan hjälpa till, och
          saknas någon sådan kan du få hjälp av kommunen.</li>
      </ol>
      <p>
        Kommunen tittar inte på din ekonomi. I vissa särskilda boendeformer går det inte att få bidraget – fråga då
        personalen vad som gäller. Du kan också köpa en spisvakt själv.
      </p>

      <h2>Att tänka på vid köp och installation</h2>
      <ul>
        <li>Kontrollera att modellen passar din spis och uppfyller standarden SS-EN 50615.</li>
        <li>Låt ett registrerat elinstallationsföretag göra elarbetet.</li>
        <li>Fråga om ugnen också styrs. På en del modeller gör den bara det om den är inkopplad via vakten.</li>
        <li>Be om en genomgång av hur larmet låter och hur man får igång spisen igen.</li>
        <li>Skriv upp hur ofta den ska testas och när batterierna ska bytas. Det står i bruksanvisningen.</li>
      </ul>

      <h2>Vad gäller vid strömavbrott?</h2>
      <p>
        Går strömmen medan du lagar mat: vrid av alla plattor och ugnen direkt, så att inget står på när elen kommer
        tillbaka. Lita inte på att spisvakten gör det åt dig. Den skyddar inte heller när du lagar mat på något annat,
        till exempel ett stormkök. Läs mer i guiden om{" "}
        <Link href="/guider/laga-mat-utan-el">att laga mat utan el</Link>.
      </p>

      <h2>Checklista: brandskydd för äldre</h2>
      <p>
        Brandvarnare, brandsläckare och brandfilt räcker för många, men de bygger på att man själv kan upptäcka branden
        och ta sig ut. Gå igenom hemmet tillsammans:
      </p>
      <ul>
        <li><strong>Brandvarnare</strong> på varje våningsplan. Hjälp till att testa den en gång i månaden. Se{" "}
          <Link href="/guider/brandvarnare">var brandvarnaren ska sitta</Link>.</li>
        <li><strong>Hjälpmedel vid nedsatt hörsel,</strong> till exempel en vibrerande dosa i sängen eller en blinkande
          lampa. Fråga regionen eller hörcentralen.</li>
        <li><strong>Trygghetslarm kopplat till brandvarnaren.</strong> Det finns i vissa kommuner.</li>
        <li><strong>Lättare brandsläckare.</strong> Orkar man inte med 6 kilo kan man välja en mindre. Se guiden om{" "}
          <Link href="/guider/brandslackare-och-brandfilt">brandsläckare och brandfilt</Link>.</li>
        <li><strong>Fri väg ut.</strong> Flytta mattor och möbler som är i vägen.</li>
        <li><strong>Batteriljus</strong> i stället för levande ljus, även vid strömavbrott.</li>
        <li><strong>Hela elapparater.</strong> Byt ut det som är skadat, luktar bränt eller låter konstigt.</li>
        <li><strong>Rökning.</strong> Rök aldrig i sängen eller i möbler med tyg. Kommunen kan ibland hjälpa till med
          rökförkläde.</li>
      </ul>
      <p>
        Behövs mer hjälp kan ni kontakta kommunens biståndshandläggare och fråga om stärkt brandskydd. För den som har
        stora rörelsesvårigheter kan det handla om ett automatiskt släcksystem.
      </p>

      <Callout title="Om det brinner i en kastrull" tone="straw">
        <p>
          Lägg på ett lock. Använd aldrig vatten, för då kan brinnande olja kastas ut. Släck bara om du kan göra det utan
          att skada dig – annars tar du dig ut, varnar andra och ringer 112.
        </p>
      </Callout>

      <p>
        Vill ni planera för mer än brand? Läs om{" "}
        <Link href="/guider/beredskap-for-aldre-och-funktionsnedsattning">hemberedskap för äldre och personer med
        funktionsnedsättning</Link>.
      </p>
      <Products ids={["brandvarnare", "led-ljus"]} />

      <Faq
        items={[
          {
            q: "Får man installera en spisvakt i en hyresrätt?",
            a: "Ja, om hyresvärden ger tillstånd. Söker du bostadsanpassningsbidrag behöver du ett skriftligt medgivande från hyresvärden eller bostadsrättsföreningen.",
          },
          {
            q: "Är en spistimer samma sak som en spisvakt?",
            a: "Nej. En timer stänger av efter en viss tid, medan en spisvakt med överhettningsskydd stänger av när det blir för varmt. Boverket räknar inte en timer som spisvakt. En del spisvakter har båda funktionerna.",
          },
          {
            q: "Behövs brandvarnare om man har spisvakt?",
            a: "Ja. Spisvakten bevakar bara spisen. En brand kan också börja på andra ställen, till exempel av levande ljus, rökning eller en trasig elapparat. Ha minst en brandvarnare på varje våningsplan.",
          },
        ]}
      />
    </>
  );
}
