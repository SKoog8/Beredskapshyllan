import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Fastighetsägares ansvar för skyddsrum", url: "https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/befolkningsskydd/skyddsrum-och-andra-skyddade-platser/fastighetsagare/fastighetsagares-ansvar-for-skyddsrum/" },
  { name: "Myndigheten för civilt försvar: Frågor och svar om skyddsrum för fastighetsägare", url: "https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/befolkningsskydd/skyddsrum-och-andra-skyddade-platser/fastighetsagare/fragor-och-svar-om-skyddsrum-for-fastighetsagare/" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Brandsäkerhet i trapphus", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandsakerhet-i-trapphus/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
  { name: "Brandskyddsföreningen: Flerbostadshus", url: "https://www.brandskyddsforeningen.se/brandsakerhet-i-hemmet/flerbostadshus/" },
  { name: "Sveriges riksdag: Bostadsrättslag (1991:614)", url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bostadsrattslag-1991614_sfs-1991-614/" },
  { name: "Integritetsskyddsmyndigheten: Känsliga personuppgifter", url: "https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/personuppgifter/kansliga-personuppgifter/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Beredskap i en bostadsrättsförening är att föreningen har en plan för huset – skyddsrum, brandskydd,
        teknik och information – medan varje hushåll sköter sin egen hemberedskap.</strong> Föreningen ersätter alltså
        inte ditt eget förråd av vatten och mat. Men mycket i ett flerbostadshus är gemensamt, och det går lättare att
        lösa om ni har pratat om det i förväg.
      </p>

      <h2>Vad ansvarar föreningen för?</h2>
      <p>
        Enligt bostadsrättslagen ska föreningen hålla huset och marken i gott skick, i den mån ansvaret inte ligger på
        dig som bostadsrättshavare. Var gränsen går i just ert hus ser du i stadgarna. Så här kan ansvaret delas upp:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Område</th>
              <th>Föreningen</th>
              <th>Du som bor i huset</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Skyddsrum, om det finns</td><td>Skyltar, underhåll och att det kan ställas i ordning</td><td>Hjälper till att tömma och ställa i ordning</td></tr>
            <tr><td>Brandskydd</td><td>Regler för huset och kontroll av gemensamma installationer</td><td>Följer reglerna och har brandvarnare hemma</td></tr>
            <tr><td>Vatten, mat och värme</td><td>Inget krav på gemensamt förråd som vi har hittat</td><td>Egen hemberedskap för minst en vecka</td></tr>
            <tr><td>Information</td><td>Kontaktlista, anslag och rutiner</td><td>Läser anslagen och berättar om du kan hjälpa till</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Skyddsrum i huset: det här måste föreningen göra</h2>
      <p>
        Äger föreningen en byggnad med <Link href="/fakta/skyddsrum">skyddsrum</Link> har den ett tydligt ansvar. Sedan
        den 1 juni 2026 gäller en ny lag om skyddsrum och skyddade utrymmen. Enligt Myndigheten för civilt försvar ska
        ägaren bland annat:
      </p>
      <ul>
        <li>ha skyltar både vid byggnadens entré och vid ingången till skyddsrummet</li>
        <li>underhålla skyddsrummet och dess utrustning, och ersätta sådant som försvinner eller går sönder</li>
        <li>inte göra ändringar som kan försämra skyddsrummets funktion</li>
        <li>
          kunna ställa i ordning skyddsrummet inom 48 timmar vid{" "}
          <Link href="/fakta/hojd-beredskap">höjd beredskap</Link>
        </li>
        <li>släppa in allmänheten vid höjd beredskap, inte bara de egna medlemmarna</li>
      </ul>
      <p>
        I vardagen får skyddsrummet användas som till exempel cykelrum eller förråd, så länge det går att tömma i tid.
        Enligt myndigheten är det inte aktuellt att tömma skyddsrum nu (december 2026). Bestäm däremot vem som låser upp, och vem som gör det om den
        personen är bortrest. Myndigheten skriver att det är rimligt att de boende i ett flerbostadshus hjälper till.
      </p>
      <Callout title="Lägg inte krisförrådet i skyddsrumsförrådet" tone="brick">
        <p>
          Förrådet för skyddsrummets utrustning får bara användas till just den utrustningen. Vill ni ha gemensamma
          vattendunkar eller lampor behöver de stå någon annanstans.
        </p>
      </Callout>
      <p>
        Mer om hur skyddsrum används och vad du tar med dig finns i guiden om{" "}
        <Link href="/guider/skyddsrum">skyddsrum</Link>.
      </p>

      <h2>Gemensamt förråd: vad är värt att dela på?</h2>
      <p>
        Myndigheten för civilt försvar tipsar om att lära känna grannarna och gå ihop om saker som är lite dyrare och
        som går att dela på. För en förening kan det till exempel vara:
      </p>
      <ul>
        <li>en radio som går på batteri eller vev</li>
        <li>pannlampor eller lyktor med extra batterier till trapphus och källare</li>
        <li>första hjälpen-kit</li>
        <li>vattendunkar och en kärra att dra dem på</li>
        <li>papper, pennor och tejp till anslag</li>
      </ul>
      <p>
        Skriv en lista över vad som finns, var det står och vem som har nyckel. Utse också någon som kollar batterier
        och datum en gång om året.
      </p>
      <Products ids={["vevradio", "pannlampa"]} />

      <h3>Det här ska inte stå i källaren eller trapphuset</h3>
      <p>
        I flerbostadshus med mer än ett plan får ingen gasolflaska förvaras på vinden, i källaren, i garaget eller i
        liknande förråd. Där får inte heller finnas brandfarlig vätska med flampunkt under 30 °C, till exempel bensin.
        Undantaget är bränsle i ett fordons tank och en reservdunk i garaget. Läs mer om att{" "}
        <Link href="/guider/forvara-bensin-hemma">förvara bränsle hemma</Link>.
      </p>
      <p>
        Trapphuset är både er väg ut och räddningstjänstens väg in. Brännbart material får inte förvaras där, så ställ
        inte krislådor eller kartonger i trapphuset ens tillfälligt.
      </p>

      <h2>Gör en plan för huset</h2>
      <p>
        Planen behöver inte vara lång. En eller två sidor på papper räcker långt, eftersom den ska gå att läsa när
        mobilen och internet inte fungerar. Börja med de här frågorna:
      </p>
      <ol>
        <li><strong>Strömmen:</strong> Vad slutar fungera i ert hus? Fråga förvaltaren om hiss, portlås, belysning, värme och pumpar.</li>
        <li><strong>Vattnet:</strong> Var sitter huvudkranen, och vem får stänga den vid en läcka?</li>
        <li><strong>Nycklar:</strong> Vem kommer in i teknikrum, källare och skyddsrum?</li>
        <li><strong>Kontakter:</strong> Telefonnummer på papper till styrelse, förvaltare, elnätsföretag och kommun.</li>
        <li><strong>Information:</strong> Var sätter ni upp anslag, och var träffas ni om telefonerna inte fungerar?</li>
        <li><strong>Hjälp:</strong> Vem kan knacka dörr, bära vatten eller ge första hjälpen?</li>
      </ol>
      <p>
        Funderar föreningen på reservkraft, till exempel ett elverk? Ta hjälp av ett registrerat elinstallationsföretag
        från början. Kör aldrig ett elverk inomhus, i ett garage eller i en källare – avgaserna innehåller{" "}
        <Link href="/fakta/kolmonoxid">kolmonoxid</Link>, som är livsfarlig. Läs mer i guiden om <Link href="/guider/elverk-for-villan">elverk</Link>.
      </p>

      <h2>Grannar som kan behöva hjälp</h2>
      <p>
        En stillastående hiss kan göra det svårt för en granne att ta sig ut eller hämta vatten. Fråga vilka som vill att
        någon hör av sig vid ett längre avbrott, och låt det vara frivilligt.
      </p>
      <p>
        Var försiktig med listor. Uppgifter om hälsa och funktionsnedsättning är känsliga personuppgifter, och enligt
        Integritetsskyddsmyndigheten är det som huvudregel förbjudet att behandla dem. Det finns undantag, men då måste
        föreningen veta vilket stöd den har. Ofta räcker det att grannar själva kommer överens om att titta till varandra.
      </p>

      <h2>Så kommer ni i gång</h2>
      <ol>
        <li>Be styrelsen ta upp beredskap på ett möte, eller skicka in en motion till stämman.</li>
        <li>Ta reda på om huset har skyddsrum och i vilket skick det är.</li>
        <li>Gå en runda i trapphus, källare och på vinden och rensa det som inte får stå där.</li>
        <li>Skriv planen och sätt upp en kort version på anslagstavlan.</li>
        <li>
          Påminn alla om den egna beredskapen. Tipsa om <Link href="/checklista">checklistan</Link> och guiden om{" "}
          <Link href="/guider/hemberedskap-i-lagenhet">hemberedskap i lägenhet</Link>.
        </li>
        <li>Gå igenom planen varje år, och när styrelsen byts ut.</li>
      </ol>

      <Faq
        items={[
          {
            q: "Måste en bostadsrättsförening ha ett krisförråd?",
            a: "Vi har inte hittat något krav på gemensamt förråd med mat och vatten. Rådet från myndigheterna är att varje hushåll som kan har en egen hemberedskap för minst en vecka. Finns det skyddsrum i huset måste föreningen däremot sköta det och dess utrustning.",
          },
          {
            q: "Vem ansvarar för skyddsrummet i en bostadsrättsförening?",
            a: "Den som äger byggnaden, alltså föreningen om den äger huset. Vid höjd beredskap ska skyddsrummet kunna ställas i ordning inom 48 timmar, och de boende kan hjälpa till.",
          },
          {
            q: "Får föreningen förvara gasol i källaren?",
            a: "Nej, inte i ett flerbostadshus med mer än ett plan. Där får ingen behållare med brandfarlig gas finnas på vinden, i källaren, i garaget eller i liknande förråd, förutom någon enstaka sprayburk.",
          },
        ]}
      />
    </>
  );
}
