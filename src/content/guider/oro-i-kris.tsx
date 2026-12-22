import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "1177: Att vara orolig", url: "https://www.1177.se/liv--halsa/psykisk-halsa/att-vara-orolig/" },
  { name: "Krisinformation.se: Prata med barn om svåra saker", url: "https://www.krisinformation.se/din-beredskap/stod-vid-oro-och-kris/prata-med-barn-om-svara-saker/" },
  { name: "Krisinformation.se: Stödlinjer och hjälp", url: "https://www.krisinformation.se/din-beredskap/stod-vid-oro-och-kris/stodlinjer/" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Oro är en naturlig reaktion när omvärlden känns osäker, och för de flesta går den att hantera med
        vanliga rutiner, lagom mycket nyheter och någon att prata med.</strong> Att förbereda sig praktiskt hjälper också
        många: när du vet att hemmet klarar en vecka finns det mindre att oroa sig för. Blir oron så stor att du inte
        fungerar i vardagen kan du behöva stöd – här står var du hittar det.
      </p>

      <h2>Så hanterar du din egen oro</h2>
      <p>1177 och Krisinformation.se ger råd som de här:</p>
      <ul>
        <li>
          <strong>Prata med någon.</strong> Att sätta ord på oron gör ofta att problemen känns mindre. Det kan vara en
          närstående eller en stödlinje.
        </li>
        <li>
          <strong>Begränsa nyheterna.</strong> Sätt en gräns för hur länge du läser nyheter och sociala medier, stäng av
          notiser och undvik nyheter precis innan du ska sova. Du kan också låta bli nyheter helt under en period.
        </li>
        <li>
          <strong>Håll fast vid rutinerna.</strong> Gå upp och lägg dig på samma tider, ät regelbundet och rör på dig. Det
          är lättare att känna oro när man är trött, hungrig eller stressad.
        </li>
        <li>
          <strong>Gör saker du mår bra av.</strong> En promenad, musik, en bok, matlagning eller att ringa en vän.
        </li>
        <li>
          <strong>Tillåt dig att känna.</strong> Ilska, sorg och oro är normala reaktioner och går ofta över.
        </li>
      </ul>

      <h2>Skilj på det du kan och inte kan påverka</h2>
      <p>1177 föreslår en enkel övning:</p>
      <ol>
        <li>Skriv upp allt du oroar dig för.</li>
        <li>Välj ut det du kan påverka och gör en plan med små, rimliga steg.</li>
        <li>Fråga dig om resten: hur stor är risken att det värsta faktiskt händer? Ta reda på fakta om du behöver, och
          försök sedan att inte lägga mer tid på det du inte kan påverka.</li>
      </ol>
      <p>
        För många hamnar hemberedskapen på listan över saker man kan påverka. Börja med{" "}
        <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link> eller gå igenom{" "}
        <Link href="/checklista">checklistan</Link> i lugn takt. Läs nyheter från källor du litar på – guiden om{" "}
        <Link href="/guider/kallkritik-i-kris">källkritik i kris</Link> hjälper dig att sortera.
      </p>

      <h2>Prata med barn om oro</h2>
      <p>Krisinformation.se ger sex råd till vuxna:</p>
      <ol>
        <li><strong>Kolla läget.</strong> Ta reda på vad barnet vet och vilka frågor det har.</li>
        <li><strong>Ställ konkreta frågor,</strong> till exempel om de har pratat om det i skolan.</li>
        <li><strong>Var nyfiken och observant.</strong> De flesta barn visar på något sätt om de är oroliga.</li>
        <li><strong>Hjälp barnet att förstå</strong> med grundläggande information, utan läskiga detaljer.</li>
        <li><strong>För inte över din egen oro.</strong> Det som oroar en vuxen behöver inte påverka ett barn på samma
          sätt.</li>
        <li><strong>Ge hopp.</strong> Berätta att det finns många människor som arbetar för att det ska ordna sig.</li>
      </ol>
      <p>
        1177 råder också vuxna att inte låta barnet behöva hantera den vuxnes oro – prata med andra vuxna om din egen.
        Fler råd om barn och beredskap finns i guiden om{" "}
        <Link href="/guider/hemberedskap-for-barnfamiljer">hemberedskap för barnfamiljer</Link>.
      </p>

      <h2>Stödlinjer att ringa</h2>
      <p>Krisinformation.se samlar flera stödlinjer, bland annat:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Stödlinje</th>
              <th>För vem</th>
              <th>Kontakt</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Hjälplinjen</td><td>Den som mår dåligt eller är i en svår livssituation</td><td>90 390</td></tr>
            <tr><td>Självmordslinjen</td><td>Den som har tankar på att ta sitt liv, och närstående</td><td>90 101</td></tr>
            <tr><td>Jourhavande medmänniska</td><td>Alla som behöver prata, varje natt kl. 21–06</td><td>08-702 16 80</td></tr>
            <tr><td>Äldrelinjen</td><td>Den som är över 65</td><td>020-22 22 33</td></tr>
            <tr><td>Föräldralinjen</td><td>Den som är orolig för ett barn</td><td>020-85 20 00</td></tr>
            <tr><td>Jourhavande präst</td><td>Akut samtals- och krisstöd</td><td>Via 112</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Barn och unga kan vända sig till Bris, och på UMO.se finns information för dig mellan 13 och 25 år. Öppettider
        kan ändras, så kontrollera på stödlinjens webbplats.
      </p>

      <Callout title="När du behöver mer hjälp" tone="brick">
        <p>
          Om oron håller i sig länge eller gör att du inte klarar jobb eller skola, ring 1177 eller kontakta vårdcentralen.
          Har du tankar på att ta ditt liv, eller är det akut: ring 112.
        </p>
      </Callout>

      <Faq
        items={[
          {
            q: "Hur slutar man oroa sig för krig?",
            a: "Det går sällan att sluta helt, men det går att göra oron mindre: begränsa nyheterna, håll fast vid rutiner, prata med någon och gör det du kan påverka, till exempel hemberedskapen. Ring 1177 om oron tar över vardagen.",
          },
          {
            q: "Hur pratar man med barn om kris och krig?",
            a: "Ta reda på vad barnet vet, svara ärligt med enkel information utan läskiga detaljer, för inte över din egen oro och berätta att det finns många vuxna som arbetar för att det ska ordna sig.",
          },
          {
            q: "Vart kan man ringa om man känner oro?",
            a: "Hjälplinjen 90 390, Jourhavande medmänniska 08-702 16 80 nattetid och Äldrelinjen 020-22 22 33 för dig över 65. Vid tankar på att ta ditt liv: Självmordslinjen 90 101, eller 112 om det är akut.",
          },
        ]}
      />
    </>
  );
}
