import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Myndigheten för civilt försvar: Om du behöver utrymma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/om-du-behover-utrymma-eller-evakuera/" },
  { name: "Myndigheten för civilt försvar: Lär känna dina grannar och öka din beredskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/engagera-dig/grannsamarbete-i-kris/" },
  { name: "Krisinformation.se: Strömavbrott", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/stromavbrott/" },
  { name: "Krisinformation.se: Prata med barn om svåra saker", url: "https://www.krisinformation.se/din-beredskap/stod-vid-oro-och-kris/prata-med-barn-om-svara-saker/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En krisplan är en kort överenskommelse om var familjen ses, hur ni får tag i varandra och vem som gör
        vad om något händer.</strong> Den kostar ingenting, ryms på ett papper och tar ungefär en kväll att göra. Planen
        behövs mest när mobilnätet inte fungerar – just då kan ni inte ringa och fråga.
      </p>

      <h2>Vad ska en krisplan innehålla?</h2>
      <p>Svara på de här sju frågorna tillsammans, så har ni en plan:</p>
      <ol>
        <li>Var ses vi om vi inte får tag i varandra?</li>
        <li>Vem hämtar barnen, och vem är reserv?</li>
        <li>Vilka nummer behöver vi på papper?</li>
        <li>Var får vi information om mobilen inte fungerar?</li>
        <li>Vart åker vi om vi måste lämna hemmet?</li>
        <li>Vem ansvarar för vad hemma – vatten, värme, djur, mediciner?</li>
        <li>Vem i vår närhet behöver hjälp, och vem kan hjälpa oss?</li>
      </ol>

      <h2>Bestäm en mötesplats</h2>
      <p>
        Myndigheten för civilt försvar (MCF) tipsar om att bestämma en mötesplats med familj eller vänner, där ni kan
        ses om ni inte får tag i varandra. Hemmet är det självklara förstahandsvalet. Bestäm också en plats utanför
        hemmet, om ni inte kan komma dit – till exempel hos en släkting eller en vän i en annan del av orten. Välj
        platser som alla hittar till utan karta i mobilen, och som barnen känner igen.
      </p>

      <h2>Kontaktlista på papper</h2>
      <p>
        Skriv ner telefonnumren, för få kan dem utantill. Ta med familj, grannar, skola och förskola, arbetsplatser,
        vårdcentral, kommunen och elnätsföretaget. Lägg ett exemplar i krislådan och ett i varje väska. Fler papper som
        är bra att ha samlade finns i guiden om <Link href="/guider/viktiga-papper-i-kris">viktiga papper i kris</Link>.
      </p>
      <p>
        Även om er mobiloperatör har problem kan andra operatörers nät fungera. Fråga därför om du kan låna någon annans
        telefon. Går det inte att ringa 112 kan du ta dig till närmaste brandstation och få hjälp att larma – skriv ner
        adressen i planen.
      </p>

      <h2>Barnen: vem hämtar och vad vet de?</h2>
      <p>
        Bestäm vem som hämtar på förskola och skola, och vem som är reserv om den personen inte kommer fram. Fråga
        också skolan hur de gör om telefonerna inte fungerar.
      </p>
      <p>
        Prata om planen i lugn och ro. Krisinformation.se råder vuxna att ta reda på vad barnet redan vet, ge
        grundläggande information utan skrämmande detaljer och undvika att föra över sin egen oro. Låt gärna barnen vara
        med och packa en egen väska. Fler tips finns i{" "}
        <Link href="/guider/hemberedskap-for-barnfamiljer">hemberedskap för barnfamiljer</Link>.
      </p>

      <h2>Om ni måste lämna hemmet</h2>
      <p>
        Vid en brand, en översvämning eller ett utsläpp kan räddningstjänsten besluta om utrymning. Tänk igenom i förväg
        vad ni tar med, vem som packar för den som inte kan själv, och vart ni kan åka. Ha en{" "}
        <Link href="/guider/krisvaska-packlista">krisväska</Link> förberedd. Stäng av gas, vatten och el, stäng fönstren
        och lås när ni går. Följ alltid myndigheternas anvisningar om vägar och platser.
      </p>

      <h2>Räkna in grannarna</h2>
      <p>
        Grannar är ofta de som är närmast när något händer. Ta reda på vem som har kamin, brunn eller elverk, vem som kan
        första hjälpen och vem som kan behöva stöd. Äldre släktingar och grannar som bor ensamma är bra att ha med i
        planen: vem tittar till dem om telefonen är tyst?
      </p>

      <Callout title="Mall: krisplan på en sida" tone="straw">
        <ul>
          <li>Mötesplats 1 (hemma): __________</li>
          <li>Mötesplats 2 (om vi inte kan ta oss hem): __________</li>
          <li>Hämtar barnen: __________ Reserv: __________</li>
          <li>Kontaktperson på annan ort: __________</li>
          <li>Närmaste brandstation: __________</li>
          <li>Närmaste skyddsrum: __________</li>
          <li>Kommunens trygghetspunkt, om den är känd: __________</li>
          <li>Här finns radion, ficklamporna och krislådan: __________</li>
          <li>Vi tittar till: __________</li>
        </ul>
      </Callout>

      <h2>Öva och uppdatera planen</h2>
      <p>
        En plan som ingen minns hjälper inte. Sätt upp den på insidan av ett skåp och gå igenom den en gång om året, till
        exempel under <Link href="/fakta/beredskapsveckan">Beredskapsveckan</Link>. Pröva gärna en kväll utan el och
        mobil: då märker ni snabbt vad som saknas. Uppdatera planen när någon byter skola, jobb eller telefonnummer, och
        bocka av resten på <Link href="/checklista">checklistan</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur gör man en krisplan för familjen?",
            a: "Bestäm en mötesplats hemma och en utanför hemmet, vem som hämtar barnen, vilka telefonnummer som ska finnas på papper, var ni får information och vart ni åker om ni måste lämna hemmet. Skriv ner det på en sida och gå igenom det varje år.",
          },
          {
            q: "Vad gör vi om mobilnätet inte fungerar?",
            a: "Gå till den mötesplats ni har bestämt. Prova att låna en telefon med en annan operatör. Om du inte når 112 kan du få hjälp att larma på närmaste brandstation.",
          },
          {
            q: "Hur pratar man med barn om kris utan att skrämma dem?",
            a: "Ta reda på vad barnet redan vet, svara enkelt på frågor och undvik skrämmande detaljer. Berätta att det finns människor som arbetar för att hjälpa till, och låt barnet vara med i något konkret som att packa en väska.",
          },
        ]}
      />
    </>
  );
}
