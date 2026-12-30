import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Sotning och brandskyddskontroll", url: "https://www.mcf.se/sv/amnesomraden/skydd-mot-olyckor-och-farliga-amnen/stod-till-kommunal-raddningstjanst/brandskydd-och-forebyggande/sotning-och-brandskyddskontroll/" },
  { name: "Myndigheten för civilt försvar: Föreskrifter och allmänna råd om rengöring (sotning) och brandskyddskontroll, MSBFS 2014:6", url: "https://www.mcf.se/sv/regler/gallande-regler/msbfs-20146/" },
  { name: "Myndigheten för civilt försvar: Elda i kamin, kakelugn, vedspis och andra eldstäder", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/elda-i-kamin-och-andra-eldstader/" },
  { name: "Lag (2003:778) om skydd mot olyckor", url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2003778-om-skydd-mot-olyckor_sfs-2003-778/" },
  { name: "Boverket: Anmälan", url: "https://www.boverket.se/sv/PBL-kunskapsbanken/lov--byggande/anmalningsplikt/anmalan/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En brandskyddskontroll är en återkommande kontroll av att din eldstad och skorsten är brandsäkra.</strong>{" "}
        En braskamin, kakelugn eller öppen spis ska normalt kontrolleras vart tredje år, eller vart sjätte år om du eldar
        lite eller om den finns i ett fritidshus. Kommunen ansvarar för att kontrollen görs, men det är du som ägare som
        ansvarar för att eldstaden är kontrollerad innan du använder den.
      </p>

      <h2>Hur ofta ska brandskyddskontroll göras?</h2>
      <p>
        Hur ofta kontrollen ska göras beror på typen av eldstad och hur mycket du eldar. Intervallen är lika i hela landet
        och står i föreskriften MSBFS 2014:6, som fortfarande gällde i december 2026:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Eldstad</th>
              <th>Längsta tid mellan kontrollerna</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Braskamin, kakelugn eller öppen spis som eldas med ved</td><td>3 år</td></tr>
            <tr><td>Samma eldstäder, om de används i mindre omfattning</td><td>6 år</td></tr>
            <tr><td>Samma eldstäder i ett fritidshus där ingen bor permanent</td><td>6 år</td></tr>
            <tr><td>Helautomatisk pelletskamin</td><td>6 år</td></tr>
            <tr><td>Vedspis för matlagning</td><td>3 år, eller 6 år vid mindre användning eller i fritidshus</td></tr>
            <tr><td>Vedpanna</td><td>3 år, eller 6 år om den bara eldas enstaka gånger per år</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Mindre omfattning</strong> betyder korta eldningar någon gång i veckan eller mindre. Myndigheten för civilt
        försvar (MCF) har en tumregel: under 1 kubikmeter ved per år kan ge sex år mellan kontrollerna, medan över 1,5
        kubikmeter alltid ger tre år. Däremellan görs en bedömning i det enskilda fallet.
      </p>

      <h2>Vad är skillnaden mellan sotning och brandskyddskontroll?</h2>
      <p>
        Vid sotning tas sot och andra brandfarliga beläggningar bort. Vid brandskyddskontroll undersöks om hela
        anläggningen är brandsäker. Det är två olika tjänster, och att det är sotat betyder inte att kontrollen är gjord.
      </p>
      <ul>
        <li><strong>Sotning:</strong> kommunen bestämmer hur ofta. Kommunen kan efter ansökan låta dig sota själv.</li>
        <li><strong>Brandskyddskontroll:</strong> hur ofta bestäms nationellt. Den får du aldrig göra själv.</li>
      </ul>
      <p>Läs mer om <Link href="/fakta/sotning">sotning</Link> i faktabasen.</p>

      <h2>Vad kontrolleras i skorsten och eldstad?</h2>
      <p>
        Kontrollen gäller hela anläggningen: eldstaden, rökkanalen, skorstenen, taket och de byggnadsdelar som ligger
        intill. Kontrollanten tittar bland annat på:
      </p>
      <ul>
        <li>sot och beläggningar, och hur luft kommer in till elden</li>
        <li>skador av till exempel rost, värme, slitage och väder</li>
        <li>avståndet till brännbart material</li>
        <li>drag och täthet</li>
        <li>takstege och andra skydd som behövs för att komma åt skorstenen</li>
        <li>hur eldstaden används och sköts</li>
      </ul>
      <p>
        Enligt MCF är det i första hand en kontroll med ögonen. Misstänker kontrollanten ett fel som inte går att se, till
        exempel en otät rökkanal, kan det behövas en provtryckning eller annan mätning.
      </p>

      <h2>Vem gör kontrollen och vad kostar den?</h2>
      <p>
        Kontrollen görs av en behörig kontrollant som kommunen har utsett, med minst utbildning som
        skorstensfejartekniker. Kommunen beslutar om avgiften, så priset skiljer sig mellan kommuner. Sök på
        ”brandskyddskontroll” på din kommuns eller räddningstjänsts webbplats för att se vad som gäller hos dig.
      </p>
      <p>Så förbereder du dig:</p>
      <ol>
        <li>Leta fram protokollet från förra kontrollen och se när den gjordes.</li>
        <li>Ta fram bruksanvisningen till eldstaden om du har den.</li>
        <li>Se till att kontrollanten kommer åt eldstaden, vinden och taket.</li>
        <li>Fråga i förväg om eldstaden ska vara kall och om något mer behöver göras.</li>
      </ol>

      <h2>Vad händer om det finns brister?</h2>
      <p>
        Du får veta resultatet, och kontrollen ska dokumenteras. Vid allvarligare brister kan du få ett föreläggande, alltså
        krav på att rätta till felet, eller ett förbud mot att elda. Elda inte förrän bristen är åtgärdad om du har fått ett
        eldningsförbud, och fråga kontrollanten om något är oklart.
      </p>

      <h2>Ny eller gammal braskamin – vad gäller?</h2>
      <p>
        Har kaminen stått oanvänd så länge att tiden för kontroll har gått ut ska den kontrolleras innan du eldar igen. Det är
        lätt att missa i ett hus du nyss har köpt, eller med en kamin som bara är tänkt som reserv.
      </p>
      <p>
        Ska du installera en ny eldstad eller rökkanal behöver du enligt Boverket göra en anmälan till byggnadsnämnden och
        få ett startbesked innan arbetet börjar. Efter en soteld ska du kontakta kommunens kontrollant innan du eldar igen.
      </p>

      <Callout title="Är kaminen din reservvärme?" tone="straw">
        <p>
          Se till att kontroll och sotning är gjorda innan du behöver kaminen. MCF:s tumregel, om det saknas en
          eldningsinstruktion, är högst 3 kilo ved i timmen och att kaminen sedan får svalna lika länge som du har eldat.
          Det gäller även vid ett strömavbrott. Ha fungerande <Link href="/guider/brandvarnare">brandvarnare</Link> och en{" "}
          <Link href="/guider/kolmonoxidvarnare">kolmonoxidvarnare</Link>.
        </p>
      </Callout>

      <p>
        Mer om att använda eldstaden i en kris finns i guiderna{" "}
        <Link href="/guider/braskamin-som-reservvarme">braskamin som reservvärme</Link> och{" "}
        <Link href="/guider/ved-for-en-vecka">ved för en vecka</Link>.
      </p>
      <Products ids={["brandvarnare", "kolmonoxidvarnare"]} />

      <Faq
        items={[
          {
            q: "Hur ofta ska en braskamin brandskyddskontrolleras?",
            a: "Normalt vart tredje år. Eldar du bara korta stunder någon gång i veckan eller mindre, eller finns kaminen i ett fritidshus där ingen bor permanent, är det vart sjätte år.",
          },
          {
            q: "Kan jag göra brandskyddskontrollen själv?",
            a: "Nej. Den ska alltid göras av en behörig kontrollant som kommunen har utsett. Sotning kan du däremot få göra själv om kommunen godkänner din ansökan.",
          },
          {
            q: "Får man elda utan brandskyddskontroll?",
            a: "Du som äger eller använder eldstaden ansvarar för att den är kontrollerad innan du eldar. Har tiden gått ut, eller är du osäker: låt bli att elda och kontakta kommunen.",
          },
        ]}
      />
    </>
  );
}
