import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Livsmedelsverket: Matförråd inför kris", url: "https://www.livsmedelsverket.se/beredskap/hemberedskap-privatperson/matforrad/" },
  { name: "Livsmedelsverket: Matförrådslista och menyförslag (pdf, 2022)", url: "https://www.livsmedelsverket.se/globalassets/publikationsdatabas/broschyrer-foldrar/livsmedel-vid-kris-matforradslista-print.pdf" },
  { name: "Livsmedelsverket: Laga mat under ett elavbrott", url: "https://www.livsmedelsverket.se/beredskap/hemberedskap-privatperson/laga-mat-utan-el/" },
  { name: "Livsmedelsverket: Dricksvatten i dunk", url: "https://www.livsmedelsverket.se/beredskap/hemberedskap-privatperson/dricksvatten-i-dunk/" },
  { name: "Myndigheten för civilt försvar: Tillgång till mat i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/mat/tillgang-till-mat-i-kris/" },
  { name: "Myndigheten för civilt försvar: Grilla på tomt eller balkong", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/grilla-pa-tomt-eller-balkong/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett matförråd vid kris är mat som håller i rumstemperatur och räcker till hela hushållet i minst en
        vecka, utan att ni behöver handla.</strong> Livsmedelsverket har tagit fram en exempellista med mängder för en
        vuxen. Här är den i tabellform, med råd om hur du räknar om den till ditt hushåll.
      </p>

      <h2>Vad ska finnas i matförrådet?</h2>
      <p>
        Det ska finnas torrvaror, konserver, bröd, pålägg, fett och något sött. Mängderna nedan kommer från
        Livsmedelsverkets matförrådslista (2022) och är ungefärliga. De gäller en genomsnittlig vuxen i en vecka.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vara</th>
              <th>En vuxen, en vecka</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Hårt bröd och kex</td><td>550 g</td></tr>
            <tr><td>Mjukt bröd med lång hållbarhet, t.ex. tortilla</td><td>80 g</td></tr>
            <tr><td>Havregryn, rågflingor, frukostflingor eller mjöl</td><td>350 g</td></tr>
            <tr><td>Snabbtillagad pasta, nudlar, matgryn eller ris</td><td>500 g</td></tr>
            <tr><td>Pulverpotatismos</td><td>100 g pulver</td></tr>
            <tr><td>Pulversoppa</td><td>1 påse</td></tr>
            <tr><td>Kött- och fiskkonserver</td><td>1 150 g</td></tr>
            <tr><td>Soppkonserver</td><td>750 g, cirka tre burkar</td></tr>
            <tr><td>Ätfärdiga bönor och linser</td><td>265 g</td></tr>
            <tr><td>Grönsakskonserver</td><td>1 000 g</td></tr>
            <tr><td>Frukt- och bärkonserver</td><td>730 g</td></tr>
            <tr><td>Fruktkräm, blåbärs- eller nyponsoppa, färdigblandad</td><td>300 g</td></tr>
            <tr><td>Mjölk eller växtdryck som tål rumstemperatur</td><td>2 liter</td></tr>
            <tr><td>Mjukost eller annat hållbart pålägg</td><td>1 stor tub</td></tr>
            <tr><td>Olja</td><td>3–4 dl</td></tr>
            <tr><td>Sylt, fruktmos eller marmelad</td><td>240 g</td></tr>
            <tr><td>Mandel, nötter eller frön</td><td>265 g</td></tr>
            <tr><td>Torkad frukt</td><td>155 g</td></tr>
            <tr><td>Choklad och energibars</td><td>100 g</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Mjölken kan vara UHT-behandlad eller i pulverform. 100 gram torrmjölkspulver motsvarar en liter mjölk. Bra att ha
        utöver listan är kaffe, te, socker, honung, joderat salt, buljong, tomatpuré och kryddor.
      </p>

      <h2>Hur räknar du om listan till din familj?</h2>
      <p>
        Börja med att multiplicera mängderna med antalet vuxna, och justera sedan. Två vuxna behöver till exempel ungefär
        1 100 gram hårt bröd och 2 300 gram kött- och fiskkonserver för en vecka.
      </p>
      <p>
        Enligt Livsmedelsverket behöver en vuxen med låg till medelhög aktivitetsnivå ungefär 1 800–2 800 kilokalorier
        per dag. Barn och unga varierar från 1 100 till 3 000 beroende på ålder, så en tonåring kan behöva lika mycket som
        en vuxen eller mer. I <Link href="/kalkylator">kalkylatorn</Link> får du en uppskattning för hela hushållet.
      </p>
      <p>Lägg också till det som är särskilt för er:</p>
      <ul>
        <li>specialkost och mat som fungerar vid allergier</li>
        <li>barnmat, välling, gröt och eventuell modersmjölksersättning</li>
        <li>mat till <Link href="/guider/beredskap-for-husdjur">husdjur</Link> för minst en vecka</li>
      </ul>

      <h2>Vad kännetecknar bra mat för förrådet?</h2>
      <p>
        Bra förrådsmat mättar, kräver lite vatten och är sådant ni redan äter. Livsmedelsverket råder dig att välja mat som
        går snabbt att laga eller kan ätas direkt. Kontrollera att konserven får stå i rumstemperatur – det står på
        förpackningen.
      </p>
      <p>
        Välj hellre flera små förpackningar än en stor. Utan kyl håller en öppnad förpackning kanske inte så länge.
      </p>

      <Callout title="Mer än mat" tone="straw">
        <p>
          Räkna med tre till fem liter vatten per vuxen och dygn till dryck, matlagning och enkel hygien. Ha också en
          konservöppnare, tändstickor och ett stormkök med bränsle. Laga helst mat utomhus. Använd aldrig grillen inomhus: glödande
          kol ger <Link href="/fakta/kolmonoxid">kolmonoxid</Link>, som varken syns eller luktar.
        </p>
      </Callout>
      <Products ids={["stormkok", "vattendunk", "konservoppnare"]} />

      <h2>Hur bygger du upp matförrådet steg för steg?</h2>
      <p>Handla lite extra när du ändå är i butiken, i stället för att köpa allt på en gång.</p>
      <ol>
        <li>Gå igenom skafferiet och jämför med tabellen. En del har du troligen redan.</li>
        <li>Skriv en lista på det som saknas och byt ut sådant ni inte tycker om.</li>
        <li>Köp först mat som kan ätas direkt, så att förrådet fungerar även utan värme och extra vatten.</li>
        <li>Fyll på med varor som behöver kokas.</li>
        <li>Använd varorna i vardagen och ersätt dem, som ett{" "}
          <Link href="/fakta/rullande-lager">rullande lager</Link>.</li>
      </ol>

      <h2>Kan man äta maten efter bäst före-datum?</h2>
      <p>
        Ja, om förpackningen är oskadd och har förvarats rätt. Titta, lukta och smaka, råder Livsmedelsverket. Det gäller
        bäst före – inte sista förbrukningsdag. Läs mer om{" "}
        <Link href="/guider/hallbarhet-bast-fore">bäst före och hållbarhet</Link>.
      </p>
      <p>
        Vill du ha förslag på måltider finns en <Link href="/guider/krismeny-for-en-vecka">krismeny för en vecka</Link>.
        Livsmedelsverkets pdf har också en egen veckomeny som bygger på listan ovan.
      </p>

      <Faq
        items={[
          {
            q: "Hur länge ska matförrådet räcka?",
            a: "Minst en vecka. Det är rådet från både Livsmedelsverket och Myndigheten för civilt försvar, och det gäller alla i hushållet.",
          },
          {
            q: "Hur mycket konserver behöver en person för en vecka?",
            a: "Livsmedelsverkets exempellista för en vuxen har 1 150 gram kött- och fiskkonserver, 1 000 gram grönsakskonserver, 750 gram soppkonserver, 730 gram frukt- och bärkonserver och 265 gram ätfärdiga bönor och linser.",
          },
          {
            q: "Måste man köpa särskild krismat?",
            a: "Nej. Vanlig mat som ni brukar äta, håller i rumstemperatur och är lätt att laga passar bra. Handla lite extra då och då och använd varorna i vardagen.",
          },
        ]}
      />
    </>
  );
}
