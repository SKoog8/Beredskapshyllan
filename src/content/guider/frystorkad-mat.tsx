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
        <strong>Frystorkad mat är färdiga måltider som torkats i frysvakuum så att de blir lätta och håller länge.</strong>{" "}
        Du häller kokande vatten i påsen, väntar några minuter och äter direkt ur den. Den är populär bland preppare – men
        passar den i din hemberedskap? Här är för- och nackdelarna och vad du ska titta efter.
      </p>

      <h2>Fördelar</h2>
      <ul>
        <li><strong>Lång hållbarhet.</strong> Ofta flera år, vilket gör att den inte behöver roteras lika ofta som vanlig
          mat.</li>
        <li><strong>Lätt och kompakt.</strong> Perfekt i <Link href="/guider/krisvaska-packlista">krisväskan</Link> eller
          i stugan.</li>
        <li><strong>Riktig mat.</strong> Varm gryta eller pasta gör mycket för humöret när det är kallt och mörkt.</li>
        <li><strong>Ingen disk.</strong> Man äter ur påsen.</li>
      </ul>

      <h2>Nackdelar</h2>
      <ul>
        <li><strong>Kräver kokande vatten.</strong> Både vatten och bränsle går åt – resurser som kan vara knappa.</li>
        <li><strong>Dyr per måltid</strong> jämfört med konserver, knäckebröd och havregryn.</li>
        <li><strong>Ovan smak.</strong> Det är inte säkert att barnen gillar den. Pröva innan du köper mycket.</li>
      </ul>

      <Callout title="Vår rekommendation" tone="straw">
        <p>
          Se frystorkad mat som ett komplement. Låt huvuddelen av förrådet vara vanlig mat som kan ätas kall – se{" "}
          <Link href="/guider/krismat-utan-tillagning">30 exempel på krismat utan tillagning</Link> – och ha några påsar
          frystorkat för de dagar ni behöver något varmt och mättande.
        </p>
      </Callout>

      <h2>Det här ska du titta efter</h2>
      <ul>
        <li><strong>Energi per påse.</strong> Jämför kilokalorier – en vuxen behöver runt 2 000–2 500 per dygn.</li>
        <li><strong>Vattenmängd.</strong> Står på påsen. Räkna med det i vattenförrådet.</li>
        <li><strong>Hållbarhet.</strong> Kontrollera bäst före-datumet när du köper.</li>
        <li><strong>Allergener och kost.</strong> Det finns vegetariska, glutenfria och laktosfria alternativ.</li>
        <li><strong>Smak.</strong> Köp några olika och pröva på en friluftstur.</li>
      </ul>
      <Products ids={["friluftsmat", "stormkok"]} />

      <h2>Så tillagar du utan el</h2>
      <p>
        Du behöver ett sätt att koka vatten: ett stormkök, ett gaskök eller en vedspis. Läs mer i guiden{" "}
        <Link href="/guider/laga-mat-utan-el">laga mat utan el</Link>. I nödfall går det att blötlägga frystorkad mat i
        kallt vatten, men det tar betydligt längre tid och blir inte lika gott.
      </p>

      <Faq
        items={[
          {
            q: "Hur länge håller frystorkad mat?",
            a: "Ofta flera år, men det varierar mellan tillverkare och rätter. Kontrollera bäst före-datumet på förpackningen.",
          },
          {
            q: "Är frystorkad mat bra krismat?",
            a: "Den är lätt och håller länge, men kräver kokande vatten och är dyrare än vanlig mat. Använd den som ett komplement till mat som kan ätas utan tillagning.",
          },
          {
            q: "Kan man äta frystorkad mat utan att koka vatten?",
            a: "Den kan blötläggas i kallt vatten, men det tar betydligt längre tid och smaken blir sämre.",
          },
        ]}
      />
    </>
  );
}
