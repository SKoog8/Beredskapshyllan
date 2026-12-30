import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Energimyndigheten: Så snabbt blir ditt hus kallt", url: "https://www.energimyndigheten.se/energiberedskap/hushall/elavbrott/hall-varmen-i-din-bostad/sa-snabbt-blir-ditt-hus-kallt/" },
  { name: "Energimyndigheten: Värme i villan vid längre elavbrott (broschyr, ET 2019:12)", url: "https://energimyndigheten.a-w2m.se/System/TemplateView.aspx?p=Arkitektkopia&id=16e894e9c3b94b7db363bf4d2105a049" },
  { name: "Energimyndigheten: Värme i lägenheten vid elavbrott (broschyr, ET 2019:11)", url: "https://energimyndigheten.a-w2m.se/System/TemplateView.aspx?p=Arkitektkopia&id=bc3dd45d915844efa78bf431a06bbc4b" },
  { name: "Energimyndigheten: Tips – så bor du kvar vid ett längre värmeavbrott", url: "https://www.energimyndigheten.se/energiberedskap/hushall/elavbrott/tips--sa-bor-du-kvar-vid-ett-langre-varmeavbrott/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett äldre, dåligt isolerat hus kan kylas ut till 5 grader på ungefär ett dygn när det är 10 minusgrader
        ute, medan välisolerade hus från 2000-talet kan klara sig i fyra till sex dygn.</strong> Det visar
        Energimyndighetens jämförelse av tolv exempelhus. Lägenheter håller oftast värmen längre än villor. Här ser du
        siffrorna för olika hustyper och vad du kan göra medan temperaturen sjunker.
      </p>

      <h2>Hur snabbt blir huset kallt vid elavbrott?</h2>
      <p>
        Sju av de tolv exempelhusen når 5 grader inomhus inom ungefär tre dygn vid 10 minusgrader ute. Tabellen visar
        ett urval av Energimyndighetens exempelhus, utan uppvärmning.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Exempelhus</th>
              <th>Inne efter ett dygn, −10 °C ute</th>
              <th>Till +5 °C inne, −10 °C ute</th>
              <th>Till +5 °C inne, 0 °C ute</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Timmerhus, 1880</td><td>3,9 °C</td><td>ungefär ett dygn</td><td>två dygn</td></tr>
            <tr><td>Trähus med tegelfasad, 1935</td><td>6,5 °C</td><td>drygt ett dygn</td><td>tre dygn</td></tr>
            <tr><td>Litet hus med källare, 1950</td><td>8,8 °C</td><td>knappt två dygn</td><td>fyra dygn</td></tr>
            <tr><td>Radhus, 1973</td><td>12,7 °C</td><td>drygt tre dygn</td><td>knappt sju dygn</td></tr>
            <tr><td>Enplanshus, 1988</td><td>10 °C</td><td>drygt två dygn</td><td>drygt fyra dygn</td></tr>
            <tr><td>Kedjehus, 2006</td><td>14,2 °C</td><td>drygt fyra dygn</td><td>nio dygn</td></tr>
            <tr><td>Lågenergivilla, 2007</td><td>–</td><td>sex dygn</td><td>drygt tolv dygn</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Se siffrorna som en fingervisning, inte ett löfte. I myndighetens broschyr från 2019 kyls flera hustyper ut
        snabbare än så: en 70-talsvilla går från 20 till 5 grader på ungefär ett dygn vid 10 minusgrader ute. Planera
        därför hellre för den kortare tiden.
      </p>

      <h2>Hur länge håller en lägenhet värmen?</h2>
      <p>
        En lägenhet i ett betonghus håller ofta värmen i flera dygn. Enligt Energimyndighetens broschyr tar det ungefär
        sju dygn för ett flerbostadshus med betongstomme från 1960-talet att gå från 20 till 5 grader när det är 10
        minusgrader ute. För ett mindre flerbostadshus i trä från 1940-talet är det ungefär två dygn.
      </p>
      <p>
        Skillnaden beror på att en tung stomme lagrar mycket värme, att en mindre del av väggarna är ytterväggar och att
        den mekaniska ventilationen ofta stannar vid elavbrott. Läs mer om{" "}
        <Link href="/guider/hemberedskap-i-lagenhet">hemberedskap i lägenhet</Link>.
      </p>

      <h2>Vad avgör hur fort det går?</h2>
      <ul>
        <li><strong>Temperaturen ute.</strong> Ju kallare, desto snabbare kyls huset ut.</li>
        <li><strong>Isolering och fönster.</strong> Tilläggsisolering och fönsterbyte ger dig mer tid.</li>
        <li><strong>Vind och ventilation.</strong> Ett utsatt läge och ett dragigt hus förkortar tiden.</li>
        <li><strong>Eldstad.</strong> En kamin eller kakelugn räcker sällan till hela huset, men kan hålla ett rum
          varmt.</li>
      </ul>
      <p>
        Räkna inte med att pannan eller fjärrvärmen fungerar. Även pellets, olja, vattenburen vedvärme och fjärrvärme
        behöver oftast el till pumpar och styrning.
      </p>

      <h2>När är det för kallt för att bo kvar?</h2>
      <p>
        Om det är under 10 grader inne under en längre tid kan det bli ohållbart att stanna, enligt Energimyndigheten.
        Friska och väl påklädda personer klarar att vistas en kortare tid i ett hus vid 5 grader. Äldre och sjuka kan
        behöva flytta tidigare. Vänta därför inte in en viss siffra om någon hemma fryser eller mår dåligt.
      </p>
      <p>
        Fråga först släkt, vänner eller grannar som har värme. Lyssna på Sveriges Radio P4 och hör med kommunen om det
        finns en värmestuga eller <Link href="/fakta/trygghetspunkt">trygghetspunkt</Link>. Lär dig också tecknen på{" "}
        <Link href="/guider/nedkylning-hypotermi">nedkylning</Link>, och ring 112 om det är akut.
      </p>

      <h2>Vad ska du göra medan huset kyls ut?</h2>
      <p>Börja direkt, medan det fortfarande är varmt inne:</p>
      <ol>
        <li><strong>Välj ett rum</strong> och samla alla där. Stäng dörrarna till resten av bostaden.</li>
        <li><strong>Täta drag</strong> vid fönster och dörrar, och lägg mattor på golvet. Se till att ni fortfarande
          kan ta er ut snabbt.</li>
        <li><strong>Häng filtar för fönstren på natten.</strong> Ta bort dem på dagen så att solen kan värma.</li>
        <li><strong>Tappa upp dricksvatten</strong> medan det finns tryck i kranen.</li>
        <li><strong>Ta fram varma kläder och sovsäckar</strong>, och sov i samma rum, gärna i ett tält eller en
          koja.</li>
        <li><strong>Följ temperaturen</strong> med en termometer som inte behöver el, både i rummet och där
          vattenrören är mest utsatta.</li>
      </ol>
      <p>
        Fler råd finns i guiden <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>.
      </p>
      <Callout title="Elda och vädra säkert" tone="brick">
        <p>
          Använd aldrig grill eller elverk inomhus, eftersom det finns risk för{" "}
          <Link href="/fakta/kolmonoxid">kolmonoxidförgiftning</Link>. Använder du en kamin som är gjord för inomhusbruk:
          följ tillverkarens anvisningar, vädra kort och ofta och täpp aldrig till ventilationen. Kamin och levande ljus
          ska vara släckta när ni sover.
        </p>
      </Callout>
      <Products ids={["inomhustermometer", "tatningslist"]} />

      <h2>När fryser vattenrören?</h2>
      <p>
        Risken finns när det blir under noll grader där rören går. Det kan ske tidigare i en krypgrund, en kall källare
        eller en yttervägg än i rummet där du sitter. Finns det risk för minusgrader inne råder Energimyndigheten
        villaägare att tömma vattnet: stäng huvudkranen, öppna alla kranar tills det slutar rinna och stäng dem igen.
      </p>
      <p>
        Vattenburna värmesystem kan vara svåra att tömma. Ta hjälp av en rörmokare och fråga försäkringsbolaget vad som
        krävs för att försäkringen ska gälla. Bor du i lägenhet kontaktar du hyresvärden eller föreningen. Läs mer om{" "}
        <Link href="/guider/frusna-vattenror">frusna vattenrör</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur länge håller ett hus värmen utan el?",
            a: "Vid 10 minusgrader ute tar det ungefär ett dygn för ett gammalt timmerhus att nå 5 grader inne, drygt två dygn för ett enplanshus från 80-talet och sex dygn för en lågenergivilla. Det visar Energimyndighetens exempelhus. Ditt eget hus kan skilja sig från exemplen.",
          },
          {
            q: "Hur kallt kan det vara inne innan man måste flytta?",
            a: "Om temperaturen långvarigt är under 10 grader kan det bli ohållbart att bo kvar, enligt Energimyndigheten. Äldre och sjuka kan behöva flytta tidigare.",
          },
          {
            q: "Ska man vädra när det är elavbrott och kallt?",
            a: "Ja, vädra kort och regelbundet för att få in frisk luft. Det är särskilt viktigt om du har tänt ljus eller använder en kamin inomhus.",
          },
        ]}
      />
    </>
  );
}
