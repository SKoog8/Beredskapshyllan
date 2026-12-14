import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Tillgång till mat i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/mat/tillgang-till-mat-i-kris/" },
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Myndigheten för civilt försvar: Grilla på tomt eller balkong", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/grilla-pa-tomt-eller-balkong/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Hemberedskap på budget betyder att du börjar med det du redan har hemma och bygger på förrådet lite i
        taget, i stället för att köpa allt på en gång.</strong> Myndigheten för civilt försvar (MCF) är tydlig med att du
        inte behöver färdiga krispaket. Deras råd till den som inte har råd med en hel veckas beredskap är kort: gör vad
        du kan – något litet kan betyda mycket i en kris. Här går vi igenom var du får mest beredskap för pengarna.
      </p>

      <h2>Börja med det som är gratis</h2>
      <p>
        Det mesta av en bra hemberedskap kostar ingenting. Det handlar om att planera och om att ta vara på saker du redan
        har.
      </p>
      <ul>
        <li><strong>En lista på papper.</strong> Skriv upp de viktigaste telefonnumren – familj, grannar, vårdcentral,
          kommun, elbolag – och sätt upp listan där du hittar den. Mobilen kan vara urladdad.</li>
        <li><strong>En mötesplats.</strong> Bestäm var familjen ses om ni inte kan nå varandra, och skriv en enkel{" "}
          <Link href="/guider/krisplan-for-familjen">krisplan</Link>.</li>
        <li><strong>Lär känna grannarna.</strong> MCF råder att gå ihop med grannar om saker som är lite dyrare och som
          går att dela på.</li>
        <li><strong>Inventera.</strong> Leta fram ficklampor, radio, filtar, sovsäckar, liggunderlag, ljus och tändstickor.
          Gå igenom <Link href="/checklista">checklistan</Link> och bocka av det du redan har.</li>
      </ul>

      <h2>Vatten: fyll flaskor du redan har</h2>
      <p>
        Vatten är viktigast. MCF räknar med att en vuxen behöver tre till fem liter per dygn till dryck, matlagning och
        enkel hygien. Det billigaste förrådet är PET-flaskor som du annars hade pantat:
      </p>
      <ul>
        <li>Diska flaskorna noga, fyll dem med kranvatten och förvara dem svalt och mörkt.</li>
        <li>Frys gärna några. De blir då både reservvatten och kylklampar i frysen vid strömavbrott. Fyll inte flaskan ända
          upp – då spricker den.</li>
        <li>En vanlig hink med lock räcker långt om du behöver hämta vatten från kommunens tankar.</li>
        <li>Köp mineralvatten och andra drycker med lång hållbarhet när de är på extrapris.</li>
      </ul>
      <p>
        Räkna ut hur mycket ditt hushåll behöver i <Link href="/kalkylator">kalkylatorn</Link> och läs mer i guiden{" "}
        <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten behöver man</Link>.
      </p>

      <h2>Mat: handla lite extra av det du ändå äter</h2>
      <p>
        Bygg matförrådet genom att ibland köpa en extra förpackning av sådant ni brukar äta och som håller i rumstemperatur.
        Ät av det äldsta först och fyll på – ett så kallat <Link href="/fakta/rullande-lager">rullande lager</Link>. Då
        slänger du ingenting.
      </p>
      <p>MCF:s egen lista för den som preppar med liten budget innehåller bland annat:</p>
      <ul>
        <li>Krossade tomater, bönor, linser, syrade grönsaker, knäckebröd och havregryn.</li>
        <li>Billiga råvaror som kål, potatis, lök och morötter – och vanan att laga mat från grunden.</li>
        <li>Storpack, som ofta blir billigare per kilo. Dela gärna med en granne.</li>
        <li>Frukt och bär du plockar själv, och det du kan odla i trädgården, på balkongen eller i fönstret.</li>
      </ul>
      <p>
        Fler idéer finns i guiderna <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link> och{" "}
        <Link href="/guider/krismat-utan-tillagning">krismat som inte behöver tillagas</Link>.
      </p>

      <Callout title="Laga mat säkert utan el" tone="brick">
        <p>
          MCF tipsar om att ha grillkol hemma så att du kan använda utegrillar i bostadsområdet om strömmen går. Grilla
          bara utomhus och ställ aldrig en grill med glöd inomhus, i garaget eller intill en yttervägg – glöden avger{" "}
          <Link href="/fakta/kolmonoxid">kolmonoxid</Link>, som kan vara livsfarlig att andas in. Använd ett stormkök på ett
          plant, obrännbart underlag, helst utomhus.
        </p>
      </Callout>

      <h2>Värme: kläder och filtar före prylar</h2>
      <p>
        Det billigaste sättet att hålla värmen vid ett strömavbrott på vintern är att samla familjen i ett rum, täta drag och
        klä sig lager på lager med ull närmast kroppen. MCF:s budgettips:
      </p>
      <ul>
        <li>Köp filtar och sovsäckar begagnat.</li>
        <li>Sov i samma rum och håll till på en liten yta.</li>
        <li>Ta hjälp av förenings- och samlingslokaler där ni kan vara tillsammans.</li>
      </ul>
      <p>
        Stearinljus och värmeljus ger ljus och lite värme, men ställ dem glest på obrännbart underlag och släck dem innan du
        somnar. Mer i guiden <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>.
      </p>

      <h2>Radio: använd den du har</h2>
      <p>
        Du behöver kunna ta emot information från myndigheterna även om mobilnätet ligger nere. En klockradio eller annan
        enkel radio som går på batteri fungerar, och bilradion går också att använda. Saknar du radio helt är en billig
        batteriradio ett av de första köpen MCF föreslår. Ha extra batterier i reserv. Läs mer i{" "}
        <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>
      <Products ids={["batteriradio"]} />

      <h2>Pengar och mediciner</h2>
      <p>
        Kontanter är inte en kostnad utan pengar du lägger undan. Riksbanken rekommenderar ett riktmärke på 1 000 kronor i
        kontanter per vuxen, tänkt att räcka till en veckas inköp av det nödvändigaste. Har du inte möjlighet att lägga undan
        så mycket är en mindre summa bättre än ingenting. Se <Link href="/guider/kontanter-hemma">kontanter hemma</Link>.
      </p>
      <p>
        Använder du receptbelagd medicin kan du ofta hämta ut så att du har för en månad. Fråga på apoteket eller vårdcentralen
        vad som gäller för just dina läkemedel, och läs <Link href="/guider/hemapotek-och-mediciner">hemapotek och
        mediciner</Link>.
      </p>

      <h2>Köp i rätt ordning</h2>
      <p>
        När det du redan har är inventerat kan du fylla luckorna en i taget. En rimlig ordning, utifrån vad MCF lyfter
        fram först:
      </p>
      <ol>
        <li>Vatten i flaskor eller dunkar.</li>
        <li>Mat som håller i rumstemperatur och kan ätas utan att lagas.</li>
        <li>Radio som går på batteri, ficklampa och extra batterier.</li>
        <li>Varma kläder, filtar och sovsäckar.</li>
        <li>Kontanter och en månads mediciner.</li>
        <li>Ett sätt att laga mat utan el, till exempel stormkök eller grill för utomhusbruk.</li>
      </ol>
      <p>
        MCF säljer inga beredskapsprodukter. Det mesta finns i vanliga matbutiker, apotek, på bensinmackar och i
        friluftsbutiker – och myndigheten tipsar om att kolla om ditt fackförbund har rabatter. Hela upplägget för en
        vecka finns i guiden <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Måste man köpa ett färdigt krispaket?",
            a: "Nej. Myndigheten för civilt försvar säljer inga beredskapsprodukter och de flesta saker finns i vanliga butiker. Börja med det du redan har och fyll på lite i taget.",
          },
          {
            q: "Vad ska jag skaffa först om jag har ont om pengar?",
            a: "Vatten i flaskor du redan har, lite extra mat som håller i rumstemperatur, en radio som går på batteri och en lista med viktiga telefonnummer på papper. Ta ut en månads mediciner om du kan.",
          },
          {
            q: "Räcker det med 72 timmar?",
            a: "Rekommendationen i Sverige är minst en vecka, men MCF skriver själv att 72 timmar är bättre än inget. Börja där och bygg vidare.",
          },
        ]}
      />
    </>
  );
}
