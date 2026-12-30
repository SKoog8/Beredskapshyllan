import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Mat", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/mat/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Att laga mat utan el betyder i praktiken att kunna koka vatten</strong> – till gröt, soppa, frystorkad
        mat, kaffe och för att rena vatten. Här går vi igenom alternativen: stormkök, gaskök, vedspis och grill, och hur
        du använder dem säkert.
      </p>

      <h2>Alternativen</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kök</th>
              <th>Fördelar</th>
              <th>Nackdelar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Spritkök (T-röd)</td>
              <td>Enkelt, tåligt, billigt bränsle som är lätt att lagra</td>
              <td>Långsammare. Lågan syns dåligt i dagsljus.</td>
            </tr>
            <tr>
              <td>Gaskök</td>
              <td>Snabbt, lätt att reglera</td>
              <td>Sämre i stark kyla med vissa gasblandningar. Behållarna tar slut.</td>
            </tr>
            <tr>
              <td>Vedspis eller kamin med kokplatta</td>
              <td>Ger värme samtidigt. Gratis bränsle om du har ved.</td>
              <td>Kräver godkänd eldstad och torr ved.</td>
            </tr>
            <tr>
              <td>Grill</td>
              <td>Finns hemma hos många</td>
              <td>Endast utomhus – aldrig inomhus eller i garage.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Products ids={["stormkok"]} />

      <h2>Säkerheten först</h2>
      <ul>
        <li>Laga mat utomhus eller med mycket god ventilation. All förbränning förbrukar syre och kan bilda{" "}
          <Link href="/fakta/kolmonoxid">kolmonoxid</Link>.</li>
        <li>Ställ köket stadigt på ett obrännbart underlag, långt från gardiner och papper.</li>
        <li>Lämna aldrig köket obevakat och håll barn på avstånd.</li>
        <li>Fyll aldrig på sprit i ett varmt spritkök.</li>
        <li>Ha en brandfilt eller ett grytlock nära till hands.</li>
      </ul>
      <Callout title="Grill och utomhuskök hör hemma ute" tone="brick">
        <p>
          Kolgrillar, gasolgrillar och kök som är gjorda för utomhusbruk får aldrig användas inomhus, inte heller i
          garage eller förråd. De bildar kolmonoxid som kan vara dödlig.
        </p>
      </Callout>

      <h2>Hur mycket bränsle behövs?</h2>
      <p>
        Det beror på kök, kastrull, vind och temperatur. Pröva hemma: koka upp en liter vatten och se hur mycket bränsle
        det tar. Räkna sedan med hur många liter ni kokar per dag – till gröt, mat, kaffe och eventuellt vattenrening –
        och köp bränsle för en vecka med marginal.
      </p>
      <p>
        Tänk på reglerna för förvaring. I en lägenhet i ett flerbostadshus med flera våningar får du inne i lägenheten
        bara ha behållare som rymmer högst 5 liter brandfarlig gas och högst 5 liter brandfarlig vätska. Alla gränser finns i
        guiden om att <Link href="/guider/forvara-bensin-hemma">förvara bränsle hemma</Link>.
      </p>

      <h2>Spara bränsle</h2>
      <ul>
        <li>Använd lock på kastrullen och vindskydd runt köket.</li>
        <li>Blötlägg pasta, ris och linser i förväg så går koktiden ner.</li>
        <li>Koka upp och låt sedan maten dra i en termos eller under en filt – höbox-metoden.</li>
        <li>Välj mat som bara behöver hett vatten, som gröt, pulvermos och nudlar.</li>
      </ul>
      <p>
        Se <Link href="/guider/krismeny-for-en-vecka">krismenyn för en vecka</Link> för maträtter som passar.
      </p>
      <Products ids={["termos"]} />

      <Faq
        items={[
          {
            q: "Hur lagar man mat vid strömavbrott?",
            a: "Med ett stormkök, gaskök eller en vedspis. Använd stormkök och gaskök utomhus eller med mycket god ventilation, och aldrig en grill inomhus.",
          },
          {
            q: "Får man använda stormkök inomhus?",
            a: "Bara med mycket god ventilation, under uppsikt och på ett stabilt, obrännbart underlag. Det säkraste är att laga mat utomhus.",
          },
        ]}
      />
    </>
  );
}
