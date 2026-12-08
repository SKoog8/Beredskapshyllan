import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tvätt och toalett i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/hygien-tvatt-och-toalett/" },
];

export default function Content() {
  return (
    <>
      <p>
        Det är lätt att glömma bort, men när vattnet slutar komma ur kranen går det inte heller att spola. Att hälla
        dricksvatten i toaletten är slöseri, och i ett avloppsnät som inte fungerar kan det till och med svämma över. En
        enkel nödtoalett löser problemet – och god hygien förhindrar att magsjuka sprids.
      </p>

      <h2>Så gör du en nödtoalett</h2>
      <p>Du behöver:</p>
      <ul>
        <li>En hink med lock, eller den vanliga toalettstolen</li>
        <li>Kraftiga sopsäckar eller soppåsar</li>
        <li>Något som binder vätska och lukt: kattsand, torvströ, sågspån eller färdiga absorberande påsar</li>
        <li>Toalettpapper, våtservetter och handsprit</li>
      </ul>
      <ol>
        <li>
          Använder du toalettstolen: stäng av vattnet till toaletten och töm stolen så gott det går. Lägg en sopsäck
          under sitsen.
        </li>
        <li>Lägg en påse i hinken eller i den första sopsäcken – dubbla påsar är tryggare.</li>
        <li>Strö i ett lager kattsand eller torvströ i botten.</li>
        <li>Strö på ett nytt lager efter varje besök så att lukten och vätskan binds.</li>
        <li>Knyt ihop påsen när den är ungefär halvfull, så att den inte går sönder när du bär den.</li>
      </ol>
      <Products ids={["torrdass-pasar"]} />

      <h2>Vad gör man med påsarna?</h2>
      <p>
        Förvara de ihopknutna påsarna i en tät behållare, till exempel en soptunna med lock, svalt och avskilt från
        bostaden. Kommunen informerar om hur avfallet ska tas om hand om ett avbrott blir långvarigt. Har du trädgård
        och möjlighet kan kommunen ge råd om att gräva ner avfallet – men gör det inte nära brunnar eller vattendrag.
      </p>

      <Callout title="Har du egen brunn och avlopp?" tone="fog">
        <p>
          Med enskilt avlopp kan du ofta spola med en hink vatten från en sjö eller med regnvatten – men brunnspumpen
          behöver el, så dricksvattnet ska inte användas till spolning.
        </p>
      </Callout>

      <h2>Hygien utan rinnande vatten</h2>
      <ul>
        <li>
          <strong>Händerna först.</strong> Handsprit efter toalettbesök och före mat är det viktigaste för att undvika
          magsjuka.
        </li>
        <li>
          <strong>Tvätta kroppen i etapper.</strong> En tvättlapp och en liten skål vatten räcker långt. Våtservetter är
          ett bra komplement.
        </li>
        <li>
          <strong>Tänder.</strong> Borsta med en mugg vatten.
        </li>
        <li>
          <strong>Disk.</strong> Använd engångstallrikar och diska i en balja. Disk- och tvättvatten kan återanvändas
          till att spola nödtoaletten om du har ett fungerande avlopp.
        </li>
        <li>
          <strong>Mens och blöjor.</strong> Ha ett lager mensskydd och blöjor för minst en vecka.
        </li>
      </ul>
      <p>
        Mer om att lagra vatten finns i guiden{" "}
        <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten behöver man i en kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur gör man om toaletten inte går att spola?",
            a: "Gör en nödtoalett: lägg en kraftig soppåse i en hink eller under toalettsitsen, strö i kattsand, torvströ eller sågspån och strö på mer efter varje besök. Knyt ihop påsen när den är halvfull och förvara den avskilt.",
          },
          {
            q: "Kan man spola toaletten med en hink vatten?",
            a: "Det går om avloppet fungerar, men använd inte dricksvatten. Om avloppsnätet inte fungerar ska du inte spola alls, eftersom det kan svämma över.",
          },
        ]}
      />
    </>
  );
}
