import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Om du behöver utrymma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/om-du-behover-utrymma-eller-evakuera/" },
  { name: "Myndigheten för civilt försvar: If you need to evacuate", url: "https://www.mcf.se/en/advice-for-individuals/civil-defence-shelters-evacuation-and-warning-systems/if-you-need-to-evacuate2/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Utrymning – eller evakuering – betyder att människor flyttas från ett område när det är fara för liv och
        hälsa, till exempel vid en brand, ett oväder, ett utsläpp av farliga ämnen eller krig.</strong> Det är
        räddningstjänsten, polisen eller, under höjd beredskap, länsstyrelsen som beslutar om en utrymning. Du gör dig
        själv en stor tjänst om du redan nu vet vad du tar med och var sakerna finns.
      </p>

      <h2>När kan man behöva utrymma?</h2>
      <p>Myndigheten för civilt försvar (MCF) nämner bland annat:</p>
      <ul>
        <li>skogsbrand eller andra bränder</li>
        <li>stormar, översvämningar eller snöfall</li>
        <li>spridning av farliga ämnen eller smitta</li>
        <li>kärnkraftsolycka</li>
        <li>terrordåd</li>
        <li>krigsfara och krig.</li>
      </ul>

      <h2>Vem bestämmer om utrymning?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Vem beslutar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Olycka, till exempel brand eller kärnkraftsolycka</td>
              <td>Räddningstjänsten</td>
            </tr>
            <tr>
              <td>Allvarligt hot, till exempel om våld eller terrordåd</td>
              <td>Polisen</td>
            </tr>
            <tr>
              <td>Höjd beredskap och krig</td>
              <td>Länsstyrelsen, som också kan besluta om utrymningsförbud</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Under höjd beredskap bestämmer länsstyrelsen vilka som ska flytta och vilka som behöver stanna för att hålla
        igång viktiga samhällsfunktioner. Länsstyrelsen kan också bestämma att ingen får lämna ett område.
      </p>

      <h2>Kort eller lång utrymning</h2>
      <p>
        En mindre utrymning kan gälla ett hus eller ett kvarter, till exempel efter en brand. Då kan du ofta flytta
        tillbaka efter några timmar eller någon dag. En stor utrymning kan gälla en hel stad eller ett större område och
        pågå länge. Vid krig kan du behöva bo någon annanstans under en period som beror på hur kriget utvecklar sig.
      </p>

      <h2>Checklista: det här tar du med</h2>
      <p>Anpassa efter hur länge du ska vara borta och hur bråttom det är. MCF ger exempel som:</p>
      <ul>
        <li>ID-handlingar, bankkort, kontanter och bank-id eller bankdosa</li>
        <li>nycklar</li>
        <li>mediciner, recept och hjälpmedel – glasögon, linser, hörapparat, dosett, rollator</li>
        <li>mat och vatten för några dagar</li>
        <li>varma kläder, regnkläder och ombyte</li>
        <li>hygienartiklar</li>
        <li>mobil och laddare som också fungerar i bilen</li>
        <li>dator och nätdel</li>
        <li>radio som drivs med batteri, solceller eller vev, och extra batterier</li>
        <li>karta och kompass</li>
        <li>barnens favoritsaker</li>
        <li>viktiga uppgifter på papper: telefonnummer, bankkonton, försäkringar och andra viktiga dokument.</li>
      </ul>
      <p>
        Mycket av det här kan ligga packat i förväg. Se guiderna om{" "}
        <Link href="/guider/krisvaska-packlista">krisväska</Link> och om{" "}
        <Link href="/guider/viktiga-papper-i-kris">viktiga papper i kris</Link>.
      </p>

      <Callout title="Innan du låser dörren" tone="straw">
        <p>
          Stäng av gas, vatten och el, stäng fönstren och lås dörrarna. Berätta för barn och äldre vad som händer, och
          hjälp den som inte kan packa själv.
        </p>
      </Callout>
      <Products ids={["ryggsack", "dokumentvaska", "kompass", "batteriradio"]} />

      <h2>Följ myndigheternas instruktioner</h2>
      <p>
        Vid en organiserad utrymning får du information om vart du ska ta dig och hur. Du kan få en{" "}
        <Link href="/fakta/vma">VMA</Link> via radio, tv eller <Link href="/guider/se-alert">SE-Alert</Link> i
        mobilen. Väljer du själv att lämna ett hotat område måste du ändå ta hänsyn till myndigheternas information och
        riktlinjer. Under höjd beredskap kommuniceras information om utrymning till kommunens invånare.
      </p>

      <h2>Glöm inte husdjuren</h2>
      <p>
        Planera för djuren också: koppel, bur, mat och eventuella mediciner. Jordbruksverket har information om
        evakuering av djur, och vi har en egen guide om <Link href="/guider/beredskap-for-husdjur">beredskap för
        husdjur</Link>.
      </p>

      <h2>Förbered dig redan nu</h2>
      <ol>
        <li>Bestäm var ni samlas och vart ni kan åka, till exempel till släkt eller vänner.</li>
        <li>Förvara viktiga papper och saker där alla i familjen hittar dem.</li>
        <li>Skriv ner det som saknas i er <Link href="/guider/krisplan-for-familjen">krisplan</Link>.</li>
        <li>Läs guiden om <Link href="/guider/skogsbrand-nara-hemmet">skogsbrand nära hemmet</Link> om du bor nära
          skog.</li>
      </ol>

      <Faq
        items={[
          {
            q: "Vad är skillnaden mellan utrymning och evakuering?",
            a: "Orden betyder i stort sett samma sak: människor flyttas från ett område där det är fara för liv och hälsa. Myndigheter i Sverige använder oftast ordet utrymning.",
          },
          {
            q: "Vem bestämmer om utrymning?",
            a: "Vid en olycka beslutar räddningstjänsten, vid ett allvarligt hot polisen, och under höjd beredskap och krig länsstyrelsen.",
          },
          {
            q: "Vad ska man ta med vid en utrymning?",
            a: "ID-handlingar, bankkort och kontanter, nycklar, mediciner och hjälpmedel, mobil och laddare, varma kläder, mat och vatten för några dagar, en batteriradio och viktiga uppgifter på papper.",
          },
        ]}
      />
    </>
  );
}
