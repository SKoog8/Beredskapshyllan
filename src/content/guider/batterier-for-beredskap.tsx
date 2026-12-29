import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Myndigheten för civilt försvar: Hantera hushållsbatterier säkert", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/ladda-och-hantera-dina-batterier-sakert/hantera-hushallsbatterier-sakert/" },
  { name: "Myndigheten för civilt försvar: Hantera mindre litiumjonbatterier säkert", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/ladda-och-hantera-dina-batterier-sakert/hantera-mindre-litiumjonbatterier-sakert/" },
  { name: "Energizer: MAX alkaliska batterier (tillverkarens uppgifter)", url: "https://energizer.com/eu/ireland/?p=477" },
  { name: "Energizer: Ultimate Lithium AA (tillverkarens uppgifter)", url: "https://energizer.com/eu/uk/?p=3428" },
  { name: "Duracell: Vanliga frågor om batterier", url: "https://www.duracell.com/en-us/faq/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Batterier för beredskap är de engångs- och laddbara batterier som håller igång radio, ficklampor och
        pannlampor när strömmen går.</strong> Myndigheten för civilt försvar (MCF) har med extra batterier på sin
        checklista för hemberedskap, tillsammans med laddade powerbanks. Här går vi igenom vilka sorter som passar bäst
        i förrådet, hur många du behöver och hur du förvarar dem säkert.
      </p>

      <h2>Vad behöver batterier i krisförrådet?</h2>
      <p>
        Börja med att gå runt hemma och skriva upp allt i beredskapen som går på batterier och vilken storlek det tar.
        MCF:s checklistor nämner bland annat:
      </p>
      <ul>
        <li>en radio som går på batteri, vev eller solceller – läs mer i guiden om{" "}
          <Link href="/guider/valj-vevradio">att välja vevradio</Link></li>
        <li>ficklampa och pannlampa med extra batterier</li>
        <li>extra batterier och laddade powerbanks till mobilen</li>
      </ul>
      <p>
        Lägg gärna till brandvarnare och eventuell kolmonoxidvarnare på listan. Det blir mycket enklare om så många
        prylar som möjligt går på samma storlek, till exempel AA eller AAA. Då räcker förrådet till allt, och du kan
        flytta batterier mellan prylarna.
      </p>

      <h2>Alkaliska, litium eller laddbara?</h2>
      <p>
        De vanliga batterierna i butiken är alkaliska. Det finns också engångsbatterier av litium och laddbara
        batterier i samma storlekar. Alla tre fungerar i beredskapen, men de har olika styrkor.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Fördelar</th>
              <th>Tänk på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Alkaliska (engångs)</td>
              <td>Billiga, finns överallt, håller länge i förrådet</td>
              <td>Kan läcka om de sitter kvar i en pryl länge</td>
            </tr>
            <tr>
              <td>Litium (engångs)</td>
              <td>Längst lagringstid och klarar kyla bättre</td>
              <td>Dyrare. Inte samma sak som laddbara litiumjonbatterier</td>
            </tr>
            <tr>
              <td>Laddbara</td>
              <td>Billiga i drift för prylar du använder ofta</td>
              <td>Laddar ur sig med tiden och behöver en laddare och ström</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Tillverkarna anger hur länge batterierna håller i förrådet. Energizer skriver till exempel att deras alkaliska
        AA- och AAA-batterier håller laddningen i upp till 10 år, och att deras litiumbatterier i storlek AA håller i
        upp till 25 år och fungerar från −40 till 60 °C. Det är tillverkarens egna uppgifter och de gäller just de
        batterierna. Titta på bäst före-datumet som står på förpackningen till dina batterier.
      </p>
      <p>
        Litium är därför ett bra val till prylar som ska ligga orörda länge eller användas i kyla, till exempel en
        ficklampa i bilen. Läs mer i guiden om <Link href="/guider/beredskap-i-bilen-pa-vintern">beredskap i bilen
        på vintern</Link>.
      </p>

      <h2>Laddbara batterier i beredskapen</h2>
      <p>
        Laddbara batterier är bra till vardagsprylar, men i ett långt strömavbrott går de bara att ladda om du har en
        annan strömkälla, till exempel en solcellsladdare eller en kraftstation. De laddar också ur sig när de ligger.
        Hur mycket står ofta på förpackningen. Ha därför alltid några engångsbatterier som reserv, och ladda de
        laddbara regelbundet.
      </p>
      <p>
        Följ tillverkarens anvisningar för batteri och laddare. MCF råder dessutom att ladda på ett hårt underlag och
        med uppsikt, helst när du är hemma och vaken, och att avbryta laddningen om något låter, luktar, läcker eller
        blir onormalt varmt. Läs mer om laddning och reservkraft i guiden om{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>
      <Products ids={["laddbara-batterier"]} />

      <h2>Hur många batterier behöver du?</h2>
      <p>
        Det finns ingen officiell siffra. Räkna i stället utifrån dina egna prylar. Hur länge en pryl går på en
        uppsättning batterier brukar stå i bruksanvisningen.
      </p>
      <Callout title="Så räknar du" tone="straw">
        <p>
          Exempel med antaganden: Pannlampan lyser 20 timmar på låg nivå med en uppsättning batterier enligt
          bruksanvisningen. Du använder den ungefär 3 timmar per kväll. På en vecka blir det 7 × 3 = 21 timmar, alltså
          drygt en uppsättning. Räkna med två uppsättningar per lampa, och gör likadant för radion och de andra
          prylarna.
        </p>
      </Callout>
      <Products ids={["pannlampa", "batteriradio"]} />

      <h2>Förvara batterierna rätt</h2>
      <p>
        Batterier kan orsaka brand om polerna kortsluts, även när de är använda. MCF ger de här råden för
        hushållsbatterier:
      </p>
      <ul>
        <li><strong>Förvara nya batterier i originalförpackningen.</strong></li>
        <li><strong>Håll metall borta.</strong> Mynt, gem, stålull och andra metallföremål ökar risken för kortslutning.</li>
        <li><strong>Var extra försiktig med 9-voltsbatterier och knappceller.</strong> Polerna sitter nära varandra.
          Tejpa gärna polerna på uttjänta batterier.</li>
        <li><strong>Samla inte stora mängder använda batterier.</strong> Lämna dem regelbundet till batteriholkar,
          återvinningscentraler eller återvinningsstationer.</li>
        <li><strong>Välj en tät behållare som inte brinner, till exempel en glasburk.</strong> Undvik metallburkar
          eftersom metall leder ström.</li>
      </ul>
      <p>
        Duracell rekommenderar att batterier förvaras torrt i rumstemperatur, och skriver att kylskåpet inte behövs
        och inte gör att batterierna håller längre. Tillverkaren råder också att ta ur batterierna ur prylar som inte
        ska användas på flera månader, och att inte blanda gamla och nya batterier eller olika märken i samma pryl
        eftersom det kan få dem att läcka.
      </p>

      <h2>Kontrollera förrådet en gång om året</h2>
      <ol>
        <li>Plocka fram alla batteriprylar och testa att de fungerar.</li>
        <li>Titta efter läckage eller vitt pulver vid polerna. Använd hushållshandskar om du ska torka rent.</li>
        <li>Kontrollera bäst före-datumen och använd de äldsta batterierna först i vardagen.</li>
        <li>Fyll på det du har använt och ladda de laddbara batterierna och powerbankarna.</li>
      </ol>
      <p>
        En bra påminnelse är Beredskapsveckan på hösten. Gå igenom resten av förrådet samtidigt med hjälp av{" "}
        <Link href="/checklista">checklistan</Link>, och läs om <Link href="/fakta/powerbank">powerbanks</Link> om du
        vill ha mer reservkraft till mobilen.
      </p>

      <Faq
        items={[
          {
            q: "Vilka batterier håller längst i förrådet?",
            a: "Litiumbatterier för engångsbruk har längst lagringstid enligt tillverkarna, följt av alkaliska. Kontrollera bäst före-datumet på förpackningen.",
          },
          {
            q: "Ska man förvara batterier i kylskåpet?",
            a: "Nej. Tillverkaren Duracell rekommenderar torr förvaring i rumstemperatur och skriver att kylskåpet inte gör att batterierna håller längre.",
          },
          {
            q: "Räcker det med laddbara batterier?",
            a: "Ha några engångsbatterier som reserv. Laddbara batterier laddar ur sig med tiden och går bara att ladda om du har en strömkälla, till exempel en solcellsladdare.",
          },
        ]}
      />
    </>
  );
}
