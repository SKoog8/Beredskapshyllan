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
        Ett strömavbrott på några timmar är mest ett irritationsmoment. Ett avbrott på flera dygn – som efter stormarna
        Gudrun och Per eller Alfrida – påverkar allt: ljus, värme, vatten, matlagning och möjligheten att få information.
        Med rätt saker hemma blir det mycket lättare att klara. Har SMHI varnat för oväder? Börja med{" "}
        <Link href="/guider/forbered-huset-for-storm">checklistan inför storm</Link>.
        Är strömmen redan borta? Följ guiden om{" "}
        <Link href="/guider/langvarigt-stromavbrott">långvarigt strömavbrott timme för timme</Link>.
      </p>

      <h2>Ljus: pannlampor först</h2>
      <p>
        Det första som händer en vintereftermiddag är att det blir mörkt. Pannlampor är det praktiskaste ljuset, eftersom
        du har händerna fria när du lagar mat, tar hand om barn eller letar i förrådet. Ha en per person.
      </p>
      <ul>
        <li>Välj lampor som går på samma batterityp, till exempel AAA, så räcker förrådet till alla.</li>
        <li>En lykta eller ett par batteridrivna LED-ljus ger stämningsljus i rummet ni samlas i.</li>
        <li>Levande ljus är mysigt men en brandrisk – aldrig utan uppsikt, och aldrig nära gardiner eller filtar. Så
          använder du <Link href="/guider/stearinljus-vid-stromavbrott">stearinljus och värmeljus säkert</Link>.</li>
        <li>Kontrollera att brandvarnarna har batterier som fungerar.</li>
      </ul>
      <Products ids={["pannlampa"]} />

      <h2>Batterier: lagom många av rätt sort</h2>
      <p>
        Gör en lista över vad som går på batterier i krisförrådet: radio, pannlampor, ficklampor, kolmonoxidvarnare. Köp
        batterier till alla – och lite till. Alkaliska och litiumbatterier håller länge i förrådet; litium klarar
        dessutom kyla bättre. Förvara dem svalt och torrt, och använd de äldsta först.
      </p>

      <h2>Laddning: powerbank, sol och kraftstation</h2>
      <h3>Powerbanks</h3>
      <p>
        En <Link href="/fakta/powerbank">powerbank</Link> på 20 000 mAh räcker ofta till tre–fyra laddningar av en vanlig
        mobil. Ha minst en per vuxen och ladda dem några gånger per år, eftersom de sakta tappar laddning.
      </p>
      <h3>Solcellsladdare</h3>
      <p>
        En vikbar <Link href="/fakta/solcellsladdare">solcellsladdare</Link> fyller på powerbanken under ett långt
        avbrott. Den fungerar bäst från vår till höst – på vintern, särskilt i norra Sverige, ger den betydligt mindre.
      </p>
      <h3>Portabel kraftstation</h3>
      <p>
        En <Link href="/fakta/portabel-kraftstation">portabel kraftstation</Link> är ett stort batteri med vanliga
        eluttag. Den är tyst, avgasfri och kan stå inomhus, och driver till exempel lampor, router, laptop eller en
        CPAP-apparat. Kapaciteten anges i wattimmar: en station på 1 000 Wh kan i teorin driva en sak som drar 50 watt i
        ungefär 20 timmar, minus förluster.
      </p>
      <Products ids={["powerbank", "solcellsladdare", "kraftstation"]} />

      <h2>Elverk – bra men kräver respekt</h2>
      <p>
        Ett bensin- eller dieseldrivet <Link href="/fakta/elverk">elverk</Link> kan hålla igång frys, pump och värme så
        länge det finns bränsle. Men det finns viktiga regler:
      </p>
      <ul>
        <li>Elverket ska alltid stå utomhus, en bit från fönster, dörrar och ventiler – avgaserna innehåller kolmonoxid.</li>
        <li>Anslut apparater direkt till elverket med en skarvsladd avsedd för utomhusbruk.</li>
        <li>
          Koppla aldrig in elverket i husets elsystem själv. Det kräver en omkopplare som installeras av en behörig
          elinstallatör, annars kan ström matas ut på nätet och skada elnätsföretagets personal.
        </li>
        <li>Förvara bränslet säkert och tänk på att bensin inte håller hur länge som helst.</li>
      </ul>
      <Callout title="Behöver du el för hälsan?" tone="brick">
        <p>
          Är någon i hushållet beroende av el för medicinsk utrustning, till exempel syrgas eller andningshjälp, prata
          med vården om vad som gäller vid strömavbrott och skaffa en reservlösning i god tid.
        </p>
      </Callout>

      <h2>När strömmen kommer tillbaka</h2>
      <p>
        Stäng av spisar, strykjärn och värmeelement som stod på när strömmen gick, så att inget börjar brinna när
        strömmen kommer tillbaka. Lämna en lampa tänd så att du märker när elen är tillbaka.
      </p>

      <Faq
        items={[
          {
            q: "Vad ska man ha hemma vid strömavbrott?",
            a: "Pannlampor eller ficklampor med extra batterier, en radio som fungerar utan el, laddade powerbanks, filtar och varma kläder, mat som inte behöver lagas samt vatten. Ett stormkök gör att du kan koka vatten.",
          },
          {
            q: "Hur många laddningar räcker en powerbank på 20 000 mAh?",
            a: "Ofta tre–fyra fulla laddningar av en vanlig mobil. Det verkliga antalet beror på telefonens batteri och förluster vid laddningen.",
          },
          {
            q: "Får man koppla in ett elverk i huset?",
            a: "Inte själv. För att koppla in ett elverk i husets elsystem krävs en omkopplare som installeras av en behörig elinstallatör. Annars kan apparater i stället anslutas direkt till elverket med en skarvsladd för utomhusbruk.",
          },
        ]}
      />
    </>
  );
}
