import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: SE-Alert – viktigt meddelande direkt i mobilen", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/viktigt-meddelande-till-allmanheten-vma-och-andra-varningar/se-alert/" },
  { name: "Myndigheten för civilt försvar: Viktigt meddelande till allmänheten (VMA) och andra varningar", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/viktigt-meddelande-till-allmanheten-vma-och-andra-varningar/" },
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Krisinformation.se: 2G- och 3G-näten stängs ned", url: "https://www.krisinformation.se/aktuellt/aktuella-amnen/2g--och-3g-naten-stangs-ned/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>SE-Alert är ett varningslarm som skickar Viktigt meddelande till allmänheten (VMA) direkt till mobiler i
        det drabbade området, utan app eller registrering.</strong> Systemet togs i drift den 1 juli 2026. Mobilen ger
        ifrån sig en skarp signal, vibrerar och visar ett meddelande om vad som har hänt och vad du ska göra.
      </p>

      <h2>Så fungerar SE-Alert</h2>
      <p>
        Larmet skickas med en teknik som kallas cell broadcast. Meddelandet går till alla kompatibla mobiler i ett visst
        område och når fram på några sekunder. Det spelar ingen roll vilken operatör du har eller vem som står på
        abonnemanget, så även barn och turister får det.
      </p>
      <ul>
        <li>Signalen ljuder i tio sekunder på mobilens maxvolym. Ett meddelande kan också skickas tyst.</li>
        <li>Larmet kan komma när som helst på dygnet.</li>
        <li>Avsändare är till exempel räddningstjänsten, Polisen eller Trafikverket.</li>
        <li>Liknande system finns i Norge och Danmark.</li>
      </ul>

      <h2>Vilka mobiler fungerar med SE-Alert?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Mobil</th>
              <th>Krav</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>iPhone</td>
              <td>iPhone 11 eller senare med iOS 26.5 eller senare och uppdaterade operatörsinställningar. Bäst från iOS
                27.2.</td>
            </tr>
            <tr>
              <td>Android</td>
              <td>Android 12 eller senare, med Google Play-systemuppdatering från juni 2026 eller senare</td>
            </tr>
            <tr>
              <td>Android Go</td>
              <td>Version 13 eller senare, med samma systemuppdatering</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Mobilen måste också vara påslagen, ansluten till mobilnätet och befinna sig i området. I flygplansläge kommer
        larmet inte fram. Uppgifterna gäller i december 2026 – se Myndigheten för civilt försvar för aktuella krav.
      </p>

      <h2>Så kontrollerar du inställningarna</h2>
      <h3>iPhone</h3>
      <ol>
        <li>Gå till Inställningar → Allmänt → Om och se vilken iOS-version du har.</li>
        <li>Stanna kvar på sidan en stund. Finns det nya operatörsinställningar får du en fråga om att uppdatera.</li>
        <li>Gå till Inställningar → Notiser och skrolla längst ner. Kontrollera att varningarna är påslagna.</li>
      </ol>
      <h3>Samsung och andra Android-mobiler</h3>
      <ol>
        <li>Gå till Inställningar → Om telefonen → Programvaruinformation. Se Android-version och datum för Google
          Play-systemuppdatering.</li>
        <li>Är datumet äldre än juni 2026: tryck på raden för att uppdatera.</li>
        <li>Gå till Inställningar → Aviseringar → Avancerade inställningar → Trådlösa katastroflarm och kontrollera att
          varningarna är påslagna.</li>
      </ol>
      <p>Menyerna kan se annorlunda ut hos andra tillverkare. Stänger du av en typ av varning får du inte de larmen.</p>

      <Callout title="Hjälp någon annan" tone="straw">
        <p>
          Kontrollera mobilen hos en äldre släkting eller granne när du ändå är igång. Passa på att se att telefonen kan
          ringa 112: i och med att 2G- och 3G-näten stängs fungerar inte alla äldre mobiler längre. Operatören kan svara
          på vad som gäller. Ring aldrig 112 för att testa.
        </p>
      </Callout>

      <h2>Vad gör jag när larmet går?</h2>
      <ol>
        <li>Läs hela meddelandet och följ instruktionerna.</li>
        <li>Lyssna på Sveriges Radio P4 eller gå in på Krisinformation.se för mer information.</li>
        <li>Berätta för dem i närheten som kanske inte fick larmet.</li>
        <li>Ring inte 112 för att fråga vad som har hänt. Ring <Link href="/fakta/113-13">113 13</Link> för information.</li>
      </ol>

      <h2>Vad händer om mobilnätet ligger nere?</h2>
      <p>
        Då når larmet inte din mobil. SE-Alert är ett komplement: VMA sänds fortfarande i radio och tv, och i vissa
        områden ljuder <Link href="/fakta/hesa-fredrik">Hesa Fredrik</Link> utomhus. Ha därför en radio som går på
        batteri, sol eller vev – läs mer om att <Link href="/guider/valj-vevradio">välja vevradio</Link>. Fler sätt att få
        information finns i guiden om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>
      <Products ids={["vevradio", "batteriradio"]} />

      <Faq
        items={[
          {
            q: "Måste man ladda ner en app för SE-Alert?",
            a: "Nej. Du behöver varken app eller registrering. Det räcker med en kompatibel och uppdaterad mobil som är påslagen och ansluten till mobilnätet i det drabbade området.",
          },
          {
            q: "Varför fick jag inte SE-Alert-larmet?",
            a: "Mobilen kan vara för gammal eller sakna uppdatering, varningarna kan vara avstängda i inställningarna, eller så var mobilen avstängd, i flygplansläge eller utan täckning.",
          },
          {
            q: "Kan man stänga av SE-Alert?",
            a: "Ja, du kan bocka ur varningar i mobilens inställningar, men då får du inte larm av den typen. Det är bättre att låta dem vara på.",
          },
          {
            q: "Vad är skillnaden mellan SE-Alert och VMA?",
            a: "VMA är själva meddelandet. SE-Alert är ett av sätten att skicka ut det, tillsammans med radio, tv, sms, appar och utomhussignalen Hesa Fredrik.",
          },
        ]}
      />
    </>
  );
}
