import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Brandsläckare i hemmet", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandskyddsutrustning-i-hemmet/brandslackare-i-hemmet/" },
  { name: "Myndigheten för civilt försvar: Brandfilt", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandskyddsutrustning-i-hemmet/brandfilt/" },
  { name: "Myndigheten för civilt försvar: Om det börjar brinna hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/om-det-borjar-brinna-hemma/" },
  { name: "Myndigheten för civilt försvar: Spisvakt", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandskyddsutrustning-i-hemmet/spisvakt/" },
  { name: "Boverket: Brandskydd i din bostad", url: "https://www.boverket.se/sv/byggande/sakerhet/brandskydd/brandvarnare/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Myndigheten för civilt försvar (MCF) rekommenderar att du har en pulversläckare på 6 kilo och en
        brandfilt på minst 120 × 180 centimeter hemma, utöver brandvarnare.</strong> Med dem kan du släcka de flesta
        mindre bränder som kan uppstå i ett rum. Ställ släckaren nära utgången och brandfilten nära köket.
      </p>

      <h2>Vilken brandsläckare ska man ha hemma?</h2>
      <p>
        En pulversläckare med 6 kilo pulver är rekommendationen för privatpersoner. Med den har även den som aldrig har
        släckt en brand goda chanser att lyckas. Pulver släcker snabbare och säkrare än skum i förhållande till vikten,
        och det fungerar även på bränder i elektrisk utrustning.
      </p>
      <ul>
        <li>Släckaren ska vara märkt med den europeiska standarden SS-EN 3-7.</li>
        <li>Den bör minst ha effektivitetsklassen 43A 233B C. Högre siffror betyder högre effektivitet.</li>
        <li>Färgen spelar ingen roll för hemmabruk, så länge släckaren uppfyller kraven.</li>
      </ul>
      <Products ids={["brandslackare"]} />

      <h2>Var ska brandsläckaren stå?</h2>
      <p>
        Lättillgängligt och gärna nära ytterdörren, så att du alltid kan ta dig ut om branden är för stor att släcka.
        Placera den med bruksanvisningen utåt. Har du en stor bostad eller flera våningar är det bra med flera
        släckare.
      </p>

      <h2>Kontrollera släckaren</h2>
      <ul>
        <li>Tryckmätaren ska stå på grönt.</li>
        <li>Slangen ska vara hel.</li>
        <li>Plomberingen ska sitta kvar.</li>
      </ul>
      <p>
        En pulversläckare kan bara användas en gång. Även om du bara har använt lite ska den lämnas in för översyn och
        påfyllning.
      </p>

      <h2>Så använder du en brandsläckare</h2>
      <ol>
        <li>Dra ur säkringen, rakt ut.</li>
        <li>Lossa slangen.</li>
        <li>Rikta munstycket mot lågornas bas.</li>
        <li>Närma dig branden och huka dig om det behövs.</li>
        <li>Tryck in handtaget.</li>
        <li>Rör dig om möjligt runt branden så att du kommer åt ordentligt.</li>
      </ol>
      <p>De flesta släckare fungerar så här, men läs etiketten på din egen.</p>

      <h2>Brandfilt: storlek och placering</h2>
      <p>
        Brandfilten bör vara 120 × 180 centimeter så att den täcker det mesta av en vuxen människa, och den ska vara
        märkt med standarden SS-EN 1869. Ha den nära eller i köket, där flest bränder börjar, och gärna en på varje
        våningsplan.
      </p>
      <p>
        Lägg filten bestämt över branden och tryck med händerna för att kväva elden. Använd den bara på små bränder som
        filten täcker med god marginal. Brinner det i någons kläder: få personen att lägga sig ned på mage, och kväv
        elden med filten. Börja vid huvudet och fortsätt nedåt.
      </p>

      <Products ids={["brandfilt"]} />

      <Callout title="Rädda – Varna – Larma – Släck" tone="brick">
        <p>
          Upptäcker du en brand: rädda dig själv och dem som är i omedelbar fara, varna andra, ring 112 och släck bara om
          du kan göra det utan att själv skadas. Brinner det i en kastrull: lägg på ett lock. Häll aldrig vatten på en
          brinnande kastrull eller stekpanna – vattnet blir till het ånga som kan sprida brinnande olja.
        </p>
      </Callout>

      <h2>Om det brinner i en elektrisk apparat</h2>
      <p>
        Dra först ur kontakten och kväv sedan branden med brandfilt eller vatten. Med en pulversläckare kan du släcka
        direkt utan att dra ur kontakten.
      </p>

      <h2>Bor du i lägenhet?</h2>
      <p>
        Brinner det i din egen lägenhet ska du ta dig ut och stänga dörren efter dig, så att röken inte fyller
        trapphuset. Är det rök i trapphuset men brinner någon annanstans ska du stanna kvar med dörren stängd. En
        lägenhet ska stå emot en brand i ungefär en timme. Använd aldrig hissen när det brinner. Mer om brandskydd i
        flerbostadshus finns i guiden om <Link href="/guider/hemberedskap-i-lagenhet">hemberedskap i lägenhet</Link>.
      </p>

      <h2>Spisvakt för den som glömmer spisen</h2>
      <p>
        Räddningstjänsten larmas till cirka 6 000 bränder i bostäder varje år, och drygt 1 500 av dem börjar i köket,
        enligt MCF. En spisvakt känner av rök, värme eller rörelse och kan larma, bryta strömmen till spisen eller släcka.
        Har du eller en anhörig behov av en kan du söka bostadsanpassningsbidrag hos kommunen. Bor du i hyresrätt behöver
        du hyresvärdens tillstånd för att installera den. Läs mer i guiden om{" "}
        <Link href="/guider/spisvakt">spisvakt och brandskydd för äldre</Link>.
      </p>

      <h2>Extra viktigt i en kris</h2>
      <p>
        Vid strömavbrott tänder många levande ljus och använder kaminer, och då ökar brandrisken. Se till att brandskyddet
        fungerar innan du behöver det. Läs också om{" "}
        <Link href="/guider/brandvarnare">var brandvarnaren ska sitta</Link> och om{" "}
        <Link href="/guider/stearinljus-vid-stromavbrott">stearinljus vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur stor brandsläckare ska man ha hemma?",
            a: "MCF rekommenderar en pulversläckare på 6 kilo som är märkt SS-EN 3-7 och minst har effektivitetsklassen 43A 233B C. I en stor bostad eller ett hus med flera våningar är det bra med flera.",
          },
          {
            q: "Hur stor ska en brandfilt vara?",
            a: "120 × 180 centimeter, så att den kan täcka det mesta av en vuxen. Den ska vara märkt med standarden SS-EN 1869 och förvaras nära eller i köket.",
          },
          {
            q: "Kan man använda en brandsläckare flera gånger?",
            a: "Nej. En pulversläckare kan bara användas en gång och måste sedan lämnas in för översyn och påfyllning, även om du bara har använt lite.",
          },
        ]}
      />
    </>
  );
}
