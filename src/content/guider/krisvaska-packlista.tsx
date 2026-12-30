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
        <strong>En krisväska är en packad väska som du kan ta med dig direkt om ni måste lämna hemmet</strong> – vid en
        brand, en översvämning, ett gasutsläpp eller en utrymning. Hemberedskapen hjälper er att stanna hemma, krisväskan
        hjälper er att lämna det snabbt. Den tar en kväll att packa och kan spara mycket stress.
      </p>

      <h2>När behöver man en krisväska?</h2>
      <p>
        Oftast är det säkrast att stanna hemma i en kris. Men ibland uppmanar räddningstjänsten eller länsstyrelsen
        människor att utrymma ett område, och då kan det gå fort. Du kanske bara har några minuter på dig. Har du en
        väska som står klar slipper du springa runt och leta efter laddare, mediciner och pass.
      </p>

      <h2>Packlista för krisväskan</h2>
      <h3>Det viktigaste</h3>
      <ul>
        <li>Mediciner för några dagar och en lista över alla mediciner och doser</li>
        <li>Kopior på id-handlingar, försäkringsbrev och viktiga telefonnummer på papper</li>
        <li>Kontanter i blandade valörer och ett betalkort</li>
        <li>Mobilladdare och en laddad powerbank</li>
        <li>Extra nycklar till hemmet och bilen</li>
      </ul>
      <h3>För ett eller ett par dygn</h3>
      <ul>
        <li>Vatten på flaska och mat som inte behöver lagas: nötter, bars, knäckebröd</li>
        <li>Ombyte, underställ, mössa och vantar – även på sommaren</li>
        <li>Regnkläder</li>
        <li>Ficklampa eller pannlampa med extra batterier</li>
        <li>En liten radio eller en vevradio</li>
        <li>Värmefilt (räddningsfilt)</li>
        <li>Tandborste, handsprit, våtservetter och mensskydd</li>
        <li>Glasögon eller linser</li>
      </ul>
      <h3>För barn och djur</h3>
      <ul>
        <li>Blöjor, ersättning och nappflaska</li>
        <li>Ett gosedjur, en bok eller ett kortlek</li>
        <li>Husdjurens mat, koppel, transportbur och vaccinationsintyg</li>
      </ul>

      <Callout title="Packa i en ryggsäck" tone="moss">
        <p>
          En ryggsäck lämnar händerna fria att bära barn eller leda en hund. Räkna med en väska per vuxen och låt större
          barn bära sina egna saker. Ställ väskorna nära ytterdörren eller i garderoben i hallen.
        </p>
      </Callout>
      <Products ids={["ryggsack", "raddningsfilt"]} />

      <h2>Håll väskan aktuell</h2>
      <p>
        En krisväska som packades för fem år sedan innehåller förmodligen för små kläder, gamla mediciner och tomma
        batterier. Gå igenom den två gånger om året, till exempel när klockan ställs om. Byt mat och vatten, ladda
        powerbanken och kontrollera att medicinerna inte har gått ut.
      </p>

      <h2>Bestäm vart ni ska åka</h2>
      <p>
        Väskan är bara halva planen. Bestäm också vart ni tar vägen: till släkt, vänner eller en sommarstuga. Har ni
        bil, håll tanken minst halvfull så att ni inte behöver tanka när alla andra också gör det. Läs mer i guiden om{" "}
        <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link>.
      </p>
      <Products ids={["powerbank", "vevradio"]} />

      <Faq
        items={[
          {
            q: "Vad ska finnas i en krisväska?",
            a: "Mediciner, kopior på id-handlingar och viktiga nummer, kontanter, laddare och powerbank, vatten och enkel mat, varma kläder, ficklampa, radio, värmefilt och hygienartiklar. Packa också för barn och husdjur.",
          },
          {
            q: "Vad är skillnaden mellan krisväska och hemberedskap?",
            a: "Hemberedskap är det ni behöver för att klara en vecka hemma. Krisväskan är en packad väska för de första dygnen om ni måste lämna hemmet snabbt.",
          },
          {
            q: "Hur ofta ska man gå igenom krisväskan?",
            a: "Ungefär två gånger om året. Byt ut mat, vatten och mediciner som går ut, ladda powerbanken och kontrollera att kläderna passar.",
          },
        ]}
      />
    </>
  );
}
