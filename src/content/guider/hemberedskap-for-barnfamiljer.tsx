import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Hemberedskap för barnfamiljer är vanlig hemberedskap plus det som små människor behöver</strong>:
        ersättning, blöjor, rätt mediciner, värme – och trygghet. Barn märker när vuxna är stressade. En plan och några
        saker på hyllan gör att ni kan ta en kris lugnt, och kanske till och med göra ett äventyr av den.
      </p>

      <h2>Det här behöver barnen extra</h2>
      <ul>
        <li><strong>Bebisar:</strong> ersättning eller välling, nappflaskor, blöjor, våtservetter och salva för en vecka.
          Pulverersättning behöver rent vatten – räkna med det i vattenförrådet.</li>
        <li><strong>Mat:</strong> sådant barnen faktiskt äter. Klämmisar, flingor, skorpor och favoritkex fungerar bättre
          än konserverad makrill.</li>
        <li><strong>Mediciner:</strong> febernedsättande för barn i rätt dos, vätskeersättning och termometer.</li>
        <li><strong>Värme:</strong> en sovsäck per barn, extra underställ och mössa. Barn kyls ner snabbare än vuxna.</li>
        <li><strong>Sysselsättning:</strong> böcker, kortlek, spel, pyssel och en pannlampa var – det är spännande att ha
          egen lampa.</li>
      </ul>

      <Callout title="Räkna rätt på vattnet" tone="fog">
        <p>
          Barn behöver också 3–5 liter vatten per dygn när man räknar med matlagning och hygien. Lägg till det som går åt
          till ersättning och diskning av flaskor. <Link href="/kalkylator">Beredskapskalkylatorn</Link> räknar med
          barnen.
        </p>
      </Callout>
      <Products ids={["febertermometer", "pannlampa"]} />

      <h2>Prata med barnen – lagom mycket</h2>
      <p>
        Barn kan ha hört om krig och kriser i skolan eller på nätet. Berätta att ni har förberett er för att man ska
        kunna klara sig om strömmen går, på samma sätt som man har brandvarnare. Låt dem hjälpa till att packa
        krisväskan och välja mat till förrådet. Det som är bekant är mindre skrämmande.
      </p>
      <p>
        Gör gärna en "strömlös kväll" hemma: släck lamporna, laga mat på stormköket, läs med pannlampa och lyssna på
        radio. Ni lär er vad som fungerar, och barnen får ett minne som inte är läskigt.
      </p>

      <h2>Bestäm vad som gäller om ni inte är tillsammans</h2>
      <ul>
        <li>Vem hämtar barnen på förskolan eller skolan om mobilen inte fungerar?</li>
        <li>Var möts ni om ni inte kan ta er hem?</li>
        <li>Kan barnen ert telefonnummer utantill? Skriv det på en lapp i ryggsäcken.</li>
        <li>Vilka grannar eller vänner kan ta hand om barnen i en nödsituation?</li>
      </ul>
      <p>
        Fråga också förskolan eller skolan vilken krisplan de har. Fyll i vår mall för en{" "}
        <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link>, och se vår{" "}
        <Link href="/guider/krisvaska-packlista">packlista för krisväskan</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad behöver en bebis i en kris?",
            a: "Ersättning eller bröstmjölk, nappflaskor och rent vatten, blöjor, våtservetter, salva, varma kläder och en sovsäck eller filtar. Ha också febernedsättande i rätt dos och en termometer.",
          },
          {
            q: "Hur pratar man med barn om kris och beredskap?",
            a: "Lugnt och konkret. Förklara att ni har förberett er så att familjen klarar sig om strömmen eller vattnet försvinner, på samma sätt som man har brandvarnare. Låt barnen vara med och packa.",
          },
        ]}
      />
    </>
  );
}
