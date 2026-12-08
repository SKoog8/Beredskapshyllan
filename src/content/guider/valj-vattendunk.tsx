import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Vatten", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En vattendunk är en tät behållare för dricksvatten, och den behövs både för att lagra vatten hemma och
        för att hämta nödvatten.</strong> Det finns stela dunkar, hopfällbara dunkar, vattensäckar och stora tankar. Här
        går vi igenom vad som skiljer dem åt och vad du ska titta efter.
      </p>

      <h2>Hur många liter behöver du?</h2>
      <p>
        Räkna med 3–5 liter per person och dygn. För en familj på fyra blir det 84–140 liter för en vecka. Ingen vill
        bära så mycket på en gång, så de flesta kombinerar lagrade flaskor med några dunkar att hämta nödvatten i. Läs
        mer i guiden <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten behöver man i en kris</Link>.
      </p>

      <h2>Typer av vattendunkar</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Bra för</th>
              <th>Tänk på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stel dunk 10–20 l</td>
              <td>Lagra vatten hemma, hämta nödvatten</td>
              <td>Tar plats även när den är tom. Tålig och lätt att hålla ren.</td>
            </tr>
            <tr>
              <td>Hopfällbar dunk</td>
              <td>Fylla när något är på väg, ha i krisväskan</td>
              <td>Mindre tålig. Svårare att rengöra i hörnen.</td>
            </tr>
            <tr>
              <td>Vattensäck med kran</td>
              <td>Liten förvaringsyta</td>
              <td>Kan punkteras. Behöver stå stadigt när den är full.</td>
            </tr>
            <tr>
              <td>Stor tank 50 l+</td>
              <td>Villa med förråd, stora familjer</td>
              <td>Går inte att bära full. Placera där den ska stå.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Det här ska du titta efter</h2>
      <ul>
        <li><strong>Livsmedelsgodkänd plast.</strong> Använd inte dunkar som har innehållit kemikalier, bränsle eller
          spolarvätska.</li>
        <li><strong>Tappkran.</strong> Gör det mycket lättare att ta vatten utan att lyfta dunken.</li>
        <li><strong>Stort lock.</strong> En bred öppning går att rengöra med diskborste.</li>
        <li><strong>Bärhandtag.</strong> Ett stadigt handtag är viktigt när dunken väger 10–20 kilo.</li>
        <li><strong>Mörk eller ogenomskinlig plast</strong> minskar risken för algtillväxt om dunken står i ljus.</li>
      </ul>
      <Callout title="10 liter = 10 kilo" tone="straw">
        <p>
          Två dunkar på 10 liter är lättare att bära än en på 20 – en i varje hand. En dragkärra eller pulka gör det
          ännu lättare att hämta nödvatten.
        </p>
      </Callout>
      <Products ids={["vattendunk"]} />

      <h2>Så sköter du dunkarna</h2>
      <ol>
        <li>Diska dunken med varmt vatten och lite diskmedel, och skölj noga.</li>
        <li>Fyll med kallt kranvatten ända upp och skruva på locket ordentligt.</li>
        <li>Märk med datum och förvara svalt och mörkt.</li>
        <li>Byt vattnet regelbundet, till exempel två gånger om året.</li>
      </ol>
      <p>
        Komplettera dunkarna med ett sätt att rena vatten – se guiden om{" "}
        <Link href="/guider/vattenfilter-for-kris">vattenfilter för kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vilken vattendunk är bäst för hemberedskap?",
            a: "En livsmedelsgodkänd dunk på 10 liter med tappkran, stort lock och stadigt handtag passar de flesta. Ha flera mindre dunkar hellre än en stor, så går de att bära.",
          },
          {
            q: "Hur ofta ska man byta vattnet i dunken?",
            a: "Byt vattnet regelbundet, till exempel två gånger om året, och diska dunken innan du fyller den igen.",
          },
        ]}
      />
    </>
  );
}
