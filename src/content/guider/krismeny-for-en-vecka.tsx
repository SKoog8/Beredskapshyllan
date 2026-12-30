import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Mat", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/mat/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En krismeny är en färdig matsedel för en vecka som bara bygger på varor från skafferiet.</strong> Med en
        plan vet du exakt vad du ska köpa till förrådet, och i en kris slipper du fundera. Den här menyn är gjord för en
        vuxen, går att äta utan kyl och kräver bara hett vatten till frukost och middag.
      </p>

      <h2>Veckans meny</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Dag</th>
              <th>Frukost</th>
              <th>Lunch</th>
              <th>Middag</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Mån</td><td>Havregrynsgröt med russin</td><td>Knäckebröd, makrill i tomatsås</td><td>Pulvermos med köttbullar på burk</td></tr>
            <tr><td>Tis</td><td>Müsli med långhållbar mjölk</td><td>Knäckebröd, leverpastej, inlagd gurka</td><td>Snabbnudlar med tonfisk och majs</td></tr>
            <tr><td>Ons</td><td>Havregrynsgröt med jordnötssmör</td><td>Bönor i tomatsås, skorpor</td><td>Couscous med kikärtor och buljong</td></tr>
            <tr><td>Tor</td><td>Müsli med långhållbar mjölk</td><td>Knäckebröd, mjukost, rödbetor</td><td>Ravioli på burk, uppvärmd</td></tr>
            <tr><td>Fre</td><td>Havregrynsgröt med torkade aprikoser</td><td>Knäckebröd, sardiner</td><td>Frystorkad gryta</td></tr>
            <tr><td>Lör</td><td>Skorpor och nyponsoppa</td><td>Linssoppa på burk</td><td>Pasta med tonfisk och tomatpuré</td></tr>
            <tr><td>Sön</td><td>Müsli med långhållbar mjölk</td><td>Knäckebröd, jordnötssmör, fruktkonserv</td><td>Pulvermos med korv på burk</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Mellanmål varje dag: nötter, torkad frukt, choklad eller en energibar. Dryck: vatten, te, snabbkaffe och
        buljong.
      </p>

      <h2>Inköpslista för en vuxen</h2>
      <ul>
        <li>Havregryn, 1 kg</li>
        <li>Müsli, 750 g</li>
        <li>Långhållbar mjölk eller havredryck, 3 liter</li>
        <li>Knäckebröd, 2 paket, och skorpor, 1 paket</li>
        <li>Fiskkonserver: 2 makrill, 2 tonfisk, 1 sardiner</li>
        <li>Köttbullar och korv på burk, 1 av varje</li>
        <li>Leverpastej på burk, mjukost på tub, jordnötssmör</li>
        <li>Bönor i tomatsås, linssoppa, ravioli, kikärtor och majs på burk</li>
        <li>Pulvermos, snabbnudlar, couscous och pasta</li>
        <li>Buljong, tomatpuré, inlagd gurka och rödbetor</li>
        <li>Nyponsoppa, fruktkonserv, russin och torkade aprikoser</li>
        <li>1–2 påsar frystorkad mat</li>
        <li>Nötter, choklad och energibars</li>
        <li>Te, snabbkaffe och socker</li>
      </ul>
      <p>
        Mängderna är ungefärliga. Anpassa efter vad ni äter, och multiplicera med antalet i hushållet. Barn behöver
        mindre – <Link href="/kalkylator">beredskapskalkylatorn</Link> räknar ut energibehovet för hela familjen.
      </p>

      <Callout title="Vatten till menyn" tone="fog">
        <p>
          Gröt, pulvermos, nudlar, couscous och pasta kräver vatten och värme. Räkna med ungefär 1–1,5 liter extra per
          dag till matlagning, och ha ett stormkök med bränsle. Läs mer om att{" "}
          <Link href="/guider/laga-mat-utan-el">laga mat utan el</Link>.
        </p>
      </Callout>
      <Products ids={["stormkok", "friluftsmat"]} />

      <h2>Gör menyn till er egen</h2>
      <p>
        Byt ut det ni inte gillar mot sådant ni äter i vardagen. Det viktiga är att det finns energi nog, att det mesta
        håller i rumstemperatur och att ni använder och fyller på förrådet. Se också{" "}
        <Link href="/guider/krismat-utan-tillagning">30 exempel på krismat utan tillagning</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad ska man äta i en kris?",
            a: "Energirik mat som håller i rumstemperatur och kräver lite vatten: gröt, müsli, knäckebröd med konserver, pulvermos, nudlar och färdigrätter på burk, plus nötter och torkad frukt som mellanmål.",
          },
          {
            q: "Hur mycket mat behöver en vuxen för en vecka?",
            a: "Räkna med ungefär 2 000–2 500 kilokalorier per dag, alltså runt 15 000 kilokalorier för en vecka.",
          },
        ]}
      />
    </>
  );
}
