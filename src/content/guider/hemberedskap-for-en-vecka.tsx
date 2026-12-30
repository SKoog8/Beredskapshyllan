import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Hemberedskap – preppa för en vecka", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
  { name: "Riksbanken: Rekommendationer till allmänheten om betalningar", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        Hemberedskap handlar inte om bunkrar eller paniköppningar. Det handlar om att du och de du bor med klarar er
        själva i en vecka om strömmen, vattnet, mobilnätet eller betalningarna slutar fungera. Med en plan och några
        saker på en hylla i förrådet är du långt bättre rustad än de flesta.
      </p>

      <h2>Varför just en vecka?</h2>
      <p>
        Myndigheten för civilt försvar (MCF, tidigare MSB) rekommenderar att alla hushåll kan klara sig utan samhällets
        hjälp i <strong>minst sju dagar</strong>. Vid en stor storm, ett långvarigt strömavbrott eller en allvarlig kris
        behöver räddningstjänst, kommun och vård lägga sina resurser på dem som behöver hjälp mest – sjuka, äldre och
        ensamma. Ju fler som klarar sig själva, desto snabbare kommer hjälpen fram till dem.
      </p>
      <p>
        En vecka är också en hanterbar nivå. Det kräver inga stora investeringar, och det mesta du behöver är vanlig mat
        och saker du kan använda i vardagen eller på friluftsturen.
      </p>

      <h2>Skaffa sakerna i rätt ordning</h2>
      <p>
        Börja inte med det roligaste, börja med det viktigaste. Människan klarar sig bara några dygn utan vatten, men
        betydligt längre utan mat. På vintern är kyla det som snabbast blir farligt.
      </p>
      <ol>
        <li>
          <strong>Vatten.</strong> Räkna med 3–5 liter per vuxen och dygn till dryck, matlagning och enkel hygien.
          Lagra flaskor och ha dunkar att hämta vatten i. <Link href="/guider/hur-mycket-vatten-behover-man">Så mycket vatten behöver ni</Link>.
        </li>
        <li>
          <strong>Värme.</strong> Filtar, sovsäckar, varma kläder och en plan för vilket rum ni samlas i.{" "}
          <Link href="/guider/hall-varmen-vid-stromavbrott">Så håller du värmen vid strömavbrott</Link>.
        </li>
        <li>
          <strong>Mat.</strong> Energirik mat som klarar rumstemperatur och kan ätas kall eller lagas med lite vatten.{" "}
          <Link href="/guider/krismat-for-en-vecka">Lista med krismat för en vecka</Link>.
        </li>
        <li>
          <strong>Information.</strong> En batteri-, vev- eller solcellsradio med FM så att du kan lyssna på Sveriges
          Radio P4. <Link href="/guider/kommunikation-i-kris">Om radio, VMA och Hesa Fredrik</Link>.
        </li>
        <li>
          <strong>Ljus och laddning.</strong> Pannlampor, batterier och laddade powerbanks.{" "}
          <Link href="/guider/stromavbrott-ljus-och-laddning">Ljus och laddning vid strömavbrott</Link>.
        </li>
        <li>
          <strong>Pengar.</strong> Kontanter i blandade valörer och flera sätt att betala.{" "}
          <Link href="/guider/kontanter-hemma">Hur mycket kontanter ska man ha hemma?</Link>
        </li>
        <li>
          <strong>Hygien och mediciner.</strong> En nödtoalett, handsprit och mediciner som räcker en månad.{" "}
          <Link href="/guider/toalett-utan-vatten">Toalett utan vatten</Link> och{" "}
          <Link href="/guider/hemapotek-och-mediciner">hemapotek</Link>.
        </li>
      </ol>

      <Callout title="Räkna ut vad just ditt hushåll behöver" tone="straw">
        <p>
          I <Link href="/kalkylator">beredskapskalkylatorn</Link> fyller du i hur många ni är och hur länge ni vill klara
          er. Du får liter vatten, kalorier, kontanter och en lista att handla efter.
        </p>
      </Callout>
      <Products ids={["vattendunk", "sovsack", "vevradio", "pannlampa"]} />

      <h2>Gör en enkel krisplan</h2>
      <p>
        Sakerna på hyllan är bara halva beredskapen. Den andra halvan är att veta vad ni ska göra. Sätt er en kväll och
        bestäm några saker tillsammans – och skriv ner dem på papper, eftersom mobilen kan vara urladdad. En färdig mall
        finns i guiden <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link>.
      </p>
      <ul>
        <li>Var samlas ni om ni inte kan nå varandra? Bestäm en plats hemma och en reservplats.</li>
        <li>Vilka telefonnummer behöver ni? Skriv upp familj, grannar, vårdcentral och 113 13 på en lapp.</li>
        <li>Vilken frekvens har P4 där ni bor? Skriv den på radion.</li>
        <li>Var finns kommunens trygghetspunkter och var kan nödvatten tänkas delas ut?</li>
        <li>Vem i grannskapet kan behöva hjälp – och vem kan hjälpa er?</li>
        <li>Var finns närmaste skyddsrum? Myndigheten för civilt försvar har en karta.</li>
      </ul>

      <h2>Tänk på hela hushållet</h2>
      <p>
        Små barn behöver blöjor, ersättning eller välling och något att sysselsätta sig med. Husdjur behöver mat och
        vatten för en vecka de också. Har någon i familjen en funktionsnedsättning, ett hjälpmedel som behöver el eller
        mediciner som måste förvaras kallt behöver ni planera för det särskilt – fråga gärna vården om råd.
      </p>
      <p>
        MCF rekommenderar att du har <strong>mediciner som räcker en månad</strong> hemma om du brukar få dem
        utskrivna, eftersom apotek och vård kan påverkas längre än en vecka.
      </p>

      <h2>Börja litet – och använd förrådet</h2>
      <p>
        Du behöver inte köpa allt på en gång. Köp ett par extra paket knäckebröd och några konserver nästa gång du
        handlar, fyll några flaskor med vatten och leta fram ficklamporna. Bygg sedan på lite i taget.
      </p>
      <p>
        Det smartaste förrådet är ett <Link href="/fakta/rullande-lager">rullande lager</Link>: du äter av det i
        vardagen och fyller på. Då blir inget gammalt och du slipper slänga mat. Pröva gärna att ha en
        "strömlös kväll" någon gång – då märker du snabbt vad som saknas.
      </p>

      <Callout title="Bocka av när du har allt" tone="moss">
        <p>
          Vår <Link href="/checklista">checklista för hemberedskap</Link> sparar vad du har bockat av i webbläsaren och
          går att skriva ut.
        </p>
      </Callout>

      <Faq
        items={[
          {
            q: "Hur länge ska man kunna klara sig med hemberedskap?",
            a: "Myndigheten för civilt försvar rekommenderar att alla hushåll ska kunna klara sig utan samhällets hjälp i minst en vecka. För mediciner som skrivs ut av vården rekommenderas att ha så att det räcker en månad.",
          },
          {
            q: "Vad är det viktigaste att ha hemma i en kris?",
            a: "Vatten, värme, mat och en radio för att få information. Räkna med 3–5 liter vatten per vuxen och dygn, mat som klarar sig utan kyl, filtar eller sovsäckar och en batteri- eller vevradio med FM.",
          },
          {
            q: "Vad kostar det att skaffa hemberedskap?",
            a: "Mycket av det du behöver är vanlig mat och saker du kanske redan har. Bygger du upp förrådet gradvis och använder det som ett rullande lager kostar det inte mycket mer än din vanliga matbudget, plus några engångsköp som radio, dunkar och pannlampor.",
          },
          {
            q: "Vem ansvarar för att jag har hemberedskap?",
            a: "Du själv. Kommuner och myndigheter ansvarar för samhällsviktiga funktioner, men varje hushåll förväntas kunna klara sig själv en tid så att hjälpen kan gå till de mest utsatta.",
          },
        ]}
      />
    </>
  );
}
