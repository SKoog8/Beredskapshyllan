import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En pannlampa är det mest praktiska ljuset vid strömavbrott</strong>, eftersom du har båda händerna fria
        när du lagar mat, tar hand om barn eller letar i förrådet. Den är billig, tar ingen plats och är lika användbar på
        kvällspromenaden. Så här väljer du en som passar hemberedskapen.
      </p>

      <h2>Det här ska du titta efter</h2>
      <h3>Batterier eller laddbar?</h3>
      <ul>
        <li><strong>Vanliga batterier (AAA eller AA):</strong> fungerar så länge du har batterier i förrådet. Välj samma
          batterityp som radion och ficklamporna.</li>
        <li><strong>Laddbar via USB:</strong> billigare i drift och laddas från en powerbank – men slutar fungera när
          powerbanken är tom.</li>
        <li><strong>Hybrid:</strong> laddbart batteri som kan bytas mot vanliga batterier. Ett bra val för beredskap.</li>
      </ul>
      <h3>Ljusstyrka och brinntid</h3>
      <p>
        Ljusstyrkan anges i lumen. 150–300 lumen räcker gott inomhus. Viktigare än max-läget är hur länge lampan lyser på
        låg nivå – det är där du kommer att använda den mest.
      </p>
      <h3>Rött ljus</h3>
      <p>
        Ett rött läge bländar inte andra och förstör inte mörkerseendet. Bra när ni sover i samma rum.
      </p>
      <h3>Övrigt</h3>
      <ul>
        <li>Bekvämt huvudband, särskilt för barn</li>
        <li>Låsfunktion så att lampan inte tänds i väskan</li>
        <li>Vattentålighet (IPX4 eller bättre) om den ska användas ute</li>
      </ul>
      <Products ids={["pannlampa"]} />

      <Callout title="Hur många behöver ni?" tone="straw">
        <p>
          En per person som kan bära den, plus en extra. Förvara dem där du hittar dem i mörker – en i hallen, en i
          köket och en vid sängen.
        </p>
      </Callout>

      <h2>Komplettera med rumsljus</h2>
      <p>
        En pannlampa lyser där du tittar. För att få ljus i ett helt rum är en batteridriven LED-lykta bättre. Levande ljus
        ger mys och lite värme, men är en brandrisk – aldrig utan uppsikt. Läs mer i{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur många lumen behöver en pannlampa?",
            a: "150–300 lumen räcker gott inomhus. Viktigare är hur länge lampan lyser på låg nivå.",
          },
          {
            q: "Ska man välja laddbar pannlampa eller batterier?",
            a: "För beredskap är en lampa som går på vanliga batterier eller en hybridmodell säkrast, eftersom du kan byta batterier när laddningen tar slut.",
          },
        ]}
      />
    </>
  );
}
