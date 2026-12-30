import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Hemberedskap – preppa för en vecka", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
  { name: "Myndigheten för civilt försvar: Grannsamarbete i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/engagera-dig/grannsamarbete-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Att preppa betyder att förbereda sig och sitt hushåll för kriser – och för de flesta räcker det att börja
        där Myndigheten för civilt försvar (MCF) börjar: att klara sig hemma i sju dagar.</strong> Det handlar inte om
        bunkrar eller dyr utrustning, utan om vatten, mat, värme, ljus och information när el, internet och affärer inte
        fungerar. Så här kommer du igång utan att det blir dyrt eller överväldigande.
      </p>

      <h2>Vad är prepping?</h2>
      <p>
        Ordet kommer från engelskans "prepare", förbereda. I Sverige används{" "}
        <Link href="/fakta/prepping">prepping</Link> ofta som ett annat ord för{" "}
        <Link href="/fakta/hemberedskap">hemberedskap</Link>, och MCF använder själv uttrycket "preppa för en vecka". Om
        så många som möjligt klarar sig själva i en vecka kan samhället lägga sina resurser på dem som har svårast att
        klara sig.
      </p>

      <h2>Vad ska man preppa för?</h2>
      <p>MCF beskriver vad som kan hända när samhället slutar fungera som vanligt:</p>
      <ul>
        <li>värmen försvinner och det blir svårt att laga och förvara mat</li>
        <li>det kommer inget vatten i kranen eller toaletten</li>
        <li>mat och andra varor tar slut i affärerna</li>
        <li>betalkort, bankomater, mobilnät och internet slutar fungera</li>
        <li>det går inte att tanka, och kollektivtrafiken står still</li>
        <li>det blir svårt att få tag i läkemedel.</li>
      </ul>
      <p>
        Det kan vara en storm, ett långt strömavbrott eller störningar i vattnet. Det du förbereder för sådana händelser
        hjälper också i allvarligare lägen.
      </p>

      <h2>Kom igång i fem steg</h2>
      <ol>
        <li>
          <strong>Inventera det du redan har.</strong> De flesta hem har mer än de tror: filtar, ficklampor, konserver och
          friluftsprylar.
        </li>
        <li>
          <strong>Vatten först.</strong> Räkna med tre till fem liter per person och dygn. Läs{" "}
          <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten behöver man</Link>.
        </li>
        <li>
          <strong>Mat som klarar sig utan kyl.</strong> Köp lite extra av det ni redan äter. Se{" "}
          <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>.
        </li>
        <li>
          <strong>Värme, ljus och radio.</strong> Sovsäckar och varma kläder, pannlampa, batterier och en radio som går på
          batteri, vev eller solceller.
        </li>
        <li>
          <strong>Kontanter och en lista på papper</strong> med viktiga telefonnummer, ifall kort och mobil slutar fungera.
          Se <Link href="/guider/viktiga-telefonnummer">viktiga telefonnummer i kris</Link>.
        </li>
      </ol>
      <p>
        Hela listan finns på vår <Link href="/checklista">checklista</Link>, och i{" "}
        <Link href="/kalkylator">kalkylatorn</Link> räknar du ut hur mycket ditt hushåll behöver.
      </p>

      <h2>MCF:s grundlista</h2>
      <p>Det här är grunderna i hemberedskap enligt MCF:</p>
      <ul>
        <li>radio som går på batterier, vev eller solceller</li>
        <li>ficklampa och pannlampa med extra batterier</li>
        <li>flaskor och dunkar med rent vatten</li>
        <li>mat som inte behöver kyl eller frys</li>
        <li>stormkök och bränsle – använd helst utomhus</li>
        <li>sovsäckar, filtar och varma kläder</li>
        <li>tändstickor, stearinljus och värmeljus</li>
        <li>husapotek med första hjälpen och viktiga mediciner</li>
        <li>hygienartiklar som våtservetter, handsprit, blöjor och mensskydd</li>
        <li>extra batterier och laddade powerbanks</li>
        <li>kontanter</li>
        <li>en lista på papper med viktiga telefonnummer</li>
        <li>spel, kortlek, böcker och pussel.</li>
      </ul>

      <Callout title="Preppa utan att det blir dyrt" tone="straw">
        <p>
          Köp på dig lite i taget, och ta från förrådet i vardagen så att inget blir gammalt – ett så kallat{" "}
          <Link href="/fakta/rullande-lager">rullande lager</Link>. MCF tipsar om att köpa filtar och sovsäckar begagnade.
          Fler tips finns i guiden om <Link href="/guider/hemberedskap-pa-budget">hemberedskap på budget</Link>.
        </p>
      </Callout>
      <Products ids={["batteriradio", "ficklampa", "stormkok", "forsta-hjalpen"]} />

      <h2>Vanliga nybörjarmisstag</h2>
      <ul>
        <li><strong>Att köpa allt på en gång.</strong> Det blir dyrt, och mycket går ut samtidigt.</li>
        <li><strong>Mat som ingen äter.</strong> Lagra det ni tycker om, så används förrådet.</li>
        <li><strong>Att glömma säkerheten.</strong> Grillar, gasolkök och elverk för utomhusbruk får aldrig användas
          inomhus på grund av risken för kolmonoxid. Se till att brandvarnarna fungerar.</li>
        <li><strong>Att bara tänka på saker.</strong> Kunskap och kontakter är minst lika viktiga.</li>
      </ul>

      <h2>Kunskap, grannar och lagom nivå</h2>
      <p>
        MCF lyfter grannarna som en av de viktigaste resurserna i en kris: lär känna dem och prata om hur ni kan hjälpas
        åt. Många frivilliga försvarsorganisationer håller kurser i hemberedskap – se guiden om{" "}
        <Link href="/guider/frivilliga-forsvarsorganisationer">frivilliga försvarsorganisationer</Link>.
      </p>
      <p>
        Att preppa ska göra dig tryggare, inte räddare. MCF råder dig att begränsa flödet av negativa nyheter och ta hand
        om dig själv. Känner du mycket oro, läs guiden om <Link href="/guider/oro-i-kris">oro i kris</Link>. Vill du gå
        vidare efter grunderna är <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link> nästa
        steg.
      </p>

      <Faq
        items={[
          {
            q: "Vad betyder preppa?",
            a: "Att preppa betyder att förbereda sig för kriser. Ordet kommer från engelskans prepare. Myndigheten för civilt försvar använder uttrycket preppa för en vecka om att klara sig hemma i sju dagar.",
          },
          {
            q: "Hur länge ska man preppa för?",
            a: "Myndigheten för civilt försvar rekommenderar att alla som kan har det som behövs för att klara sig hemma i minst en vecka, eller sju dagar.",
          },
          {
            q: "Vad ska man köpa först när man börjar preppa?",
            a: "Börja med vatten och dunkar, mat som klarar sig utan kyl, en batteri- eller vevradio, ficklampa med batterier och varma sovsäckar eller filtar. Mycket av det har du kanske redan hemma.",
          },
        ]}
      />
    </>
  );
}
