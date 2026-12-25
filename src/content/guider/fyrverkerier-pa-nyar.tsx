import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Myndigheten för civilt försvar: Så skjuter du fyrverkerier säkert", url: "https://www.mcf.se/sv/rad-till-privatpersoner/fyrverkerier/sa-skjuter-du-fyrverkerier-sakert/" },
  { name: "Myndigheten för civilt försvar: Regler för att skjuta fyrverkerier", url: "https://www.mcf.se/sv/rad-till-privatpersoner/fyrverkerier/regler-for-att-skjuta-fyrverkerier/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Det viktigaste när du skjuter fyrverkerier är att vara nykter och följa bruksanvisningen – de flesta
        olyckor beror inte på trasiga produkter utan på felaktig hantering.</strong> Det säger Myndigheten för civilt
        försvar (MCF). De flesta fyrverkeriolyckor sker runt nyår, och vanligast är brännskador och sårskador på ögon,
        hörsel, händer och fingrar.
      </p>

      <h2>Vilka regler gäller för fyrverkerier?</h2>
      <ul>
        <li><strong>18 år</strong> för att köpa eller använda utomhusfyrverkerier. Det är olagligt att ge dem till någon
          under 18.</li>
        <li><strong>12 år</strong> för inomhusfyrverkerier i kategori F1.</li>
        <li><strong>Smällare</strong> kräver tillstånd sedan 2002 och utbildning sedan 2015.</li>
        <li><strong>Raketer med styrpinne</strong> kräver tillstånd och utbildning sedan 2019. Tillstånd söks hos kommunen.</li>
        <li>På nyår behövs vanligen inget tillstånd, men i tätorter kan det behövas. Kommunen kan ha egna regler – fråga
          kommunen eller polisen om du är osäker.</li>
      </ul>
      <p>
        Smällare och pinnraketer som köpts utomlands eller på nätet får inte heller användas utan tillstånd, och
        Tullverket kan beslagta dem.
      </p>

      <h2>Så ser du att fyrverkeriet är godkänt</h2>
      <ul>
        <li>CE-märke och registreringsnummer</li>
        <li>tydlig bruksanvisning och åldersgräns</li>
        <li>uppgift om tillverkare eller importör</li>
        <li>texten "Får användas av allmänheten" om pjäsen får användas utan tillstånd.</li>
      </ul>
      <p>Även tomtebloss räknas som fyrverkeri och ska vara CE-märkta.</p>

      <h2>MCF:s tio råd för ett säkrare fyrverkeri</h2>
      <ol>
        <li>Kontrollera att pjäsen inte är skadad – lämna tillbaka skadade pjäser.</li>
        <li>Förbered fyrverkeriet i god tid, gärna när det är ljust.</li>
        <li>Var nykter.</li>
        <li>Följ bruksanvisningen.</li>
        <li>Håll aldrig en tänd pjäs i handen om inte bruksanvisningen tillåter det.</li>
        <li>Luta dig aldrig över en tänd pjäs.</li>
        <li>Håll säkerhetsavståndet – och se till att åskådarna gör det.</li>
        <li>Gå inte fram till en pjäs som inte fungerat. Vänta, och tänd den inte igen.</li>
        <li>Tänk på brandrisken.</li>
        <li>Visa hänsyn mot människor och djur.</li>
      </ol>

      <h2>Var ska man skjuta?</h2>
      <p>
        Välj en öppen plats utan träd, med plan mark så att pjäserna står stadigt. Håll avstånd till byggnader, vägar och
        parkerade bilar. En fyrverkeritårta ska stå på plant och hårt underlag och kan stabiliseras med något som inte
        brinner. Det är livsfarligt att luta sig över tårtan när stubinen är tänd.
      </p>

      <Callout title="Om pjäsen inte går av" tone="brick">
        <p>
          Gå aldrig fram till en pjäs som tänts men inte avfyrats. Vänta minst 15 minuter och försök inte tända den igen,
          om inte bruksanvisningen säger något annat. Använd aldrig en pjäs som blivit fuktig. Lämna tillbaka den där du
          köpte den.
        </p>
      </Callout>

      <h2>Trasig eller farlig pjäs?</h2>
      <p>
        En pjäs som inte fungerar ska alltid reklameras, och du ska kunna lämna tillbaka den där du köpte den. MCF vill
        också att du anmäler produkter som är defekta eller farliga, gärna med bilder och uppgifter från förpackningen.
        Det går att göra anonymt. Ett godkännande garanterar aldrig att en produkt är säker i alla lägen – därför är
        bruksanvisningen och säkerhetsavståndet viktigast.
      </p>

      <h2>Barn, ungdomar och husdjur</h2>
      <p>
        Unga under 18, framför allt pojkar, toppar skadestatistiken. MCF uppmanar vuxna att inte langa fyrverkerier och
        föräldrar att hålla koll på vad barnen får levererat från nätbutiker. Hundar och katter kan bli mycket rädda –
        se <Link href="/guider/beredskap-for-husdjur">beredskap för husdjur</Link>.
      </p>
      <p>
        Vid en allvarlig skada ringer du 112. Grunderna lär du dig på en{" "}
        <Link href="/guider/forsta-hjalpen-kurs">kurs i första hjälpen</Link>, och se till att{" "}
        <Link href="/guider/brandvarnare">brandvarnarna fungerar</Link> och att du vet var{" "}
        <Link href="/guider/brandslackare-och-brandfilt">brandsläckaren</Link> finns.
      </p>

      <Faq
        items={[
          {
            q: "Hur gammal måste man vara för att skjuta fyrverkerier?",
            a: "18 år för att köpa och använda utomhusfyrverkerier. För inomhusfyrverkerier i kategori F1 är åldersgränsen 12 år.",
          },
          {
            q: "Behöver man tillstånd för att skjuta fyrverkerier på nyår?",
            a: "Oftast inte, men i tätorter kan det krävas, och kommunen kan ha egna regler. Smällare och raketer med pinne kräver alltid tillstånd och utbildning.",
          },
          {
            q: "Vad gör man om en raket eller tårta inte går av?",
            a: "Gå inte fram till den. Vänta minst 15 minuter, tänd den inte igen om inte bruksanvisningen tillåter det, och lämna tillbaka den där du köpte den.",
          },
        ]}
      />
    </>
  );
}
