import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Myndigheten för civilt försvar: Betalningar och kontanter i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/betalningar-och-kontanter-i-kris/" },
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
  { name: "Finansinspektionen: Rusta plånboken för kris och krig", url: "https://fi.se/sv/for-konsumenter/betala/rusta-planboken-for-kris-och-krig/" },
  { name: "Riksbanken: Rekommendationer till allmänheten om betalningar", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/" },
  { name: "1177: Se dina läkemedel och förnya recept", url: "https://www.1177.se/om-1177/nar-du-loggar-in-pa-1177.se/det-har-kan-du-gora-nar-du-loggat-in/fornya-recept-och-hall-koll-pa-dina-lakemedel/se-dina-lakemedel-och-recept/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En beredskapspärm är en samling papper med det du behöver veta när mobilen, internet eller
        BankID inte fungerar</strong> – telefonnummer, försäkringar, bankuppgifter och information om mediciner. I
        vardagen ligger det mesta i appar och e-post. Vid ett längre strömavbrott eller störningar i nätet kan det
        vara svårt att komma åt, och då är det skönt att ha det viktigaste på papper.
      </p>

      <h2>Varför papperskopior?</h2>
      <p>
        Myndigheten för civilt försvar (MCF) har en lista på papper med viktiga telefonnummer med på sin checklista
        för hemberedskap. Finansinspektionen påpekar att digitala system och internet kan störas, och tipsar om att
        skriva ut till exempel försäkringsbrev, bankuppgifter och registreringsbevis. Pappren ersätter inte
        originalen, men de hjälper dig att veta vem du ska ringa och vilka nummer du behöver uppge.
      </p>

      <h2>1. Telefonnummer på papper</h2>
      <p>
        Det här är det enklaste och viktigaste. MCF rekommenderar en lista på papper med telefonnummer till:
      </p>
      <ul>
        <li>familj och anhöriga</li>
        <li>grannar</li>
        <li>sjukhus eller vårdcentral</li>
        <li>kommunen</li>
        <li>räddningstjänsten</li>
        <li>elleverantören</li>
      </ul>
      <p>
        Lägg gärna till 112 för nödsituationer, 1177 för sjukvårdsrådgivning och{" "}
        <Link href="/fakta/113-13">113 13</Link> för information om allvarliga olyckor och kriser. MCF tipsar om att
        sätta upp listan så att du vet var den finns, och att lägga en lapp i krislådan. Mer om att hålla kontakten
        finns i guiden om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <h2>2. Bank och betalningar</h2>
      <ul>
        <li>Kontonummer och bankens telefonnummer, och adressen till närmaste kontor om det finns ett.</li>
        <li>Vilka kort du har och från vilket kortnätverk, så att du snabbt kan spärra rätt kort om det behövs.</li>
        <li>En lista över återkommande räkningar och autogiron.</li>
        <li>Hur du loggar in i banken utan BankID, till exempel med en kortläsare – kolla med din bank hur det fungerar.</li>
      </ul>
      <p>
        Riksbanken rekommenderar att fysiska kort och pinkoder är lättillgängliga, och MCF påminner om att du behöver
        kunna din pinkod om det inte går att blippa. Lär dig pinkoderna utantill. Skriv dem inte i pärmen och förvara
        dem inte tillsammans med korten – läs vad som gäller i ditt kortavtal. Om kontanter, se guiden{" "}
        <Link href="/guider/kontanter-hemma">kontanter hemma</Link>.
      </p>

      <h2>3. Försäkringar och avtal</h2>
      <ul>
        <li>Försäkringsbrev för hem, villa, bil och eventuella personförsäkringar, med försäkringsnummer och
          bolagets telefonnummer.</li>
        <li>Hyreskontrakt, köpekontrakt eller lån.</li>
        <li>Registreringsbevis för bilen.</li>
      </ul>
      <p>
        Passa på att läsa villkoren när du skriver ut dem. Finansinspektionen påpekar att det kan finnas kris- och
        krigssituationer som försäkringen inte täcker, och att hemförsäkringen bara ger en mycket begränsad ersättning
        om kontanter blir stulna eller förstörs, till exempel vid brand. Läs mer i guiden om{" "}
        <Link href="/guider/ekonomisk-beredskap">ekonomisk beredskap</Link>.
      </p>

      <h2>4. Mediciner och hälsa</h2>
      <p>
        Skriv en lista över de läkemedel du och familjen använder, med namn och dos. Enligt 1177 kan du som är över 18
        år se dina recept när du loggar in på 1177.se, och du kan även få listan utskriven på papper på ett apotek.
        Skriv också upp eventuella allergier och telefonnummer till din vårdcentral eller mottagning. Har du frågor om
        din medicinering: prata med vården eller apoteket. Se även guiden{" "}
        <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
      </p>

      <h2>5. Id-handlingar</h2>
      <p>
        Pass och id-kort behöver du ha med dig om du måste lämna hemmet. En kopia i pärmen kan göra det lättare att ta
        fram uppgifterna om originalet försvinner, men den ersätter inte en giltig id-handling. Förvara originalen på en
        fast plats som du minns – MCF föreslår att du har kontanterna där du har pass och andra viktiga handlingar,
        så att allt är lätt att ta med.
      </p>

      <Callout title="Checklista för pärmen" tone="straw">
        <ul>
          <li>Telefonlista: familj, grannar, vård, kommun, räddningstjänst, elleverantör</li>
          <li>Kontonummer, bankens telefonnummer och lista över kort</li>
          <li>Räkningar och autogiron</li>
          <li>Försäkringsbrev med nummer och telefon till bolaget</li>
          <li>Kontrakt, lån och registreringsbevis</li>
          <li>Läkemedelslista och allergier för alla i hushållet</li>
          <li>Kopior på id-handlingar</li>
        </ul>
      </Callout>

      <h2>Var ska pärmen förvaras?</h2>
      <p>
        Lägg pappren i plastfickor så att de klarar fukt, och ha pärmen på ett ställe som alla i hushållet känner
        till. Tänk på att en pärm med kontonummer och kopior av id-handlingar är känslig om den hamnar i fel händer –
        ställ den inte framme. Om ni har en <Link href="/guider/krisvaska-packlista">krisväska</Link> kan du lägga
        telefonlistan och läkemedelslistan där också. Vill du ha kopior digitalt är det bra som komplement, men
        räkna inte med att du kommer åt dem om nätet eller strömmen inte fungerar.
      </p>
      <Products ids={["dokumentvaska"]} />

      <h2>Gå igenom pärmen regelbundet</h2>
      <p>
        Nummer, försäkringar och mediciner ändras. Ett enkelt sätt är att se över pärmen samtidigt som du går igenom
        resten av hemberedskapen, till exempel under Beredskapsveckan. Stryk det som är inaktuellt och skriv ut nytt.
        Bocka av pärmen på <Link href="/checklista">checklistan</Link> när den är klar.
      </p>

      <Faq
        items={[
          {
            q: "Vilka papper ska man ha i ordning för en kris?",
            a: "En lista på papper med viktiga telefonnummer, kontonummer och bankens nummer, försäkringsbrev, kontrakt och registreringsbevis, en läkemedelslista och kopior på id-handlingar.",
          },
          {
            q: "Ska man skriva ner pinkoden i beredskapspärmen?",
            a: "Nej. Lär dig pinkoderna utantill och förvara dem inte tillsammans med korten. Läs vad som gäller i ditt kortavtal.",
          },
          {
            q: "Räcker det att ha viktiga papper digitalt?",
            a: "Digitala kopior är ett bra komplement, men vid strömavbrott eller störningar i nätet kan du inte räkna med att komma åt dem. Det viktigaste bör finnas på papper.",
          },
        ]}
      />
    </>
  );
}
