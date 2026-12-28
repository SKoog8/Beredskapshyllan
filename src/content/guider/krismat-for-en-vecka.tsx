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
        <strong>Krismat är vanlig mat som håller i rumstemperatur, ger mycket energi och går att äta kall eller laga med
        lite vatten</strong> – till exempel knäckebröd, konserver, nötter, müsli och havregryn. Det är alltså inte
        specialmat. Har du rätt saker i skafferiet klarar familjen en vecka utan att handla – och utan
        att äta något ni inte tycker om.
      </p>

      <h2>Så mycket mat behöver ni</h2>
      <p>
        En vuxen behöver ungefär <strong>2 000–2 500 kilokalorier per dygn</strong>, och mer om det är kallt eller om
        man arbetar fysiskt. I en kris är det viktigare att få i sig tillräckligt med energi än att äta allsidigt. För en
        vecka blir det runt 15 000 kcal per vuxen.
      </p>
      <p>
        Tänk på att det är svårt att laga mat utan spis och att varje kastrull vatten tar av vattenförrådet. Välj därför
        mest mat som kan ätas direkt eller bara behöver hett vatten.
      </p>

      <h2>Lista: krismat som håller utan kyl</h2>
      <h3>Äts som den är</h3>
      <ul>
        <li>Knäckebröd, skorpor och kex</li>
        <li>Nötter, jordnötssmör och fröer</li>
        <li>Müsli, granola och flingor</li>
        <li>Torkad frukt och bärsoppa på tetra</li>
        <li>Konserver: makrill i tomatsås, tonfisk, sardiner, bönor, linser, kikärtor</li>
        <li>Färdiga rätter på burk eller i påse som kan ätas kalla, t.ex. ravioli och bönor i tomatsås</li>
        <li>Mjukost på tub, leverpastej på burk</li>
        <li>Långhållbar mjölk eller havredryck</li>
        <li>Choklad, energibars och godis – bra för humöret</li>
      </ul>
      <h3>Behöver bara hett vatten</h3>
      <ul>
        <li>Havregryn och gröt i påse</li>
        <li>Pulvermos och snabbnudlar</li>
        <li>Buljong, pulversoppa och te</li>
        <li>Snabbkaffe</li>
        <li>
          <Link href="/fakta/frystorkad-mat">Frystorkad friluftsmat</Link> – lätt och lång hållbarhet, men kräver
          kokande vatten
        </li>
      </ul>
      <h3>Bra att ha i botten av förrådet</h3>
      <ul>
        <li>Pasta, ris, couscous och bulgur (kort koktid är en fördel)</li>
        <li>Mjöl, socker, salt och olja</li>
        <li>Mjölkpulver och äggpulver</li>
      </ul>

      <Callout title="Glöm inte konservöppnaren" tone="straw">
        <p>
          En manuell konservöppnare, tändstickor och en bärbar spritkök eller gaskök gör stor skillnad. Ha också
          engångstallrikar och bestick, så sparar du vatten på disken.
        </p>
      </Callout>

      <p>
        Vill du ha färdiga förslag? Se <Link href="/guider/krismat-utan-tillagning">30 sorters krismat som inte behöver
        tillagas</Link> och en <Link href="/guider/krismeny-for-en-vecka">krismeny för en vecka med inköpslista</Link>.
        Livsmedelsverkets mängder per vara finns i guiden om{" "}
        <Link href="/guider/matforrad-vid-kris">matförråd vid kris</Link>.
        I <Link href="/kalkylator">kalkylatorn</Link> räknar du ut hur mycket ditt hushåll behöver.
      </p>

      <h2>Bygg ett rullande lager</h2>
      <p>
        Det vanligaste misstaget är att köpa en låda krismat, ställa den i källaren och glömma den tills allt har gått ut.
        Gör i stället förrådet till en del av vardagen: köp lite extra av det ni ändå äter, ställ det nya längst in och ta
        det äldsta först. Det kallas <Link href="/fakta/rullande-lager">rullande lager</Link>.
      </p>
      <ol>
        <li>Skriv ner fem–tio maträtter familjen gillar som kan göras av hyllvaror.</li>
        <li>Handla ingredienserna till en veckas sådana måltider, utöver vanliga inköp.</li>
        <li>Ställ dem på en egen hylla – beredskapshyllan – och märk med datum.</li>
        <li>Ta från hyllan när det passar och fyll på vid nästa inköp.</li>
      </ol>

      <h2>Laga mat utan el</h2>
      <p>
        Ett <Link href="/fakta/stormkok">stormkök</Link> med sprit eller gas räcker långt för att koka vatten till gröt,
        soppa och kaffe. Använd det utomhus eller med mycket god ventilation, och aldrig nära något som kan fatta eld.
        Grillar och gasolkök för utomhusbruk får aldrig användas inomhus på grund av risken för{" "}
        <Link href="/fakta/kolmonoxid">kolmonoxid</Link>. Har du vedspis eller en kamin med kokplatta är den guld värd.
      </p>
      <Products ids={["stormkok", "friluftsmat"]} />

      <h2>Mat i kyl och frys vid strömavbrott</h2>
      <p>
        Ät först av det som finns i kylen, sedan frysen och sist förrådet. Håll dörrarna stängda: en full frys håller
        kylan betydligt längre än en halvtom. På vintern kan du förvara mat utomhus i en låda i skuggan om det är
        minusgrader.
      </p>

      <Faq
        items={[
          {
            q: "Vilken mat ska man ha hemma i en kris?",
            a: "Mat som håller i rumstemperatur, ger mycket energi och kan ätas kall eller lagas med lite vatten. Exempel är knäckebröd, konserver med fisk och bönor, nötter, müsli, torkad frukt, havregryn, pulvermos och buljong.",
          },
          {
            q: "Hur mycket mat behöver man för en vecka?",
            a: "Räkna med 2 000–2 500 kcal per vuxen och dygn, alltså cirka 15 000 kcal per vuxen för en vecka. Barn behöver något mindre beroende på ålder.",
          },
          {
            q: "Är frystorkad mat bra som krismat?",
            a: "Den håller länge och väger lite, men kräver kokande vatten och är dyrare än vanliga konserver. Se den som ett komplement till mat som kan ätas direkt.",
          },
        ]}
      />
    </>
  );
}
