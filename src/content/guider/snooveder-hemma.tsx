import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "SMHI: Varning för snöfall", url: "https://www.smhi.se/kunskapsbanken/meteorologi/varningar-och-meddelanden/varning-for-snofall" },
  { name: "Krisinformation.se: Stormar", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/extremvader-och-naturolyckor/stormar-och-ovader/stormar-och-ovader/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Vid ett snöoväder är det säkraste att stanna hemma: SMHI avråder vid orange varning från onödiga resor
        och vid röd varning från att ge sig ut i trafiken alls.</strong> Snöröjning och räddningstjänst kan ha svårt att
        komma fram, och nära noll grader är det risk för elavbrott i områden med luftburna ledningar. Med lite
        förberedelser klarar du dig hemma tills vägarna är öppna igen.
      </p>

      <h2>Vad betyder SMHI:s varningar för snöfall?</h2>
      <p>
        SMHI varnar för snöfall på tre nivåer. Varningen bygger på vilka konsekvenser snön väntas få där den faller –
        samma mängd snö påverkar en storstad i södra Sverige mer än Norrlands inland.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Varning</th>
              <th>Exempel på konsekvenser enligt SMHI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gul</td>
              <td>Längre restider, förseningar i kollektivtrafiken. Risk för störningar i el- och telenät nära noll
                grader.</td>
            </tr>
            <tr>
              <td>Orange</td>
              <td>Ge dig inte ut i trafiken i onödan. Snöröjning och räddningstjänst kan ha svårt att komma fram.
                Elavbrott är sannolika i områden med luftburna ledningar.</td>
            </tr>
            <tr>
              <td>Röd</td>
              <td>Ge dig inte ut i trafiken. Räddningsinsatser kan ta lång tid. Förbered dig på långa och omfattande
                elavbrott.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Följ varningarna på smhi.se och i SMHI:s app. Vid stora händelser samlar{" "}
        <Link href="/fakta/krisinformation-se">Krisinformation.se</Link> myndigheternas information.
      </p>

      <h2>Innan snön kommer</h2>
      <ul>
        <li>Se över din hemberedskap: klarar ni er några dagar utan el, värme och vatten?</li>
        <li>Ladda mobiler, datorer och powerbanks.</li>
        <li>Handla det ni behöver innan vägarna blir svåra, och ha mat som går att äta utan att laga.</li>
        <li>Ta in eller surra fast lösa saker på balkong och tomt om det också väntas hård vind.</li>
        <li>Ha en <Link href="/guider/valj-vevradio">batteri- eller vevradio</Link> för att kunna följa nyheterna om
          strömmen går.</li>
        <li>Måste du ändå köra: packa bilen enligt guiden om{" "}
          <Link href="/guider/beredskap-i-bilen-pa-vintern">beredskap i bilen på vintern</Link>.</li>
      </ul>

      <h2>Om strömmen går när det är kallt</h2>
      <p>
        Ett hus blir snabbt kallt utan värme. Myndigheten för civilt försvar (MCF) ger några råd för att hålla värmen:
      </p>
      <ul>
        <li>Välj ett rum att vara i. Häng filtar för fönstren och lägg mattor på golvet – det är golven som blir kalla
          först.</li>
        <li>Täta springor vid fönster och dörrar med tejp, filt eller plast, men se till att ni fortfarande kan ta er
          ut.</li>
        <li>Klä dig lager på lager, med ull närmast kroppen. Ta på mössa, vantar och tjocka sockor.</li>
        <li>Var flera i samma rum och sov i sovsäck, gärna i en koja under ett bord täckt med filtar.</li>
        <li>Vädra regelbundet om du eldar eller har levande ljus, och använd aldrig kamin eller ljus när du sover.</li>
      </ul>
      <p>
        Fler råd finns i guiden om att <Link href="/guider/hall-varmen-vid-stromavbrott">hålla värmen vid
        strömavbrott</Link>.
      </p>
      <Products ids={["sovsack", "powerbank", "vevradio"]} />

      <h2>Frusna vattenrör</h2>
      <p>
        Vid ett långt strömavbrott kan vattnet frysa i rör och ledningar och orsaka vattenskador. Rör som är väl isolerade
        klarar sig längre.
      </p>
      <Callout title="Tina aldrig en ispropp med öppen låga" tone="brick">
        <p>
          Misstänker du att ett rör har frusit: stäng av vattnet och kontakta en VVS-firma och ditt försäkringsbolag.
          Att tina med öppen låga kan vara mycket brandfarligt, enligt MCF.
        </p>
      </Callout>

      <h2>När ovädret är över</h2>
      <ul>
        <li>Vänta med att gå ut tills du vet att ovädret har avtagit – det kan komma vindbyar även när det ser lugnt
          ut.</li>
        <li>Gå aldrig nära elledningar som har hamnat på marken. De kan vara strömförande och livsfarliga.</li>
        <li>Var försiktig i skogen, där skadade träd kan falla plötsligt.</li>
        <li>Titta efter snö och istappar som kan falla från taket. Läs när du behöver{" "}
          <Link href="/guider/skotta-taket">skotta taket</Link> och hur det görs säkert.</li>
        <li>Hör efter hur grannarna har det, särskilt de som är äldre eller bor ensamma.</li>
      </ul>
      <p>
        Mer om hur du förbereder huset finns i guiden{" "}
        <Link href="/guider/forbered-huset-for-storm">förbered huset för storm</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Ska man köra bil vid orange varning för snöfall?",
            a: "SMHI råder dig att inte ge dig ut i trafiken i onödan, eller att vara förberedd på att bli stillastående. Vid röd varning ska du inte ge dig ut i trafiken alls.",
          },
          {
            q: "Varför blir det strömavbrott när det snöar?",
            a: "Blöt snö nära noll grader och träd som faller kan skada luftburna elledningar. SMHI räknar med risk för elavbrott redan vid gul varning i sådana områden, och med långa avbrott vid röd varning.",
          },
          {
            q: "Hur håller man värmen hemma utan el?",
            a: "Samla familjen i ett rum, täck fönster och golv med filtar och mattor, klä er i flera lager med ull närmast kroppen och sov i sovsäck. Vädra regelbundet om du eldar eller har levande ljus.",
          },
        ]}
      />
    </>
  );
}
