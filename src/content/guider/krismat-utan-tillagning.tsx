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
        <strong>Krismat utan tillagning är mat som går att äta direkt ur förpackningen</strong> – utan spis, utan vatten
        och utan kyl. Den är grunden i ett bra förråd, eftersom den fungerar även om du inte har bränsle eller måste spara
        på vattnet. Här är 30 exempel.
      </p>

      <h2>30 exempel på mat som inte behöver lagas</h2>
      <h3>Bröd och spannmål</h3>
      <ol>
        <li>Knäckebröd</li>
        <li>Skorpor</li>
        <li>Rågkakor och tunnbröd i förpackning</li>
        <li>Müsli och granola</li>
        <li>Flingor</li>
        <li>Kex och riskakor</li>
      </ol>
      <h3>Protein</h3>
      <ol start={7}>
        <li>Makrill i tomatsås</li>
        <li>Tonfisk på burk</li>
        <li>Sardiner</li>
        <li>Färdigkokta bönor, linser och kikärtor på burk</li>
        <li>Leverpastej på burk</li>
        <li>Köttbullar eller korv på burk</li>
        <li>Jordnötssmör</li>
        <li>Mjukost på tub</li>
        <li>Hårdost – håller länge utan kyl när det är svalt</li>
        <li>Torkat kött, till exempel beef jerky</li>
      </ol>
      <h3>Energi och fett</h3>
      <ol start={17}>
        <li>Nötter och mandlar</li>
        <li>Fröer, till exempel solros- och pumpafrön</li>
        <li>Energibars och proteinbars</li>
        <li>Choklad</li>
        <li>Torkad frukt: aprikoser, russin, dadlar</li>
      </ol>
      <h3>Frukt och grönt</h3>
      <ol start={22}>
        <li>Fruktkonserver</li>
        <li>Klämmisar med fruktpuré</li>
        <li>Majs och ärtor på burk</li>
        <li>Rödbetor och inlagd gurka</li>
        <li>Äpplen, morötter och potatis som tål förvaring i svalt</li>
      </ol>
      <h3>Dryck</h3>
      <ol start={27}>
        <li>Långhållbar mjölk eller havredryck</li>
        <li>Juice på tetra</li>
        <li>Färdig bärsoppa eller nyponsoppa</li>
        <li>Färdiga rätter på burk som går att äta kalla, som ravioli eller bönor i tomatsås</li>
      </ol>

      <Callout title="Kolla att förpackningen går att öppna" tone="straw">
        <p>
          Välj burkar med öppningsring när det går, och ha alltid en manuell konservöppnare i förrådet. Ät öppnade
          konserver samma dag om du inte har kyl.
        </p>
      </Callout>
      <Products ids={["konservoppnare"]} />

      <h2>Hur sätter man ihop måltider?</h2>
      <p>
        Kombinera något mättande (knäckebröd, müsli), något med protein (fisk, bönor, leverpastej) och något gott
        (choklad, torkad frukt). En frukost kan vara müsli med långhållbar mjölk, en lunch knäckebröd med makrill och
        inlagd gurka, en middag kalla bönor i tomatsås med korv. Se vår{" "}
        <Link href="/guider/krismeny-for-en-vecka">krismeny för en vecka</Link> för en hel plan.
      </p>

      <h2>Tänk på saltet och vattnet</h2>
      <p>
        Mycket konserverad mat är salt, och salt mat gör att du behöver dricka mer. Blanda med mindre salta alternativ och
        räkna med vatten. Läs mer om <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vilken mat kan man äta utan att laga den i en kris?",
            a: "Knäckebröd, müsli, konserver med fisk, bönor och kött, leverpastej, jordnötssmör, nötter, torkad frukt, energibars, fruktkonserver och långhållbar mjölk är exempel på mat som kan ätas direkt.",
          },
          {
            q: "Kan man äta konserver kalla?",
            a: "Ja. Konserver är redan tillagade och går att äta kalla direkt ur burken. Ät upp en öppnad burk samma dag om du inte har kyl.",
          },
        ]}
      />
    </>
  );
}
