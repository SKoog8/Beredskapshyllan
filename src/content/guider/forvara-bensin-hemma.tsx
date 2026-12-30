import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Mängd brandfarlig vätska och gas du får förvara hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/mangd-brandfarlig-vatska-och-gas-du-far-forvara-hemma/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
  { name: "Myndigheten för civilt försvar: Brandfarliga vätskor i hem- och fritidsmiljö", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/brandfarliga-vatskor-i-hem--och-fritidsmiljo/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Som privatperson får du ha högst 100 liter bensin, T-röd och andra vätskor med flampunkt upp till 60 °C
        hemma utan tillstånd</strong> – men hur stora kärl du får ha, och var, beror på om du bor i villa eller lägenhet.
        Här är reglerna från Myndigheten för civilt försvar (MCF) och hur du förvarar bränslet säkert.
      </p>

      <h2>Så mycket får du ha hemma utan tillstånd</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Bränsle</th>
              <th>Högsta mängd totalt</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Vätska med flampunkt upp till 60 °C, till exempel bensin, etanol och lösningsmedel</td><td>100 liter</td></tr>
            <tr><td>Vätska med flampunkt över 60 °C, till exempel diesel och eldningsolja</td><td>10 000 liter</td></tr>
            <tr><td>Gasol (flaskans volym räknas)</td><td>60 liter</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Bränslet i bilens tank och i en reservdunk räknas inte in. Vill du ha mer behöver du tillstånd från kommunen. Det
        här är gränser, inte mål: MCF rekommenderar att du bara har det du behöver, normalt en behållare som används och
        en i reserv.
      </p>

      <h2>Villa, radhus och fritidshus</h2>
      <p>I ett småhus gäller utöver totalmängden:</p>
      <ul>
        <li>Inne i bostaden får du ha behållare som rymmer högst 25 liter brandfarlig vätska.</li>
        <li>Ingen förvaring bör ske på vinden.</li>
        <li>I källare och garage under marknivå krävs tillräcklig ventilation.</li>
        <li>Förvara inte bränslet tillsammans med större mängder papper, tyg eller kartong.</li>
      </ul>
      <p>
        Ett fristående, ventilerat förråd är ofta den bästa platsen. Då finns bränslet inte i bostaden om något går fel.
      </p>

      <h2>Lägenhet i flerbostadshus</h2>
      <p>Bor du i ett hus med flera våningar är reglerna strängare:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Plats</th>
              <th>Brandfarlig vätska</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Inne i lägenheten och på inglasad balkong</td><td>Behållare på högst 5 liter</td></tr>
            <tr><td>Öppen balkong</td><td>Behållare på högst 25 liter</td></tr>
            <tr><td>Vind, källare och förråd</td><td>Ingen vätska med flampunkt under 30 °C, alltså inte bensin</td></tr>
            <tr><td>Garage</td><td>Det som ryms i fordonets tank och en reservdunk</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Bensin i källarförrådet är alltså inte tillåtet. Kolla också vad hyresvärden eller föreningen säger – de kan ha
        egna regler. Mer om vad som fungerar på liten yta finns i guiden om{" "}
        <Link href="/guider/hemberedskap-i-lagenhet">hemberedskap i lägenhet</Link>.
      </p>

      <h2>Så förvarar du bensin och T-röd säkert</h2>
      <ul>
        <li>Använd dunkar och flaskor som är gjorda för bränslet, och skruva åt korken ordentligt.</li>
        <li>Ställ dem samlat, utom räckhåll för barn och obehöriga.</li>
        <li>Välj ett ventilerat skåp eller utrymme, gärna med ett tätt tråg under som samlar upp spill.</li>
        <li>Håll borta allt som kan ge gnistor eller värme.</li>
        <li>Förvara aldrig brandfarliga vätskor i kyl eller frys – elektroniken kan tända ångorna.</li>
      </ul>
      <p>
        Bensin avger ångor som lätt antänds vid vanliga temperaturer, både inne och ute. Ångorna är tyngre än luft och samlas i gropar och
        lågpunkter. Häll därför om utomhus, med motorn avstängd och utan öppen eld i närheten.
      </p>

      <Callout title="T-röd och sprit: lågan syns knappt" tone="brick">
        <p>
          Sprit brinner med en nästan osynlig låga. Fyll aldrig på en brännare som kan vara tänd eller varm. Låt den
          svalna helt, fyll på, stäng flaskan och ställ undan den innan du tänder.
        </p>
      </Callout>
      <Products ids={["bensindunk"]} />

      <h2>Hur mycket bränsle behövs för en vecka?</h2>
      <p>
        Räkna på det du faktiskt ska driva. För ett spritkök: mät hur mycket som går åt till en liter kokande vatten och
        multiplicera med antalet liter per dag. För ett elverk står förbrukningen per timme i manualen. Drar det till
        exempel en liter i timmen och du kör det fyra timmar om dagen, blir det 28 liter på en vecka. Mer om storlek och
        drift finns i guiden om <Link href="/guider/elverk-for-villan">elverk för villan</Link>.
      </p>
      <p>
        Bensin är en färskvara. Märk dunken med datum, använd bränslet i gräsklippare eller bil och fyll på nytt. Följ
        elverkstillverkarens råd om vilken bensin som passar och hur länge den kan stå.
      </p>

      <h2>Glöm inte bilen</h2>
      <p>
        Det enklaste förrådet är en bil som aldrig är nära tom. Vid ett strömavbrott kan det bli svårt att tanka, så ta
        för vana att fylla på när halva tanken är kvar – eller att hålla elbilen laddad. Fler tips finns i{" "}
        <Link href="/guider/beredskap-i-bilen-pa-vintern">beredskap i bilen på vintern</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket bensin får man förvara hemma?",
            a: "Högst 100 liter brandfarlig vätska med flampunkt upp till 60 °C totalt utan tillstånd, där bensin ingår. Bränsle i bilens tank och i en reservdunk räknas inte in. I småhus får varje behållare inne i bostaden rymma högst 25 liter, i lägenhet i flerbostadshus högst 5 liter.",
          },
          {
            q: "Får man ha bensin i källarförrådet?",
            a: "Inte i ett flerbostadshus med flera våningar. Där får vätskor med flampunkt under 30 °C, som bensin, inte förvaras på vind, i källare eller i förråd. I småhus är det tillåtet om utrymmet är tillräckligt ventilerat.",
          },
          {
            q: "Hur mycket diesel får man ha hemma?",
            a: "För vätskor med flampunkt över 60 °C, som diesel och eldningsolja, är gränsen 10 000 liter utan tillstånd. Kraven på försiktig förvaring gäller ändå.",
          },
          {
            q: "Får man förvara T-röd i lägenhet?",
            a: "Ja, i behållare som rymmer högst 5 liter. Förvara flaskan väl stängd, utom räckhåll för barn och långt från värme och öppen eld.",
          },
        ]}
      />
    </>
  );
}
