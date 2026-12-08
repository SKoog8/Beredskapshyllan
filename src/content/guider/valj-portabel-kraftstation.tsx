import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En portabel kraftstation är ett stort uppladdningsbart batteri med vanliga 230-voltsuttag, USB och ofta
        solcellsingång.</strong> Den är tyst och avgasfri, så den kan stå inomhus, och den kan driva lampor, router,
        laptop och laddare i flera dygn. Här är hur du räknar ut vilken storlek du behöver och vad du ska titta efter.
      </p>

      <h2>Räkna ut storleken</h2>
      <p>
        Kapaciteten anges i <strong>wattimmar (Wh)</strong>. Räkna så här: effekt i watt gånger antal timmar per dag. Ett
        exempel för ett dygn:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Apparat</th>
              <th>Effekt (ungefär)</th>
              <th>Timmar</th>
              <th>Wh</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Router</td><td>10 W</td><td>12</td><td>120</td></tr>
            <tr><td>Två LED-lampor</td><td>2 × 7 W</td><td>5</td><td>70</td></tr>
            <tr><td>Laddning av tre mobiler</td><td>–</td><td>–</td><td>ca 60</td></tr>
            <tr><td>Laptop</td><td>50 W</td><td>2</td><td>100</td></tr>
            <tr><td><strong>Summa</strong></td><td></td><td></td><td><strong>ca 350</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Lägg till 10–20 procent för förluster i omvandlingen till 230 volt. I exemplet räcker en station på 500 Wh ungefär
        ett dygn, och en på 1 000 Wh omkring två–tre dygn. Effekterna är exempel – kontrollera dina egna apparaters
        märkskylt.
      </p>
      <Callout title="Vad den inte klarar" tone="brick">
        <p>
          Element, värmefläktar, vattenkokare, spisar och värmepumpar drar mycket ström och tömmer en kraftstation på
          kort tid – eller klarar den inte alls. Använd den till ljus, kommunikation och laddning, inte till värme.
        </p>
      </Callout>

      <h2>Det här ska du titta efter</h2>
      <ul>
        <li><strong>Kapacitet (Wh)</strong> som räcker för ditt behov.</li>
        <li><strong>Uteffekt (W)</strong> – den högsta effekt stationen kan leverera samtidigt.</li>
        <li><strong>Ren sinusvåg</strong> på 230 V-uttagen, så att känslig elektronik fungerar.</li>
        <li><strong>LiFePO4-batteri</strong> (litiumjärnfosfat) håller fler laddcykler och anses ofta stabilare än andra
          litiumbatterier.</li>
        <li><strong>Solcellsingång</strong> med tillräcklig effekt, så att den kan laddas under ett långt avbrott.</li>
        <li><strong>Självurladdning</strong> – hur länge stationen behåller laddningen när den står oanvänd.</li>
      </ul>
      <Products ids={["kraftstation", "solcellsladdare"]} />

      <h2>Kraftstation eller elverk?</h2>
      <p>
        En kraftstation är tyst, ren och kan stå inne, men har begränsad energi. Ett elverk ger mer energi så länge det
        finns bränsle, men måste stå utomhus. För de flesta hushåll räcker en kraftstation och powerbanks. Läs om
        alternativet i <Link href="/guider/elverk-for-villan">elverk för villan</Link>, och om mindre lösningar i{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur stor kraftstation behöver man?",
            a: "Räkna effekt gånger timmar för det du vill driva och lägg till 10–20 procent för förluster. För router, lampor, mobilladdning och en laptop räcker 500 Wh ungefär ett dygn.",
          },
          {
            q: "Kan en kraftstation driva ett element?",
            a: "Bara en kort stund, om alls. Element och andra värmeapparater drar mycket ström. Använd kraftstationen till ljus, kommunikation och laddning.",
          },
          {
            q: "Får man använda kraftstation inomhus?",
            a: "Ja. En batteridriven kraftstation ger inga avgaser och kan användas inomhus, till skillnad från ett bensindrivet elverk.",
          },
        ]}
      />
    </>
  );
}
