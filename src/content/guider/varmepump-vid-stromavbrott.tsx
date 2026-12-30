import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Energimyndigheten: Värme i villan vid el- och värmeavbrott (broschyr, kopia hos Storumans kommun)", url: "https://www.storuman.se/contentassets/978dc7d8203e479687a8f2a0e128e6f0/varme_i_villan.pdf" },
  { name: "Kraftringen: Elavbrott – även när elen inte räcker (broschyr, 2012)", url: "https://kraftringen.se/globalassets/kraftringen/media/dokument-gammalt/ovrigt/elnat/effektbrist_vad-hande-och-vad-hander-nu_2012.pdf" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En värmepump stannar helt vid strömavbrott, och då börjar huset kylas ut.</strong> Det gäller även om
        värmen går ut i vattenburna element, eftersom både värmepumpen och cirkulationen behöver el. Här går vi igenom
        vad du kan göra under avbrottet, när strömmen kommer tillbaka och före nästa gång.
      </p>

      <h2>Fungerar värmepumpen utan ström?</h2>
      <p>
        Nej. Enligt Energimyndighetens broschyr om värme i villan blir värmesystemet helt utslaget vid elavbrott när
        huset värms med el eller värmepump. Hur snabbt det blir kallt beror på huset och vädret. Se tabellen i guiden{" "}
        <Link href="/guider/sa-lange-haller-huset-varmen">så länge håller huset värmen</Link>.
      </p>

      <h2>Kan du driva värmepumpen med elverk eller batteri?</h2>
      <p>
        Räkna inte med det. En värmepump drar så mycket att det krävs ett stort reservaggregat. En liten portabel
        kraftstation är till för ljus och laddning, inte för värme. Vill du ha reservkraft till huset ska ett
        registrerat elinstallationsföretag installera anslutningen. Läs mer i guiden om{" "}
        <Link href="/guider/elverk-for-villan">elverk för villan</Link>.
      </p>

      <h2>Vad gör du medan värmepumpen står stilla?</h2>
      <ul>
        <li>Samla alla i ett rum och stäng dörrarna till resten av huset.</li>
        <li>Häng filtar för fönstren på natten och klä er i lager.</li>
        <li>Elda i kamin eller öppen spis om den är godkänd och sotad. Överelda inte.</li>
        <li>Följ temperaturen där vattenrören är mest utsatta.</li>
      </ul>
      <p>
        Fler råd finns i guiden <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>.
        Finns det risk för minusgrader inne, läs om{" "}
        <Link href="/guider/frusna-vattenror">frusna vattenrör</Link> och kontakta ditt försäkringsbolag.
      </p>
      <Callout title="Elda och vädra säkert" tone="brick">
        <p>
          Använd aldrig grill eller elverk inomhus, eftersom det finns risk för{" "}
          <Link href="/fakta/kolmonoxid">kolmonoxidförgiftning</Link>. Vädra kort och regelbundet när du eldar.
        </p>
      </Callout>

      <h2>Vad gör du när strömmen kommer tillbaka?</h2>
      <p>
        Starta försiktigt. Kraftringen råder hushåll att vänta med att slå på värmepump och elpanna efter ett längre
        avbrott, eftersom många som startar samtidigt belastar elnätet hårt.
      </p>
      <ol>
        <li>Sänk termostaterna till omkring 16 grader och värm ett rum i taget.</li>
        <li>Kontrollera att vattensystemet är fyllt, särskilt om du har tömt det.</li>
        <li>Starta värmepumpen enligt tillverkarens manual när övriga huset har kommit igång.</li>
        <li>Titta efter larm i displayen de närmaste timmarna.</li>
      </ol>

      <h2>Vad gör du om värmepumpen inte startar?</h2>
      <p>
        Läs av eventuell felkod och kontrollera säkringarna. Följ manualen för återställning. Startar den ändå inte,
        eller löser säkringen igen, kontaktar du installatören eller en servicefirma. Öppna inte värmepumpen själv och
        starta inte om den gång på gång. Luktar det bränt ska du bryta strömmen till den och ta hjälp.
      </p>

      <h2>Hur förbereder du dig?</h2>
      <ul>
        <li>Spara manualen på papper och skriv upp numret till servicefirman.</li>
        <li>Fråga en elinstallatör om överspänningsskydd passar din anläggning.</li>
        <li>Ordna en värmekälla som fungerar utan el, om huset tillåter det.</li>
        <li>Fråga försäkringsbolaget vad som krävs av dig för att undvika frysskador.</li>
      </ul>
      <Products ids={["inomhustermometer", "sovsack"]} />

      <Faq
        items={[
          {
            q: "Fungerar en bergvärmepump vid strömavbrott?",
            a: "Nej, den behöver el för både kompressorn och cirkulationen. Utan ström får huset ingen värme från den.",
          },
          {
            q: "Ska jag stänga av värmepumpen under avbrottet?",
            a: "Följ tillverkarens manual. Efter ett längre avbrott råder Kraftringen att man väntar med att slå på värmepumpen.",
          },
          {
            q: "Klarar en portabel kraftstation en värmepump?",
            a: "Räkna inte med det. Värmepumpen drar så mycket att det i regel krävs ett stort, fast installerat reservaggregat.",
          },
        ]}
      />
    </>
  );
}
