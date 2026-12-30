import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap (med frågor och svar)", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
  { name: "Myndigheten för civilt försvar: Betalningar och kontanter i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/betalningar-och-kontanter-i-kris/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/din-beredskap/hemberedskap/" },
  { name: "EU-kommissionen: arbetsdokument om minst 72 timmars självförsörjning, SWD(2026) 826 (på engelska)", url: "https://data.consilium.europa.eu/doc/document/ST-15243-2026-ADD-2/en/pdf" },
  { name: "72tuntia.fi: Finlands beredskapsrekommendation (på svenska)", url: "https://72tuntia.fi/sv/" },
  { name: "DSB, Norge: Egenberedskap (på norska)", url: "https://www.dsb.no/sikkerhverdag/egenberedskap/" },
  { name: "Styrelsen for Samfundssikkerhed, Danmark: Forberedt på kriser (på danska)", url: "https://samsik.dk/forberedt/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>I Sverige är det minst en vecka som gäller, inte 72 timmar.</strong> Myndigheten för civilt försvar (MCF,
        tidigare MSB) rekommenderar att alla som kan har mat, vatten, värme och radio så att de klarar sig i minst sju
        dagar. Men 72 timmar är ett bra första mål, och myndigheten skriver själv att det är bättre än inget.
      </p>

      <h2>Varför säger vissa 72 timmar?</h2>
      <p>
        72 timmar är ett äldre budskap i Sverige och fortfarande måttet i flera andra länder. Enligt MCF har siffran
        använts av myndigheter i USA och Kanada, men även av många kommuner och organisationer här hemma. Därför kan
        du fortfarande stöta på den.
      </p>
      <p>
        År 2020 kom ett försvarspolitiskt beslut om att rekommendera privatpersoner en veckas beredskap. Sedan 2024 är
        budskapet ”minst en vecka”, enligt MCF. Hittar du ett svenskt råd om tre dygn är det alltså troligen gammalt.
      </p>

      <h2>Vad säger EU och våra grannländer?</h2>
      <p>
        EU-kommissionen beskriver minst 72 timmar som en lägsta nivå, inte som ett tak. I ett arbetsdokument från oktober
        2026 nämner kommissionen att en del länder har valt en vecka eller längre. Det svenska rådet går alltså längre än
        EU:s lägstanivå, men säger inte emot den.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Var</th>
              <th>Rekommendation</th>
              <th>Vem står bakom</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Sverige</td><td>Minst en vecka</td><td>Myndigheten för civilt försvar</td></tr>
            <tr><td>Norge</td><td>En vecka</td><td>DSB</td></tr>
            <tr><td>Finland</td><td>Minst tre dygn</td><td>Myndigheter och organisationer (72 timmar)</td></tr>
            <tr><td>Danmark</td><td>Tre dygn</td><td>Styrelsen for Samfundssikkerhed</td></tr>
            <tr><td>EU</td><td>Minst 72 timmar</td><td>EU-kommissionen</td></tr>
          </tbody>
        </table>
      </div>
      <p>Uppgifterna är kontrollerade i december 2026. Bor du i Sverige är det de svenska råden du ska utgå från.</p>

      <h2>Varför räcker det inte med tre dygn?</h2>
      <p>
        En vecka ger samhället tid att samla sina resurser och hjälpa dem som har svårast att klara sig själva. Så
        förklarar MCF rådet. Ju fler som reder sig på egen hand, desto mer hjälp finns det till andra.
      </p>
      <p>
        Behöver du stöd i vardagen har du rätt till det även i en kris, men hjälpen kan se annorlunda ut eller dröja.
        Läs mer i guiden om{" "}
        <Link href="/guider/beredskap-for-aldre-och-funktionsnedsattning">beredskap för äldre och personer med funktionsnedsättning</Link>.
      </p>

      <h2>Vad är skillnaden i praktiken?</h2>
      <p>
        Skillnaden är främst mer vatten och mat. Radio, ficklampa, kök och varma filtar behöver du oavsett om målet är tre
        dygn eller sju. MCF räknar med 3–5 liter vatten per vuxen och dygn, till dryck, matlagning och grundläggande
        hygien. Då blir det så här:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Antal vuxna</th>
              <th>Vatten i 3 dygn</th>
              <th>Vatten i 7 dygn</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>9–15 liter</td><td>21–35 liter</td></tr>
            <tr><td>2</td><td>18–30 liter</td><td>42–70 liter</td></tr>
            <tr><td>4</td><td>36–60 liter</td><td>84–140 liter</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Husdjur behöver också vatten. Räkna på ditt eget hushåll i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <Callout title="Två råd som inte följer tredygnsmåttet" tone="straw">
        <ul>
          <li>
            <strong>Medicin:</strong> har du receptbelagd medicin för långvarig behandling är rådet att ha för en månad
            hemma. Det finns undantag, så fråga vården eller apoteket vad som gäller för dig. Läs mer
            om <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
          </li>
          <li>
            <strong>Kontanter:</strong> Riksbanken rekommenderar 1 000 kronor per vuxen, tänkt att täcka ungefär en
            veckas inköp av livsnödvändiga varor. Läs mer om <Link href="/guider/kontanter-hemma">kontanter hemma</Link>.
          </li>
        </ul>
      </Callout>

      <h2>Hur går du från 72 timmar till en vecka?</h2>
      <p>Börja med det som räcker i tre dygn och fyll på lite i taget. Ett förslag på ordning:</p>
      <ol>
        <li><strong>Fyll vatten för tre dygn</strong> i rena flaskor eller dunkar avsedda för dricksvatten.</li>
        <li>
          <strong>Köp lite extra av mat du redan äter</strong> och som klarar rumstemperatur. Se{" "}
          <Link href="/guider/matforrad-vid-kris">vad som ska finnas i matförrådet</Link>.
        </li>
        <li><strong>Ordna radio, ljus och värme.</strong> En batteriradio, ficklampor, extra batterier och varma filtar.</li>
        <li><strong>Skriv en lista på papper</strong> med viktiga telefonnummer.</li>
        <li><strong>Öka vatten och mat till sju dygn</strong> när grunderna är på plats.</li>
        <li><strong>Prata med grannarna</strong> om vad ni kan dela på.</li>
      </ol>
      <p>
        Saknar du plats eller pengar för en hel vecka är MCF:s råd att göra vad du kan. Guiden om{" "}
        <Link href="/guider/hemberedskap-pa-budget">hemberedskap på budget</Link> visar var du kan börja, och hela
        genomgången finns i <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link>.
      </p>
      <Products ids={["batteriradio", "vattendunk", "ficklampa", "stormkok"]} />

      <Faq
        items={[
          {
            q: "Är det 72 timmar eller en vecka som gäller i Sverige?",
            a: "Minst en vecka. Det är vad Myndigheten för civilt försvar rekommenderar alla som kan. 72 timmar är ett äldre budskap, men fortfarande bättre än ingen beredskap alls.",
          },
          {
            q: "Vad händer efter en vecka?",
            a: "Det går inte att säga exakt, enligt Myndigheten för civilt försvar. Tanken är att samhället under veckan har fått tid att samla sina resurser för att hantera situationen så bra som möjligt.",
          },
          {
            q: "Är det lag på att ha hemberedskap?",
            a: "Rådet om minst en vecka är en rekommendation från myndigheterna. Du anpassar det efter ditt hushålls behov och förutsättningar.",
          },
        ]}
      />
    </>
  );
}
