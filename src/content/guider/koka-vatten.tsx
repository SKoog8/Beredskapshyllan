import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Livsmedelsverket: När dricksvattnet måste kokas (faktablad)", url: "https://www.livsmedelsverket.se/globalassets/publikationsdatabas/faktablad/faktablad-kokning-av-dricksvatten.pdf" },
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
  { name: "Myndigheten för civilt försvar: Använda spritkök och tändvätska", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-skog-mark-och-tradgard/spritkok-och-tandvatska/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Koka upp vattnet tills det bubblar kraftigt med stora bubblor – då dör bakterier, virus och
        parasiter.</strong> Det är rådet från både Livsmedelsverket och Myndigheten för civilt försvar (MCF), och de anger
        ingen särskild koktid utöver det. Låt vattnet svalna i ett rent kärl innan du dricker det. Har din kommun gett en
        egen anvisning är det den som gäller.
      </p>

      <h2>Så kokar du vatten steg för steg</h2>
      <ol>
        <li>Är vattnet grumligt: låt det stå så att smutsen sjunker, och häll det genom en ren duk eller ett kaffefilter.</li>
        <li>Koka upp i kastrull eller vattenkokare tills det bubblar kraftigt.</li>
        <li>Häll upp i en väl rengjord kanna, flaska eller dunk.</li>
        <li>Låt svalna och förvara i rumstemperatur eller svalare, gärna i kylskåp om det fungerar.</li>
      </ol>

      <h2>När behöver vattnet kokas?</h2>
      <ul>
        <li>När kommunen har gått ut med en{" "}
          <Link href="/fakta/kokningsrekommendation">kokningsrekommendation</Link>.</li>
        <li>När du har hämtat vatten ute, från en sjö eller ett vattendrag.</li>
        <li>När du smälter snö eller is.</li>
        <li>När du misstänker att brunnen har påverkats, till exempel av en översvämning.</li>
      </ul>
      <p>
        Hämtar du vatten ute: ta det där vattnet rinner, eller en bit ut från stranden.
      </p>

      <h2>Vad får man använda okokt vatten till?</h2>
      <p>Det här gäller när kommunen rekommenderar att dricksvattnet kokas, enligt Livsmedelsverket:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Använd kokt vatten</th>
              <th>Okokt går bra</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Dricka och blanda saft</td><td>Koka potatis, ris och pasta</td></tr>
            <tr><td>Brygga kaffe i bryggare</td><td>Tvätta händer och ansikte</td></tr>
            <tr><td>Göra is</td><td>Duscha, men se till att små barn inte sväljer vatten</td></tr>
            <tr><td>Skölja frukt och grönsaker som äts råa</td><td>Diska i maskin på högsta temperatur</td></tr>
            <tr><td>Borsta tänderna</td><td>Tvätta kläder, städa och spola toaletten</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Många missar kaffebryggaren: den värmer inte vattnet tills det kokar, så koka vattnet först. Diskar du för hand
        ska disken torka innan den används. Undvik att bada.
      </p>

      <Callout title="Det här tar kokning inte bort" tone="brick">
        <p>
          Kokning dödar smittämnen, men tar inte bort kemikalier, bränsle eller tungmetaller. Filter och
          reningstabletter löser inte heller det. Misstänker du ett utsläpp ska du inte dricka vattnet, hur mycket du än
          kokar det. Lyssna på kommunen och hämta vatten där de anvisar.
        </p>
      </Callout>

      <h2>Koka vatten utan el</h2>
      <p>
        Vid strömavbrott behöver du ett kök som går på sprit, gas eller ved. MCF avråder från att använda spritkök
        inomhus. Måste du göra det i en kris ska ventilationen vara god, köket stå plant och långt från sådant som kan
        brinna, och lågan aldrig lämnas utan uppsikt. Grill får aldrig användas inomhus,
        eftersom glödande kol avger <Link href="/fakta/kolmonoxid">kolmonoxid</Link> som kan vara dödlig. Jämför alternativen i guiden{" "}
        <Link href="/guider/laga-mat-utan-el">laga mat utan el</Link>.
      </p>
      <p>
        Spara bränsle genom att använda lock och koka allt vatten för dagen på en gång. Prova hemma hur mycket bränsle
        som går åt för en liter, så vet du hur mycket du behöver ha.
      </p>
      <Products ids={["stormkok", "vattenreningstabletter"]} />

      <h2>Koka, filtrera eller använda tabletter?</h2>
      <p>
        Kokning är enklast att lita på, eftersom du ser när det är klart. Tabletter kräver inget bränsle men behöver tid
        att verka. Filter gör grumligt vatten klart, men många portabla filter tar inte virus. Läs mer i vår genomgång av{" "}
        <Link href="/guider/vattenfilter-for-kris">vattenfilter för kris</Link>.
      </p>

      <h2>Enklast är att ha vatten hemma</h2>
      <p>
        Med några fyllda dunkar slipper du koka de första dagarna. Räkna med tre till fem liter per person och dygn, och
        räkna ut vad ditt hushåll behöver i <Link href="/kalkylator">kalkylatorn</Link>. I{" "}
        <Link href="/guider/hur-mycket-vatten-behover-man">guiden om vatten</Link> finns råd om hur du fyller och
        förvarar det.
      </p>

      <Faq
        items={[
          {
            q: "Hur länge ska man koka vatten för att det ska bli drickbart?",
            a: "Koka upp vattnet tills det bubblar kraftigt med stora bubblor. Då dör bakterier, virus och parasiter. Livsmedelsverket och MCF anger ingen särskild koktid utöver det, men följ din kommuns anvisningar om de säger något annat.",
          },
          {
            q: "Kan man dricka sjövatten om man kokar det?",
            a: "Kokning dödar bakterier, virus och parasiter, så i en nödsituation går det. Kokning tar däremot inte bort kemiska föroreningar eller gifter, så undvik vatten nära industrier, hamnar, åkrar och vatten med algblomning.",
          },
          {
            q: "Måste man koka vattnet till kaffebryggaren?",
            a: "Ja, vid en kokningsrekommendation. Bryggaren värmer inte vattnet tills det kokar, så koka det innan du häller det i maskinen.",
          },
          {
            q: "Kan man duscha när det är kokningsrekommendation?",
            a: "Ja, men se till att små barn inte sväljer vatten, och undvik att bada.",
          },
        ]}
      />
    </>
  );
}
