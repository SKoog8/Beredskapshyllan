import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "PTS: Radiotillstånd", url: "https://pts.se/radio/radiotillstand/" },
  { name: "PTSFS 2025:1 – Post- och telestyrelsens föreskrifter om undantag från tillståndsplikt för användning av vissa radiosändare", url: "https://pts.se/contentassets/b05c8a7d01a64783aafc6a19e1b78590/ptsfs-2025-1-foreskrifter-om-undantag-fran-tillstandsplikt-for-anvandning-av-vissa-radiosandare.pdf" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>PMR446 är walkie-talkies som får användas utan tillstånd på frekvenserna 446,0–446,2 MHz, och som
        låter dig prata med familj och grannar utan mobilnät.</strong> Jaktradio och 27 MHz-radio fungerar på samma sätt
        men har längre räckvidd. När mobilmasterna slutar fungera kan en enkel walkie-talkie göra stor skillnad för att
        hålla kontakt inom kvarteret eller byn. Här är skillnaderna och reglerna.
      </p>

      <h2>Vad är PMR446?</h2>
      <p>
        PMR står för Private Mobile Radio, och 446 för frekvensen i megahertz. Enligt Post- och telestyrelsens (PTS)
        föreskrifter gäller detta för att använda PMR446 utan tillstånd:
      </p>
      <ul>
        <li>Frekvens 446,0–446,2 MHz.</li>
        <li>Högsta effekt 500 mW e.r.p.</li>
        <li>Radion ska vara handhållen och ha inbyggd antenn.</li>
        <li>Radiorna pratar direkt med varandra. Basstationer och repeatrar är inte tillåtna.</li>
      </ul>
      <p>
        Det gör PMR-radio billig och enkel, men räckvidden blir kort. Köp radio som är gjord för PMR446 och såld för den
        europeiska marknaden. Radio som är byggd för andra länders regler kan sända på frekvenser som inte är tillåtna i
        Sverige.
      </p>
      <Products ids={["pmr-radio"]} />

      <h2>Tre typer som inte kräver tillstånd</h2>
      <p>
        Enligt Post- och telestyrelsen (PTS) är vissa frekvensband undantagna från tillståndsplikt. Utrustningen måste
        vara godkänd för användning i Sverige och följa de regler som gäller för bandet.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Frekvens</th>
              <th>Passar för</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PMR446</td>
              <td>446,0–446,2 MHz</td>
              <td>Billiga walkie-talkies. Kort räckvidd, främst i tätort och inom kvarteret.</td>
            </tr>
            <tr>
              <td>Jaktradio</td>
              <td>155,400–155,525 MHz</td>
              <td>Upp till 5 W. Undantaget gäller radio för jord- och skogsbruk samt jakt.</td>
            </tr>
            <tr>
              <td>Privatradio (27 MHz)</td>
              <td>26,965–27,405 MHz</td>
              <td>Klassisk "komradio" med lång räckvidd, men större antenner.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Jaktradio får alltså inte användas till vad som helst utan tillstånd. Fyra av jaktradiofrekvenserna får inte
        heller användas till sjöss inom svenskt vatten. För vanlig kommunikation mellan grannar är PMR446 eller 27 MHz
        rätt val.
      </p>

      <h2>Räckvidd i verkligheten</h2>
      <p>
        Tillverkarnas uppgifter om räckvidd gäller ofta fri sikt, till exempel mellan två berg. Mellan hus, träd och
        betong blir räckvidden mycket kortare – från några hundra meter till ett par kilometer är realistiskt för PMR446.
        Pröva era radioapparater hemma innan ni behöver dem.
      </p>

      <h2>Så används radion i en kris</h2>
      <ul>
        <li>Bestäm en kanal och en tid på dygnet då familjen eller grannarna lyssnar, till exempel varje hel timme.</li>
        <li>Håll samtalen korta så att batterierna räcker.</li>
        <li>Kom ihåg att alla på samma kanal kan höra er. Säg inget du inte vill att andra hör.</li>
        <li>Ha extra batterier eller en <Link href="/fakta/powerbank">powerbank</Link> om radion laddas via USB.</li>
      </ul>
      <Callout title="Radion ersätter inte P4" tone="straw">
        <p>
          Kommunikationsradio är till för att prata med varandra. Information från myndigheterna får du via{" "}
          <Link href="/guider/valj-vevradio">en vanlig radio</Link> och Sveriges Radio P4.
        </p>
      </Callout>
      <h2>Vill du lära dig mer?</h2>
      <p>
        Sändaramatörer har tillstånd att använda betydligt fler frekvenser och har ofta en viktig roll i samhällets
        beredskap. Det kräver ett certifikat. Frivilliga organisationer erbjuder kurser i radiokommunikation. Fler sätt att hålla kontakten finns i guiden
        om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad är PMR446?",
            a: "PMR446 är walkie-talkies som får användas utan tillstånd på 446,0–446,2 MHz. De ska vara handhållna med inbyggd antenn, sända med högst 500 mW e.r.p. och prata direkt med varandra utan repeater.",
          },
          {
            q: "Behöver man tillstånd för walkie-talkie?",
            a: "Inte för PMR446 eller privatradio på 27 MHz. Jaktradio på 155,400–155,525 MHz är undantagen från tillstånd när den används för jord- och skogsbruk eller jakt. Radion ska vara godkänd för användning i Sverige.",
          },
          {
            q: "Hur långt når en PMR-radio?",
            a: "Det beror på terrängen. Mellan hus och träd är några hundra meter till ett par kilometer realistiskt, även om tillverkaren anger längre räckvidd vid fri sikt.",
          },
        ]}
      />
    </>
  );
}
