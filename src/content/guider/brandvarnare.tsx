import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Brandvarnare", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandskyddsutrustning-i-hemmet/brandvarnare/" },
  { name: "Boverket: Brandskydd i din bostad", url: "https://www.boverket.se/sv/byggande/sakerhet/brandskydd/brandvarnare/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En brandvarnare ska sitta i taket, minst 50 centimeter från närmaste vägg, och det ska finnas minst en
        på varje våningsplan – nära köket och i eller intill sovrummen.</strong> Testa den en gång i månaden genom att
        trycka på knappen. Myndigheten för civilt försvar (MCF) beskriver brandvarnaren som den extra minut du kan behöva
        för att ta dig ut, varna andra och börja släcka.
      </p>

      <h2>Var ska brandvarnaren sitta?</h2>
      <ul>
        <li>
          <strong>Nära köket.</strong> De flesta bränder i bostäder börjar i köket. Sätt brandvarnaren i rummet närmast
          köket, men inte i själva köket eller i badrummet där den lätt larmar i onödan.
        </li>
        <li>
          <strong>I eller intill sovrum,</strong> så att du hör larmet när du sover.
        </li>
        <li>
          <strong>Minst en per våningsplan.</strong> Finns det en trappa: sätt brandvarnaren direkt ovanför den.
        </li>
        <li>
          <strong>Fler i en stor bostad,</strong> och där stängda dörrar eller olika takhöjder hindrar röken från att nå
          fram.
        </li>
        <li>
          <strong>I fritidshuset också.</strong>
        </li>
      </ul>

      <h2>I taket, inte på väggen</h2>
      <p>
        Röken stiger uppåt, så brandvarnaren larmar snabbast när den sitter i taket. Håll minst 50 centimeter till
        väggen, eftersom luftströmmar nära väggen kan fördröja larmet. I ett snedtak ska den sitta 1 meter horisontellt
        från takåsen, alltså den högsta punkten.
      </p>

      <h2>Testa brandvarnaren – så ofta</h2>
      <p>Testknappen kontrollerar alla funktioner, även batteriet. MCF råder dig att testa:</p>
      <ul>
        <li>en gång i månaden</li>
        <li>när du har satt upp en ny eller bytt batteri</li>
        <li>när du har varit bortrest en längre tid</li>
        <li>när du har gjort rent den</li>
        <li>på Brandvarnardagen den 1 december.</li>
      </ul>
      <Callout title="Påminnelse via sms" tone="straw">
        <p>
          MCF har en kostnadsfri sms-påminnelse. Skicka <strong>Brandvarnare4</strong> till 71695 för en påminnelse
          varje månad (Brandvarnare1 ger en gång om året den 1 december). Du avslutar genom att skicka Stoppbrand till
          samma nummer.
        </p>
      </Callout>

      <h2>Batteri och rengöring</h2>
      <p>
        När batteriet börjar ta slut piper brandvarnaren kort ungefär en gång i minuten. Då är det cirka 30 dagar kvar
        innan batteriet är helt slut. Ha gärna ett extra batteri hemma. Piper den inte när du trycker på testknappen:
        byt batteri, och hjälper inte det ska hela brandvarnaren bytas. En brandvarnare med inbyggt batteri byter du
        helt.
      </p>
      <p>
        Gör rent brandvarnaren en gång om året genom att dammsuga och torka av den på utsidan. Damm kan göra att den
        larmar utan anledning eller fungerar sämre.
      </p>

      <h2>Vilken brandvarnare ska man köpa?</h2>
      <p>
        Brandvarnaren ska vara CE-märkt och testad enligt standarden SS-EN 14604. Den som inte hör den vanliga signalen
        kan få hjälpmedel med blinkande ljus eller vibration – kontakta vårdcentralen, eftersom reglerna skiljer sig
        mellan regionerna.
      </p>
      <Products ids={["brandvarnare"]} />

      <h2>Vem ansvarar för brandvarnaren?</h2>
      <p>
        Sedan 1999 krävs brandvarnare i alla nybyggda bostäder, och för äldre bostäder finns ett allmänt råd om att det
        bör finnas brandvarnare. Bor du i hyresrätt och inget annat står i avtalet bör fastighetsägaren sätta upp
        brandvarnaren, medan du som hyresgäst sköter den: testar, byter batteri och gör rent.
      </p>

      <h2>Brandvarnare räcker inte mot kolmonoxid</h2>
      <p>
        En brandvarnare reagerar på rök, inte på <Link href="/fakta/kolmonoxid">kolmonoxid</Link> – en luktfri gas som
        kan bildas från kaminer, gasolvärmare och stormkök. Använder du sådana i en kris behöver du en särskild
        kolmonoxidvarnare. Följ tillverkarens anvisningar om var den ska sitta. Läs mer i guiderna om{" "}
        <Link href="/guider/kolmonoxidvarnare">kolmonoxidvarnare</Link>,{" "}
        <Link href="/guider/braskamin-som-reservvarme">braskamin som reservvärme</Link> och{" "}
        <Link href="/guider/stearinljus-vid-stromavbrott">stearinljus vid strömavbrott</Link>.
      </p>
      <Products ids={["kolmonoxidvarnare"]} />
      <p>
        Brandvarnaren är bara en del av brandskyddet. MCF rekommenderar också en pulversläckare och en brandfilt – se
        guiden <Link href="/guider/brandslackare-och-brandfilt">brandsläckare och brandfilt hemma</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Var ska brandvarnaren sitta?",
            a: "I taket, minst 50 centimeter från väggen. Ha minst en per våningsplan, en i rummet närmast köket och en i eller intill sovrummen. Sätt den inte i köket eller badrummet.",
          },
          {
            q: "Hur ofta ska man testa brandvarnaren?",
            a: "En gång i månaden, och dessutom när du har bytt batteri, varit bortrest en längre tid eller gjort rent den. Tryck på testknappen tills den ger ifrån sig en signal.",
          },
          {
            q: "Varför piper brandvarnaren en gång i minuten?",
            a: "Batteriet börjar ta slut. Enligt MCF är det då cirka 30 dagar kvar tills batteriet är helt slut. Byt batteri och testa brandvarnaren igen.",
          },
        ]}
      />
    </>
  );
}
