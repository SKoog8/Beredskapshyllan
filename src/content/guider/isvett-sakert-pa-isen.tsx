import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Issäkerhetsrådet: Isvett", url: "https://www.issakerhet.se/isvett/" },
  { name: "Issäkerhetsrådet: Fakta om is", url: "https://www.issakerhet.se/fakta-om-is/" },
  { name: "Issäkerhetsrådet: Om isen brister", url: "https://www.issakerhet.se/om-isen-brister/" },
  { name: "Issäkerhetsrådet: Isdubbar", url: "https://www.issakerhet.se/isdubbar-2/" },
  { name: "Issäkerhetsrådet: Barn på is", url: "https://www.issakerhet.se/barn-pa-is/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Gå aldrig ut på isen om du inte vet att den håller – kärnis ska vara minst 10 centimeter tjock – och gå
        aldrig ensam.</strong> Ha alltid isdubbar runt halsen, en ispik att prova isen med och en räddningslina. Det är
        grunden i Issäkerhetsrådets råd om isvett. Ny is, snötäckt is, våris och havsis kan vara svag även när den ser
        tjock ut.
      </p>

      <h2>Isvett i nio punkter</h2>
      <ol>
        <li>Var aldrig ensam på isen.</li>
        <li>Ha alltid med isdubbar och annan säkerhetsutrustning.</li>
        <li>Prova isen med ispiken om du är osäker.</li>
        <li>Gå inte på is som du inte vet håller. Kärnis ska vara minst 10 cm.</li>
        <li>Tänk på att ny is, våris, snötäckt is och havsis kan vara svag.</li>
        <li>Lär dig var isen brukar vara svag (se nedan).</li>
        <li>Ju högre fart, desto längre ut på svag is hinner du innan den brister – och desto svårare blir räddningen.</li>
        <li>Ha alltid något mellan dig och den som har gått igenom, "den förlängda armen".</li>
        <li>Berätta var du ska och när du tänker komma tillbaka.</li>
      </ol>

      <h2>Utrustning du ska ha med</h2>
      <ul>
        <li><strong>Isdubbar</strong> högt runt halsen, utanpå kläderna, så att du når dem med handskarna på. På snöret
          ska det sitta en visselpipa av plast utan kula, som inte kan frysa fast.</li>
        <li><strong>Ispik</strong> eller annat redskap för att pröva isens bärighet.</li>
        <li><strong>Räddningslina</strong> för att rädda dig själv eller någon annan.</li>
        <li><strong>Flythjälp</strong>, till exempel en ryggsäck med vattentätt packade torra kläder, en flytväst eller
          en flytoverall.</li>
        <li><strong>Mobiltelefon</strong> i vattentät förpackning så att du kan ringa 112.</li>
      </ul>
      <p>
        Öva med isdubbarna innan du behöver dem: lossa dem med handskarna på, lägg dig ner och dra dig fram. Isdubbarna
        hugger du snett bakåt i isen, en i taget.
      </p>
      <Products ids={["isdubbar"]} />

      <h2>Här är isen ofta svag</h2>
      <p>
        Vass, råkar, bryggor, broar, uddar, avlopp, in- och utlopp av bäckar, sund, grund och vindbrunnar. Där vattnet
        strömmar kommer varmare vatten upp mot isen. Under bryggor och broar fryser isen sämre, och vassen leder värme
        från botten.
      </p>
      <ul>
        <li><strong>Snö på isen</strong> döljer svagheter och isolerar, så att isen växer långsammare. Under snödrivor
          kan isen vara tunnare.</li>
        <li><strong>Plusgrader</strong> gör isytan blöt och blank, och svagheterna blir svårare att se.</li>
        <li><strong>Saltis</strong> i hav och skärgård är alltid svagare än insjöis, ger inte samma varningsljud och är
          svårare att bedöma med ispiken.</li>
        <li><strong>Våris</strong> kan tappa styrka på 15–20 minuter när solen värmer, även om den kändes stark på
          morgonen.</li>
      </ul>
      <Callout title="Andras spår är ingen garanti" tone="straw">
        Att många människor är ute på isen betyder inte att den håller. Det är inte ovanligt att någon går igenom när de
        tror att de följer säkra spår.
      </Callout>

      <h2>Om du går igenom isen</h2>
      <ol>
        <li>Vänd dig tillbaka mot hållet du kom ifrån. Där höll isen.</li>
        <li>Försök hålla dig lugn. Du klarar flera minuter i vattnet innan kylan tar kraften ur dig.</li>
        <li>Ta fram isdubbarna men behåll handskarna på. Häv dig upp med armbågarna nära kroppen.</li>
        <li>Kryp och åla långt upp på bärig is innan du reser dig.</li>
        <li>Är hjälp på väg: ligg stilla och spara kraft och värme.</li>
      </ol>

      <h2>Om du ser någon gå igenom</h2>
      <ol>
        <li>Ring 112 direkt.</li>
        <li>Gå mot vaken från samma håll som personen kom. Där bär isen.</li>
        <li>Ha alltid något mellan er: lina, ispik, livboj eller en gren.</li>
        <li>Tänk på din egen säkerhet. En räddare i en ny vak gör det värre.</li>
      </ol>
      <p>
        Den som har legat i kallt vatten kan snabbt bli nedkyld även efter räddningen. Läs om tecknen och vad du gör i
        guiden om <Link href="/guider/nedkylning-hypotermi">nedkylning</Link>. Larmnummer och andra viktiga nummer hittar
        du i <Link href="/guider/viktiga-telefonnummer">viktiga telefonnummer</Link>.
      </p>

      <h2>Barn på isen</h2>
      <p>
        Barn ska alltid ha sällskap av minst en vuxen på isen. Barn som inte kan simma bör ha en räddningsflytväst med
        krage. Låt barnen öva med isdubbar och lina innan ni går ut. Tänk också på att vuxna som går ut på isen kan
        locka med sig barn.
      </p>

      <Faq
        items={[
          {
            q: "Hur tjock ska isen vara för att gå på?",
            a: "Issäkerhetsrådet säger att kärnis ska vara minst 10 centimeter tjock. Ny is, snötäckt is, våris och havsis kan vara svag även om den är tjock, och isen är ofta svagare vid vass, bryggor, sund och bäckar.",
          },
          {
            q: "Var ska isdubbarna sitta?",
            a: "Högt runt halsen och utanpå kläderna, så att du kan ta fram dem med handskarna på. En visselpipa av plast utan kula ska sitta på snöret.",
          },
          {
            q: "Vad gör jag om jag går igenom isen?",
            a: "Vänd dig mot hållet du kom ifrån, ta fram isdubbarna och häv dig upp med armbågarna nära kroppen. Kryp långt upp på bärig is innan du reser dig. Är hjälp på väg, ligg stilla och spara kraft.",
          },
        ]}
      />
    </>
  );
}
