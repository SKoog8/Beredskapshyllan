import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Vatten", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        Vatten är det viktigaste i hemberedskapen och det som oftast glöms bort. Kranvattnet kräver el för att pumpas
        fram och renas, och vid ett längre strömavbrott eller en ledningsskada kan det sluta komma. Så här mycket behöver
        ni, och så här ordnar du det.
      </p>

      <h2>Räkna med 3–5 liter per person och dygn</h2>
      <p>
        Myndigheten för civilt försvar och kommunerna anger att en vuxen behöver <strong>3–5 liter vatten per
        dygn</strong> i en kris. De första tre litrarna går till dryck och matlagning, resten till enkel hygien som att
        tvätta händerna och borsta tänderna. Barn, ammande, sjuka och den som jobbar fysiskt eller när det är varmt
        behöver mer.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hushåll</th>
              <th>Minst (3 l/dygn)</th>
              <th>Bekvämt (5 l/dygn)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1 vuxen, en vecka</td><td>21 liter</td><td>35 liter</td></tr>
            <tr><td>2 vuxna, en vecka</td><td>42 liter</td><td>70 liter</td></tr>
            <tr><td>2 vuxna + 2 barn, en vecka</td><td>84 liter</td><td>140 liter</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Det låter mycket, och för de flesta är det inte realistiskt att lagra hela mängden på flaska. Därför bygger en
        bra vattenberedskap på tre delar: vatten du har lagrat, kärl för att hämta vatten och ett sätt att rena vatten
        själv. Glöm inte husdjuren – de behöver också vatten varje dag.
      </p>

      <Callout title="Räkna för just ditt hushåll" tone="fog">
        <p>
          <Link href="/kalkylator">Beredskapskalkylatorn</Link> räknar ut hur många liter ni behöver för det antal dagar
          du väljer.
        </p>
      </Callout>

      <h2>1. Lagra vatten hemma</h2>
      <p>
        Det enklaste är att köpa flaskvatten och ha det i förrådet. Kolsyrat eller okolsyrat spelar ingen roll för
        beredskapen; titta på bäst före-datumet och använd flaskorna i vardagen så att de byts ut.
      </p>
      <p>
        Du kan också tappa upp kranvatten i rena flaskor eller dunkar. Fyll dem ända upp, skruva på korken ordentligt
        och förvara dem svalt och mörkt. Byt vattnet regelbundet, till exempel när du ändå ställer om klockan till
        sommar- eller vintertid.
      </p>
      <ul>
        <li>Använd flaskor och dunkar som är gjorda för livsmedel.</li>
        <li>Diska kärlen noga och skölj dem med kokat vatten innan du fyller dem.</li>
        <li>Märk dem med datum.</li>
        <li>Ställ dem inte direkt på ett kallt betonggolv där de kan frysa och spricka.</li>
      </ul>

      <h2>2. Ha kärl för att hämta vatten</h2>
      <p>
        Om dricksvattnet slutar fungera ansvarar kommunen för att ordna <Link href="/fakta/nodvatten">nödvatten</Link>,
        ofta i tankar som ställs ut på bestämda platser. Då behöver du något att bära hem vattnet i. Flera dunkar på
        10 liter är lättare att bära än en stor, och en kärra eller pulka underlättar mycket.
      </p>
      <Products ids={["vattendunk"]} />

      <h2>3. Kunna rena vatten själv</h2>
      <p>
        Bor du nära en sjö, å eller har en egen brunn kan du ta vatten därifrån – men det måste renas. Det finns tre
        vanliga sätt:
      </p>
      <ul>
        <li>
          <strong>Koka.</strong> Det säkraste sättet att döda bakterier, virus och parasiter. Låt vattnet koka upp
          ordentligt. Kräver bränsle, till exempel ett stormkök. Läs mer om{" "}
          <Link href="/guider/koka-vatten">hur länge vatten ska koka</Link>.
        </li>
        <li>
          <strong>Reningstabletter.</strong> Desinficerar vattnet kemiskt. Billiga och lätta att lagra, men tar inte bort
          smuts eller kemikalier.
        </li>
        <li>
          <strong>Vattenfilter.</strong> Filtrerar bort bakterier och parasiter. Kontrollera vad ditt filter klarar –
          många tar inte bort virus.
        </li>
      </ul>
      <p>
        Inget av sätten tar bort kemikalier, olja eller gifter. Ta därför vatten så rent som möjligt och sila bort
        partiklar genom en tygbit först. Om kommunen går ut med en{" "}
        <Link href="/fakta/kokningsrekommendation">kokningsrekommendation</Link> gäller kommunens anvisningar.
      </p>
      <Products ids={["vattenfilter", "vattenreningstabletter"]} />

      <Callout title="Dolda vattenreserver i huset" tone="moss">
        <p>
          Varmvattenberedaren innehåller ofta 100–300 liter vatten som går att tappa ur via tömningsventilen. Vattnet är
          inte avsett att drickas utan att kokas först, men duger utmärkt till disk och hygien. Stäng av strömmen till
          beredaren innan du tömmer den.
        </p>
      </Callout>

      <h2>Spara på vattnet</h2>
      <p>
        Spola inte toaletten med dricksvatten – gör hellre en{" "}
        <Link href="/guider/toalett-utan-vatten">nödtoalett</Link>. Använd engångstallrikar och våtservetter, diska i en
        balja och återanvänd diskvattnet till att skölja. Handsprit sparar mycket vatten jämfört med handtvätt.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket vatten behöver man per dag i en kris?",
            a: "Räkna med 3–5 liter per vuxen och dygn. Ungefär 3 liter går åt till dryck och mat, resten till enkel hygien. Barn, sjuka, ammande och den som anstränger sig behöver mer.",
          },
          {
            q: "Hur länge håller kranvatten på flaska?",
            a: "Kranvatten i rena, täta kärl som förvaras svalt och mörkt håller länge, men byt det regelbundet för säkerhets skull – till exempel två gånger om året. Köpt flaskvatten har ett bäst före-datum.",
          },
          {
            q: "Kan man dricka vattnet i varmvattenberedaren?",
            a: "Vattnet i varmvattenberedaren kan användas i en nödsituation, men bör kokas innan du dricker det. Det passar bäst till disk och hygien.",
          },
          {
            q: "Räcker det med ett vattenfilter?",
            a: "Ett filter är ett bra komplement om du har tillgång till sjö- eller brunnsvatten, men ersätter inte lagrat vatten. Många filter tar inte bort virus eller kemikalier.",
          },
        ]}
      />
    </>
  );
}
