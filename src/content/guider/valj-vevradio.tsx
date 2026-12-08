import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En vevradio är en radio som du laddar genom att veva, ofta kombinerad med solcell, ficklampa och
        USB-uttag.</strong> Den gör att du kan lyssna på Sveriges Radio P4 även när strömmen och batterierna är slut.
        Här är vad som skiljer billiga och bra modeller åt – och när en vanlig batteriradio är ett bättre val.
      </p>

      <h2>Det viktigaste: FM-mottagning</h2>
      <p>
        I en kris sänder myndigheterna via <Link href="/fakta/p4-beredskapskanal">Sveriges Radio P4</Link>. Därför måste
        radion kunna ta emot <strong>FM</strong>. DAB+ är ett plus men inte nödvändigt. AM, kortvåg och väderband är
        trevligt men inte viktigt i Sverige.
      </p>

      <h2>Funktioner att titta efter</h2>
      <ul>
        <li><strong>Vev och solcell.</strong> Vevningen ger ström direkt, solcellen fyller på långsamt.</li>
        <li><strong>Inbyggt batteri och USB-laddning.</strong> Då kan du ladda radion från vägguttaget i vardagen så att
          den alltid är redo.</li>
        <li><strong>Möjlighet till vanliga batterier</strong> (AA eller AAA) som reserv.</li>
        <li><strong>Tydlig frekvensvisning.</strong> En display eller tydlig skala gör det lätt att hitta P4.</li>
        <li><strong>Ficklampa.</strong> Praktiskt, men en pannlampa är bättre som huvudlampa.</li>
        <li><strong>USB-uttag för mobilen.</strong> Ger bara en liten laddning efter mycket vevande – se det som en
          nödfunktion.</li>
      </ul>
      <Callout title="Vevradio eller batteriradio?" tone="straw">
        <p>
          En vanlig batteriradio har ofta bättre ljud och mottagning, och fungerar länge på ett par AA-batterier. Har du
          ett förråd med batterier är den ett utmärkt val. Vevradion är bäst som reserv som alltid fungerar, eller i{" "}
          <Link href="/guider/krisvaska-packlista">krisväskan</Link>.
        </p>
      </Callout>
      <Products ids={["vevradio", "batteriradio"]} />

      <h2>Så gör du radion redo</h2>
      <ol>
        <li>Ta reda på P4:s frekvens där du bor och skriv den på radion med en märkpenna.</li>
        <li>Pröva radion i källaren eller där ni skulle samlas – mottagningen kan vara sämre där.</li>
        <li>Ladda batteriet några gånger om året, och ha reservbatterier om radion tar sådana.</li>
        <li>Lär alla i familjen hur den fungerar.</li>
      </ol>
      <p>
        Mer om radio, VMA och Hesa Fredrik finns i guiden{" "}
        <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad ska man tänka på när man köper vevradio?",
            a: "Att den tar emot FM för Sveriges Radio P4, har både vev och solcell, ett inbyggt batteri som kan laddas via USB och gärna möjlighet att använda vanliga batterier som reserv.",
          },
          {
            q: "Räcker det med en vanlig batteriradio?",
            a: "Ja, om du har extra batterier. En batteriradio har ofta bättre ljud och mottagning än en vevradio.",
          },
        ]}
      />
    </>
  );
}
