import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Har du egen brunn är du inte beroende av kommunens vattenverk – men nästan alltid av el.</strong>{" "}
        Brunnspumpen och hydroforen behöver ström, och när strömmen går tar vattnet slut när trycket i tanken är förbrukat.
        Så här ordnar du vatten ändå.
      </p>

      <h2>Hur länge räcker vattnet?</h2>
      <p>
        I många hus finns en tryckkärl eller hydrofor som håller ett litet förråd av vatten under tryck. När strömmen går
        kan du tappa ut det som finns kvar – ofta bara några tiotal liter. Tappa upp det i kannor och flaskor direkt när
        strömmen försvinner, innan någon spolar toaletten.
      </p>

      <h2>Alternativ när pumpen står still</h2>
      <h3>Borrad brunn</h3>
      <p>
        En borrad brunn är djup och smal, och vattnet går i regel inte att få upp utan en pump. Lösningarna är:
      </p>
      <ul>
        <li><strong>Reservkraft till pumpen</strong> – ett elverk eller en kraftstation som klarar pumpens startström.
          Inkoppling till husets el ska göras av en behörig elinstallatör. Läs guiden om{" "}
          <Link href="/guider/elverk-for-villan">elverk för villan</Link>.</li>
        <li><strong>Handpump för borrade brunnar</strong> – finns som komplement som monteras bredvid den elektriska
          pumpen. Kräver installation och passar inte alla brunnar.</li>
      </ul>
      <h3>Grävd brunn</h3>
      <p>
        En grävd brunn är grundare och bredare. Där kan du ofta ta upp vatten med en hink och lina genom locket, eller
        montera en handpump. Var försiktig så att inget skräp faller ner.
      </p>

      <Callout title="Lagra vatten ändå" tone="fog">
        <p>
          Även med egen brunn är det klokt att ha vatten på flaska eller i dunkar för ett par dygn. Det är enklast och
          fungerar oavsett vad som händer med pumpen. Se guiden om{" "}
          <Link href="/guider/valj-vattendunk">att välja vattendunk</Link>.
        </p>
      </Callout>
      <Products ids={["vattendunk", "kraftstation"]} />

      <h2>Vattenkvaliteten</h2>
      <p>
        Brunnsvatten kan påverkas av <Link href="/guider/oversvamning-skydda-huset">översvämningar</Link>, och efter ett långt avbrott kan det stå stilla i ledningarna.
        Låt vattnet rinna en stund när pumpen startar igen. Har brunnen översvämmats eller luktar vattnet konstigt, koka
        det innan du dricker och låt analysera det. Det är bra att analysera brunnsvattnet regelbundet även i vanliga
        fall.
      </p>

      <h2>Avlopp</h2>
      <p>
        Med enskilt avlopp kan du spola toaletten med en hink vatten från en sjö eller regnvatten. Har du en pumpstation
        för avloppet fungerar den inte utan el – då gäller samma råd som i guiden om{" "}
        <Link href="/guider/toalett-utan-vatten">toalett utan vatten</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Fungerar egen brunn vid strömavbrott?",
            a: "Oftast inte, eftersom brunnspumpen behöver el. Du kan tappa ut det vatten som finns i tryckkärlet, och sedan behövs reservkraft, en handpump eller lagrat vatten.",
          },
          {
            q: "Kan man ta upp vatten ur en borrad brunn för hand?",
            a: "Det kräver en särskild handpump som monteras i brunnen. Ur en grävd brunn går det ofta att ta upp vatten med hink och lina.",
          },
        ]}
      />
    </>
  );
}
