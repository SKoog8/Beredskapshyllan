import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "PTS: Radiotillstånd och undantag från tillståndsplikt", url: "https://pts.se/radio/radiotillstand/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Kommunikationsradio – som PMR446, jaktradio och 27 MHz-radio – låter dig prata med familj och grannar
        utan mobilnät.</strong> När mobilmasterna slutar fungera kan en enkel walkie-talkie göra stor skillnad för att
        hålla kontakt inom kvarteret eller byn. Här är skillnaderna och reglerna.
      </p>

      <h2>Tre typer som inte kräver tillstånd</h2>
      <p>
        Enligt Post- och telestyrelsen (PTS) är vissa frekvensband undantagna från tillståndsplikt. Utrustningen måste
        vara godkänd för användning i Sverige och följa de regler som gäller för bandet.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Frekvens</th>
              <th>Passar för</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PMR446</td>
              <td>446,0–446,2 MHz</td>
              <td>Billiga walkie-talkies. Kort räckvidd, främst i tätort och inom kvarteret.</td>
            </tr>
            <tr>
              <td>Jaktradio</td>
              <td>155,400–155,525 MHz</td>
              <td>Längre räckvidd på landsbygden. Används av många jägare.</td>
            </tr>
            <tr>
              <td>Privatradio (27 MHz)</td>
              <td>26,965–27,405 MHz</td>
              <td>Klassisk "komradio" med lång räckvidd, men större antenner.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Räckvidd i verkligheten</h2>
      <p>
        Tillverkarnas uppgifter om räckvidd gäller ofta fri sikt, till exempel mellan två berg. Mellan hus, träd och
        betong blir räckvidden mycket kortare – från några hundra meter till ett par kilometer är realistiskt för PMR446.
        Pröva era radioapparater hemma innan ni behöver dem.
      </p>

      <h2>Så används radion i en kris</h2>
      <ul>
        <li>Bestäm en kanal och en tid på dygnet då familjen eller grannarna lyssnar, till exempel varje hel timme.</li>
        <li>Håll samtalen korta så att batterierna räcker.</li>
        <li>Kom ihåg att alla på samma kanal kan höra er. Säg inget du inte vill att andra hör.</li>
        <li>Ha extra batterier eller en <Link href="/fakta/powerbank">powerbank</Link> om radion laddas via USB.</li>
      </ul>
      <Callout title="Radion ersätter inte P4" tone="straw">
        <p>
          Kommunikationsradio är till för att prata med varandra. Information från myndigheterna får du via{" "}
          <Link href="/guider/valj-vevradio">en vanlig radio</Link> och Sveriges Radio P4.
        </p>
      </Callout>
      <Products ids={["pmr-radio"]} />

      <h2>Vill du lära dig mer?</h2>
      <p>
        Sändaramatörer har tillstånd att använda betydligt fler frekvenser och har ofta en viktig roll i samhällets
        beredskap. Det kräver ett certifikat. Frivilliga organisationer erbjuder kurser i radiokommunikation.
      </p>

      <Faq
        items={[
          {
            q: "Behöver man tillstånd för walkie-talkie?",
            a: "Nej, inte för PMR446, jaktradio i bandet 155,400–155,525 MHz eller privatradio på 27 MHz, enligt PTS. Utrustningen ska vara godkänd för användning i Sverige.",
          },
          {
            q: "Hur långt når en PMR-radio?",
            a: "Det beror på terrängen. Mellan hus och träd är några hundra meter till ett par kilometer realistiskt, även om tillverkaren anger längre räckvidd vid fri sikt.",
          },
        ]}
      />
    </>
  );
}
