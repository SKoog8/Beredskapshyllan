import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Stormar", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/extremvader-och-naturolyckor/stormar-och-ovader/stormar-och-ovader/" },
  { name: "Krisinformation.se: Strömavbrott", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/stromavbrott/" },
  { name: "SMHI: Varningar och meddelanden", url: "https://www.smhi.se/kunskapsbanken/meteorologi/varningar-och-meddelanden" },
  { name: "Boverket: Så skyddar du din fastighet vid oväder", url: "https://www.boverket.se/sv/byggande/sakerhet/sa-skyddar-du-din-fastighet/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Inför en storm ska du ta in eller surra fast lösa saker utomhus, ladda mobiler och powerbanks, ha vatten
        hemma och planera för att kunna stanna inne.</strong> De flesta strömavbrott orsakas av extremt väder som storm,
        åska och kraftigt snöfall. Därför handlar stormberedskap lika mycket om att klara sig utan el som om att skydda
        huset.
      </p>

      <h2>Gul, orange och röd varning – vad betyder de?</h2>
      <p>
        SMHI varnar i tre nivåer efter hur stora konsekvenser vädret väntas få där du är. Gränserna skiljer sig åt mellan
        olika delar av landet.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Varning</th>
              <th>Innebär</th>
              <th>Det här gör du</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gul</td>
              <td>Konsekvenser för samhället, vissa risker för allmänheten</td>
              <td>Följ vädret och minska risken för skador</td>
            </tr>
            <tr>
              <td>Orange</td>
              <td>Allvarliga konsekvenser, fara för allmänheten</td>
              <td>Överväg att avstå från sådant som utsätter dig för risk</td>
            </tr>
            <tr>
              <td>Röd</td>
              <td>Mycket allvarliga konsekvenser, stor fara för allmänheten</td>
              <td>Avstå helt från sådant som utsätter dig för risk</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Förbered dig redan vid gul varning. Varningsnivån kan ändras när prognosen uppdateras.</p>

      <h2>Checklista före stormen</h2>
      <Callout title="Gör det här när SMHI har varnat" tone="straw">
        <ul>
          <li>Ta in eller surra fast studsmatta, trädgårdsmöbler, redskap och krukor</li>
          <li>Dra in markiser och stäng fönster och dörrar ordentligt</li>
          <li>Rensa brunnar från löv om det också väntas mycket regn</li>
          <li>Ladda mobiler, datorer och powerbanks</li>
          <li>Fyll dunkar och flaskor med vatten</li>
          <li>Tanka bilen eller ladda elbilen, och parkera inte under träd</li>
          <li>Lägg fram ficklampor, batterier och radio</li>
          <li>Ta reda på var närmaste brandstation ligger</li>
        </ul>
      </Callout>
      <p>
        Har du egen brunn slutar pumpen när strömmen går, så fyll vatten i tid. Hur mycket ni behöver räknar du ut i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>
      <Products ids={["spannband", "powerbank", "ficklampa", "batteriradio"]} />

      <h2>Huset och tomten: gör det före stormsäsongen</h2>
      <p>
        Stormvindar kan fälla träd och riva loss takpannor, och i värsta fall tak och väggskivor. Kontrollera huset en
        lugn dag: sitter takpannor, plåt och stuprör fast? Finns det träd som kan falla mot huset eller en ledning? Låt
        en fackman fälla träd nära hus, och kontakta elnätsföretaget om trädet står nära en elledning.
      </p>
      <p>
        När det redan blåser är det för sent. Gå inte upp på taket och håll dig borta från väggar där något håller på att
        lossna. Skador på huset går att laga efteråt.
      </p>

      <h2>Under stormen</h2>
      <ul>
        <li>Stanna inomhus. Grenar och träd som faller är den stora faran.</li>
        <li>Undvik att köra bil.</li>
        <li>Lyssna på Sveriges Radio P4 och följ SMHI:s varningar.</li>
        <li>Går strömmen: kontrollera säkringarna, och hör med elnätsföretaget om det är ett större avbrott.</li>
        <li>Fyll på med vatten från kranen om avbrottet har pågått mer än en timme.</li>
      </ul>
      <p>
        Steg för steg när det blir mörkt och kallt finns i guiderna om{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning</Link> och{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">att hålla värmen</Link>.
      </p>

      <h2>Efter stormen</h2>
      <Callout title="Håll dig borta från nedfallna elledningar" tone="brick">
        <p>
          En ledning på marken kan vara strömförande och livsfarlig, även om det är strömavbrott i området. Gå inte nära,
          varna andra och ring 112 om det finns fara för liv. Anmäl annars till elnätsföretaget.
        </p>
      </Callout>
      <ul>
        <li>Vänta med att gå ut tills du är säker på att det har lugnat sig. Det kan komma nya vindbyar.</li>
        <li>Var mycket försiktig i skogen. Skadade träd kan falla plötsligt.</li>
        <li>Se över vind och krypgrund så att blöta ställen torkar snabbt.</li>
        <li>Fotografera skador och kontakta försäkringsbolaget.</li>
        <li>Slå inte på allt elektriskt på en gång när strömmen kommer tillbaka, och kontrollera att spisen är av.</li>
      </ul>
      <p>
        Väntas det mycket regn eller högt vatten också? Läs{" "}
        <Link href="/guider/oversvamning-skydda-huset">så skyddar du huset mot översvämning</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad ska man göra inför en storm?",
            a: "Ta in eller surra fast lösa föremål, dra in markiser, ladda mobiler och powerbanks, fyll vatten i dunkar och ta fram ficklampa och radio. Planera för att kunna stanna inne tills det har lugnat sig.",
          },
          {
            q: "Vad betyder orange varning från SMHI?",
            a: "Att vädret kan få allvarliga konsekvenser för samhället och vara en fara för allmänheten. Du bör överväga att avstå från aktiviteter som utsätter dig för risk. Röd är den allvarligaste nivån.",
          },
          {
            q: "Vad gör man om en elledning ligger på marken?",
            a: "Håll dig långt borta och varna andra. Ledningen kan vara strömförande även vid strömavbrott. Ring 112 om det finns fara för liv, annars elnätsföretaget.",
          },
        ]}
      />
    </>
  );
}
