import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Översvämning", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/extremvader-och-naturolyckor/oversvamning/" },
  { name: "Myndigheten för civilt försvar: Förbered dig för skyfall och översvämning", url: "https://www.mcf.se/sv/rad-till-privatpersoner/extremvader-och-naturolyckor/oversvamning/" },
  { name: "Myndigheten för civilt försvar: Översvämning – information till fastighetsägare (faktablad)", url: "https://www.mcf.se/siteassets/dokument/amnesomraden/skydd-mot-olyckor-och-farliga-amnen/naturolyckor-och-klimat/oversvamning/faktablad-oversvamning.pdf" },
  { name: "SMHI: Varningar och meddelanden", url: "https://www.smhi.se/kunskapsbanken/meteorologi/varningar-och-meddelanden" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Det viktigaste för att skydda huset mot översvämning är att hålla stuprör, brunnar och diken rensade, se
        till att marken lutar från huset och kunna stänga golvbrunnen så att vatten inte trycks upp bakvägen.</strong>{" "}
        Som fastighetsägare ansvarar du själv för att skydda din egendom. Räddningstjänsten prioriterar sjukhus, annan
        samhällsviktig verksamhet och människor som inte kan ta sig i säkerhet själva.
      </p>

      <h2>Ta reda på risken där du bor</h2>
      <p>De vanligaste översvämningarna i Sverige uppstår på tre sätt:</p>
      <ul>
        <li><strong>Sjöar och vattendrag</strong> svämmar över efter långvarigt regn eller snösmältning.</li>
        <li><strong>Havet stiger</strong> vid kusten, ofta i samband med storm.</li>
        <li><strong>Skyfall</strong> – minst 50 millimeter regn på en timme, eller 1 millimeter på en minut – kan
          drabba vem som helst, även långt från vatten.</li>
      </ul>
      <p>
        Myndigheten för civilt försvar (MCF) har en översvämningsportal med kartor över vattendrag och kuster. Fråga
        också kommunen om ditt område har varit översvämmat tidigare. Grannar som har bott länge på gatan vet ofta var
        vattnet brukar samlas.
      </p>

      <h2>Före: så förebygger du översvämning</h2>
      <ul>
        <li>Rensa stuprör, brunnar, diken och dräneringsrör.</li>
        <li>Se till att marken lutar bort från huset.</li>
        <li>Kontrollera att tak, fönster och dörrar är täta.</li>
        <li>Kontrollera att rötter inte har växt in i vatten- och avloppsledningar.</li>
        <li>Skaffa en avstängningsbar golvbrunn och backventil på avloppet. Anlita en rörfirma.</li>
        <li>Ha en pump eller ett tillfälligt översvämningsskydd hemma om risken är stor.</li>
        <li>Fotografera rummen och läs villkoren i försäkringen.</li>
      </ul>
      <Products ids={["drankbar-pump"]} />

      <h2>Källaren: det som oftast drabbas</h2>
      <p>
        När avloppsnätet blir överfullt kan vatten tryckas upp genom golvbrunnar och toaletter i källaren. Därför hjälper
        det inte alltid att täta fönster och dörrar. Förvara värdefulla och känsliga saker någon annanstans, eller minst
        50 centimeter över golvet. Det gäller även krislådan – ställ inte hela matförrådet på källargolvet. Ett
        vattenlarm på golvet kan ge dig en tidig varning, om någon är hemma och hör det.
      </p>
      <Products ids={["vattenlarm"]} />

      <h2>Under: när vattnet är på väg</h2>
      <ol>
        <li>Följ SMHI:s varningar, kommunens information och Sveriges Radio P4.</li>
        <li>Flytta upp värdesaker och elektronik. Kör bilen till en hög plats.</li>
        <li>Täta källarfönster och ventilationsöppningar.</li>
        <li>Täpp igen golvbrunnar och toaletter med sandpåsar eller ett fyllt örngott.</li>
        <li>Bygg en barriär av plast och sandsäckar eller jord. Den kan stoppa en mindre översvämning.</li>
        <li>Stäng av huvudströmbrytaren om vatten tränger in i bostaden.</li>
        <li>Pumpa ut vatten med en länspump, med försiktighet.</li>
      </ol>

      <Callout title="Gå aldrig i vatten som kan vara strömförande" tone="brick">
        <p>
          Står vattnet redan i källaren där elcentralen sitter ska du inte gå ner. Undvik också att gå eller köra genom
          översvämmade vägar. Är någon i fara: ring 112. Kan du inte ta dig därifrån, stanna på en hög plats där du kan
          hämtas.
        </p>
      </Callout>

      <h3>Varför man inte ska tömma källaren för snabbt</h3>
      <p>
        Är marken utanför full av vatten trycker den på väggar och golv. Tömmer du källaren helt medan trycket utifrån är
        högt kan konstruktionen skadas. Är du osäker, fråga räddningstjänsten eller ditt försäkringsbolag först.
      </p>

      <h2>Efter: så gör du när vattnet har sjunkit undan</h2>
      <ul>
        <li>Kontakta försäkringsbolaget så snart du kan. Fotografera och filma alla skador.</li>
        <li>Låt en elektriker kontrollera elen innan du slår på strömmen.</li>
        <li>Vänta med att dricka kranvattnet tills kommunen säger att det är drickbart. Har du egen brunn: bedöm om den är
          påverkad och lämna ett vattenprov om du är osäker.</li>
        <li>Tvätta händerna noga efter kontakt med översvämningsvattnet.</li>
        <li>Vädra ut fukten eller använd en avfuktare.</li>
        <li>Var försiktig: marken och grunden kan ha skadats, och det finns risk för ras.</li>
      </ul>
      <p>
        Måste du rena vatten under tiden hittar du stegen i guiden{" "}
        <Link href="/guider/koka-vatten">koka vatten</Link>. Har du brunn, läs även{" "}
        <Link href="/guider/egen-brunn-vid-stromavbrott">egen brunn vid strömavbrott</Link>.
      </p>

      <h2>Om ni måste lämna huset</h2>
      <p>
        Vid ett dammbrott eller snabbt stigande vatten kan ni behöva ge er av direkt. Ett{" "}
        <Link href="/fakta/vma">VMA</Link> går då ut i radio, tv och mobil. Ta er till högre mark och följ
        anvisningarna. Ha en <Link href="/guider/krisvaska-packlista">krisväska</Link> färdig och en{" "}
        <Link href="/guider/krisplan-for-familjen">krisplan</Link> för vart ni ska ta vägen.
      </p>

      <Faq
        items={[
          {
            q: "Vad ska man göra först om det blir översvämning i källaren?",
            a: "Tänk på elen. Gå aldrig i vatten som kan vara strömförande, och stäng av huvudströmbrytaren om du kan nå den säkert. Täpp sedan igen golvbrunnar, flytta upp värdesaker och kontakta försäkringsbolaget. Ring 112 om läget blir för besvärligt eller någon är i fara.",
          },
          {
            q: "Hjälper räddningstjänsten till att pumpa ur källaren?",
            a: "Räkna inte med det. Vid översvämning prioriterar räddningstjänsten samhällsviktiga funktioner och människor som inte kan sätta sig i säkerhet. Du ansvarar själv för din egendom.",
          },
          {
            q: "Hur hindrar man att vatten kommer upp genom golvbrunnen?",
            a: "Med en avstängningsbar golvbrunn eller en backventil på avloppet. I ett akut läge kan du täppa igen brunnen med sandpåsar eller ett fyllt örngott.",
          },
          {
            q: "Vad räknas som skyfall?",
            a: "Minst 50 millimeter regn på en timme, eller minst 1 millimeter på en minut.",
          },
        ]}
      />
    </>
  );
}
