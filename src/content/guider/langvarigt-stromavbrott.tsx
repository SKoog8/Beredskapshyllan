import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Strömavbrott", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/stromavbrott/" },
  { name: "Elsäkerhetsverket: Vid strömavbrott", url: "https://www.elsakerhetsverket.se/privatpersoner/du-ar-ansvarig-for-elen/vid-stromavbrott/" },
  { name: "Energimyndigheten: Inget vatten i kranen – så förbereder du dig", url: "https://www.energimyndigheten.se/energiberedskap/hushall/elavbrott/inget-vatten-i-kranen--sa-forbereder-du-dig/" },
  { name: "Energimyndigheten: Tips – så bor du kvar vid ett längre värmeavbrott", url: "https://www.energimyndigheten.se/energiberedskap/hushall/elavbrott/tips--sa-bor-du-kvar-vid-ett-langre-varmeavbrott/" },
  { name: "Energimyndigheten: Laga mat utan el eller gas – så gör du det säkert", url: "https://www.energimyndigheten.se/energiberedskap/hushall/elavbrott/laga-mat-utan-el--sa-gor-du-det-sakert/" },
  { name: "Energimyndigheten: Värme i villan vid längre elavbrott (broschyr, ET 2019:12)", url: "https://energimyndigheten.a-w2m.se/System/TemplateView.aspx?p=Arkitektkopia&id=16e894e9c3b94b7db363bf4d2105a049" },
  { name: "Livsmedelsverket: Elavbrott – så gör du med maten i kylskåpet", url: "https://www.livsmedelsverket.se/livsmedel-och-innehall/tillagning-forvaring-hallbarhet/elavbrott--sa-gor-du-med-maten-i-kylskapet/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
  { name: "Krisinformation.se: Trygghetspunkter", url: "https://www.krisinformation.se/din-beredskap/skydd-och-hjalp/trygghetspunkter/" },
  { name: "Energimarknadsinspektionen: Elavbrott", url: "https://ei.se/konsument/el/elavbrott" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Vid ett strömavbrott kontrollerar du först säkringarna och om grannarna också är utan el. Stäng sedan av
        spis och strykjärn, tappa upp dricksvatten och lyssna på Sveriges Radio P4.</strong> Blir avbrottet långt handlar
        resten om att spara värme, mat och batteri i rätt ordning. Tiderna nedan är vår indelning av myndigheternas råd.
        Är det kallt ute eller finns det små barn eller sjuka hemma kan du behöva gå fortare fram.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tid utan el</th>
              <th>Viktigast just då</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Första kvarten</td><td>Säkringar, grannar, spis och strykjärn, klockslag</td></tr>
            <tr><td>Första timmen</td><td>Dricksvatten, radio, spara mobilen</td></tr>
            <tr><td>1–4 timmar</td><td>Kyl och frys stängda, samla värmen i ett rum</td></tr>
            <tr><td>4–12 timmar</td><td>Bedöm maten i kylen, laga mat säkert, ordna för natten</td></tr>
            <tr><td>12–24 timmar</td><td>Innetemperatur, vattenrör, grannar</td></tr>
            <tr><td>Efter ett dygn</td><td>Stanna eller flytta, hjälp från kommunen</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Vad gör man först när strömmen går?</h2>
      <p>Ta reda på om felet finns hemma hos dig eller i elnätet:</p>
      <ol>
        <li><strong>Titta i elcentralen.</strong> Har en säkring eller jordfelsbrytare löst ut?</li>
        <li><strong>Titta ut.</strong> Är det mörkt hos grannarna och i gatubelysningen är avbrottet större.</li>
        <li><strong>Stäng av det som kan bli farligt</strong>, som spis och strykjärn. Strömmen kan komma tillbaka när som
          helst.</li>
        <li><strong>Skriv upp klockslaget.</strong> Du behöver det för att bedöma maten i kylen.</li>
        <li><strong>Kontakta elnätsföretaget</strong> för att få information eller anmäla felet.</li>
      </ol>
      <Callout title="Rör aldrig en nedfallen elledning" tone="brick">
        <p>
          Den kan fortfarande vara strömförande. Håll avstånd och kontakta elnätsföretaget eller ring 112, enligt
          Elsäkerhetsverket. Försök inte heller laga elfel själv.
        </p>
      </Callout>

      <h2>Första timmen: vatten och information</h2>
      <p>
        Tappa upp dricksvatten så snart du förstår att det inte är en säkring. Trycket i ledningarna kan sjunka på bara ett
        par timmar, enligt Energimyndigheten. Räkna med tre till fem liter per vuxen och dygn. Har du egen brunn med elektrisk
        pump kan vattnet ta slut direkt – läs om <Link href="/guider/egen-brunn-vid-stromavbrott">egen brunn vid
        strömavbrott</Link>.
      </p>
      <p>
        Sätt på en radio med batterier eller vev och ställ in <Link href="/fakta/p4-beredskapskanal">P4</Link>. Saknar du
        radio går bilradion bra, men kör aldrig motorn i ett garage. Spara mobilens batteri till det som är viktigt. Läs mer
        om <Link href="/guider/mobilen-i-kris">mobilen i kris</Link>.
      </p>
      <Products ids={["vevradio", "pannlampa", "vattendunk"]} />

      <h2>1–4 timmar: spara kylan och värmen</h2>
      <p>
        Håll kyl och frys stängda. Har du kylklampar eller frysta vattenflaskor i frysen kan du flytta dem till kylen vid ett
        och samma tillfälle. Låt sedan frysen vara: Energimyndighetens råd är att helst inte öppna den under de två första
        dygnen.
      </p>
      <p>
        Är det vinter väljer du ett rum att vara i medan bostaden fortfarande är varm. Stäng dörrarna, täta drag, lägg mattor på
        golvet och häng filtar för fönstren när det är mörkt. Se till att ni fortfarande kan ta er ut snabbt.
      </p>

      <h2>4–12 timmar: mat och första natten</h2>
      <p>
        Nu är det dags att bedöma maten i kylen. Enligt Livsmedelsverket kan du titta, lukta och eventuellt smaka på all mat
        där om avbrottet har varat högst 7 timmar och kylen höll 4 °C från början. Höll den 8 °C gäller högst 4 timmar. Vad som
        gäller därefter, och för frysen, står i guiden om <Link href="/guider/frysen-vid-stromavbrott">maten vid
        strömavbrott</Link>. Gravida, sköra äldre och personer med nedsatt immunförsvar behöver vara extra försiktiga.
      </p>
      <p>
        Laga helst mat utomhus. Grill får bara användas ute. Om du måste använda ett sprit- eller gasolkök inne: följ
        tillverkarens anvisningar, vädra ordentligt, ha uppsikt hela tiden och ställ det aldrig under köksfläkten. Fler råd finns
        i <Link href="/guider/laga-mat-utan-el">laga mat utan el</Link>.
      </p>
      <Callout title="Innan ni somnar" tone="brick">
        <p>
          Släck alla levande ljus och kaminer. Kontrollera att brandvarnaren fungerar. Kör aldrig ett
          elverk inomhus, i garaget eller nära fönster och ventiler. Avgaserna innehåller{" "}
          <Link href="/fakta/kolmonoxid">kolmonoxid</Link>, som varken syns eller luktar. Vid misstänkt förgiftning: ta er ut i
          friska luften och ring 112.
        </p>
      </Callout>

      <h2>12–24 timmar: håll koll på huset och grannarna</h2>
      <p>
        Följ temperaturen inne med en termometer som inte behöver el. Hur snabbt det går beror på huset och vädret, se{" "}
        <Link href="/guider/sa-lange-haller-huset-varmen">så länge håller huset värmen</Link>. Finns det risk för minusgrader
        där vattenrören går behöver du skydda dem från att <Link href="/guider/frusna-vattenror">frysa</Link>.
      </p>
      <p>
        Knacka på hos grannar som kan behöva hjälp. Fungerar inte vattnet går det inte heller att spola. En plastpåse i
        toalettstolen kan bli en <Link href="/guider/toalett-utan-vatten">tillfällig toalett</Link>.
      </p>
      <p>
        Efter minst 12 timmar i följd kan du ha rätt till{" "}
        <Link href="/guider/avbrottsersattning-vid-stromavbrott">avbrottsersättning</Link> från elnätsföretaget, enligt
        Energimarknadsinspektionen.
      </p>

      <h2>Efter ett dygn: stanna hemma eller flytta?</h2>
      <p>
        Stanna om ni har värme, vatten och mat och alla mår bra. Är det länge under 10 grader inne kan det bli ohållbart att bo
        kvar, enligt Energimyndigheten. Äldre och sjuka kan behöva flytta tidigare. Vänta inte om någon mår dåligt.
      </p>
      <p>
        Kommunen kan öppna <Link href="/fakta/trygghetspunkt">trygghetspunkter</Link> där du kan värma dig, ladda mobilen och få
        dricksvatten. Kommunen kan också dela ut vatten på bestämda platser. Lyssna på P4 för att få veta var. Är någon beroende av
        medicinsk utrustning som behöver el: kontakta vården tidigt, och ring 112 om det är akut. Går det inte att ringa 112 kan
        du få hjälp att larma på närmaste brandstation.
      </p>

      <h2>Vad gör man när strömmen kommer tillbaka?</h2>
      <ul>
        <li>Kontrollera att spis, strykjärn och annat som kan bli farligt är avstängt.</li>
        <li>Slå inte på all el och värme samtidigt. Elnätet kan överbelastas så att det blir avbrott igen.</li>
        <li>Gå igenom maten i kyl och frys. Fotografera det som har förstörts om du vill begära ersättning.</li>
      </ul>
      <p>
        Vill du vara bättre förberedd nästa gång? Börja med <Link href="/checklista">checklistan</Link> och guiden om{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vem ringer man vid strömavbrott?",
            a: "Ring ditt elnätsföretag, alltså företaget som äger ledningarna där du bor. Numret står på fakturan för elnätet. Ring 112 bara vid fara, till exempel om en elledning har fallit ner. För allmän information vid en större kris finns 113 13.",
          },
          {
            q: "Finns det vatten i kranen vid strömavbrott?",
            a: "Ofta en stund, men trycket kan sjunka på bara ett par timmar enligt Energimyndigheten. Tappa därför upp dricksvatten direkt. Med egen brunn och elektrisk pump kan vattnet försvinna genast.",
          },
          {
            q: "Hur länge kan ett strömavbrott vara?",
            a: "De flesta är över inom några minuter, enligt Elsäkerhetsverket, men de kan bli långvariga. Rådet från myndigheterna är att kunna klara sig själv i minst en vecka.",
          },
        ]}
      />
    </>
  );
}
