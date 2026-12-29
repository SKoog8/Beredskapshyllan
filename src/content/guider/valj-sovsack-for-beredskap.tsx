import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En sovsäck är det mest effektiva sättet att hålla värmen när huset blir kallt</strong> – den behöver
        varken el, bränsle eller ventilation. Därför är en varm sovsäck per person en av de viktigaste sakerna i
        hemberedskapen. Så här väljer du rätt.
      </p>

      <h2>Förstå temperaturerna</h2>
      <p>Sovsäckar märks ofta med tre temperaturer enligt en europeisk standard:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Temperatur</th>
              <th>Betyder</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Komfort</td><td>Temperaturen där en person som fryser lätt sover bekvämt.</td></tr>
            <tr><td>Limit (gräns)</td><td>Temperaturen där en person som inte fryser lätt sover ihopkrupen utan att frysa.</td></tr>
            <tr><td>Extrem</td><td>Överlevnadsgräns – risk för nedkylning. Ska inte användas för att välja.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Välj efter <strong>komforttemperaturen</strong>. I ett hus utan värme på vintern kan det bli några få plusgrader
        inne, så en sovsäck med komforttemperatur runt noll eller lägre är lagom för hemberedskap.
      </p>

      <h2>Dun eller syntet?</h2>
      <ul>
        <li><strong>Dun</strong> är lättare och varmare per gram, och kan packas litet. Tappar isoleringen när den blir
          fuktig.</li>
        <li><strong>Syntet</strong> är billigare, tål fukt bättre och är lättare att tvätta. Tyngre och tar mer plats.</li>
      </ul>
      <p>För ett hem är syntet ofta ett bra och prisvärt val. Dun är bättre om sovsäcken också ska bäras på tur.</p>

      <h2>Mer att tänka på</h2>
      <ul>
        <li><strong>Mumieform</strong> värmer bättre än rektangulär, eftersom det finns mindre luft att värma.</li>
        <li><strong>Liggunderlag</strong> är lika viktigt som sovsäcken – kalla golv drar mycket värme.</li>
        <li><strong>Lakan eller inlägg</strong> av fleece höjer värmen några grader.</li>
        <li><strong>Barnsovsäck</strong> i rätt storlek värmer bättre än en vuxensovsäck som är för stor.</li>
      </ul>
      <Callout title="Förvara den luftigt" tone="moss">
        <p>
          Förvara sovsäcken löst i en stor påse eller hängande, inte hårt ihoptryckt i packpåsen. Då behåller
          isoleringen sin förmåga. Använd den gärna på campingturen – då vet du att den räcker.
        </p>
      </Callout>
      <Products ids={["sovsack", "liggunderlag"]} />

      <p>
        Läs mer om att hålla värmen i guiden{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vilken sovsäck behöver man för hemberedskap?",
            a: "En sovsäck med komforttemperatur runt noll grader eller lägre, plus ett liggunderlag. Det räcker för ett hus utan värme på vintern.",
          },
          {
            q: "Ska man välja dun eller syntet?",
            a: "Syntet är billigare och tål fukt bättre, vilket passar bra hemma. Dun är lättare och mindre, och bättre om sovsäcken också ska bäras på tur.",
          },
        ]}
      />
    </>
  );
}
