import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Regeringen: Frågor och svar om elstödet (högkostnadsskyddet)", url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/" },
  { name: "Energimyndigheten: Spara energi – enkla tips på energismarta vanor", url: "https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Elstödet, eller högkostnadsskyddet, betalas ut när elpriset i ditt elområde i genomsnitt blir högre än
        1,50 kronor per kWh under en kalendermånad.</strong> Du behöver inte ansöka – Försäkringskassan betalar ut stödet
        till hushållen. Stöd för oktober och november 2026 är beslutat, och december kan tillkomma. Här är vad som gäller
        och hur du minskar elräkningen under vintern.
      </p>

      <h2>Vem får elstödet?</h2>
      <p>
        Alla hushåll i Sverige som har avtal med ett elnätsföretag omfattas. Stödet ges för den del av elpriset som är
        över 1,50 kronor per kWh, för 90 procent av de kilowattimmar du har använt under månaden. Har du flera bostäder,
        till exempel ett fritidshus, får du stöd för båda om de ligger i ett elområde där stöd betalas ut.
      </p>

      <h2>Hur mycket blir stödet?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Elområde</th>
              <th>Månadsmedelpris</th>
              <th>Stöd per kWh</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Oktober 2026</td>
              <td>SE4</td>
              <td>cirka 1,57 kr</td>
              <td>7 öre</td>
            </tr>
            <tr>
              <td>November 2026</td>
              <td>SE4</td>
              <td>cirka 2,64 kr</td>
              <td>1,14 kr</td>
            </tr>
            <tr>
              <td>November 2026</td>
              <td>SE3</td>
              <td>cirka 1,85 kr</td>
              <td>35 öre</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Stödet räknas på 90 procent av din förbrukning och inkluderar inte moms. Om medelpriset går över 1,50 kronor i
        något elområde även i december betalas stöd ut för den månaden också. Det går att veta först när månaden är slut.
      </p>

      <h2>När betalas elstödet ut?</h2>
      <p>
        Stödet för oktober, november och eventuellt december betalas ut samlat under vårvintern 2027. Har du tidigare
        anmält kontouppgifter till Försäkringskassan för ett tidigare elstöd behöver du inte göra något. Annars bör du
        anmäla ditt konto när Försäkringskassan meddelar att det går – stödet betalas ut ändå, men det tar längre tid.
        Riksdagen har också beslutat om två miljarder kronor för att regeringen ska kunna aktivera fortsatt elstöd under
        första halvåret 2027.
      </p>
      <Callout title="Se upp för bedrägerier" tone="brick">
        <p>
          Du behöver inte ansöka om elstödet. Lämna aldrig kort- eller bankuppgifter till någon som ringer, mejlar eller
          sms:ar och säger att du måste göra det för att få stödet. Kontouppgifter anmäler du bara själv, via
          Försäkringskassans egen webbplats eller app.
        </p>
      </Callout>

      <h2>Så sparar du el i vinter</h2>
      <p>Energimyndighetens råd för hushåll:</p>
      <ul>
        <li><strong>Sänk värmen en grad</strong> – det minskar energin för uppvärmning med ungefär fem procent. Ställ inga
          möbler framför element och termostater.</li>
        <li><strong>Duscha kortare.</strong> En dusch på fem minuter motsvarar 1,25–1,50 kWh med ett munstycke på 10 liter
          per minut. Halverad duschtid halverar el- och vattenförbrukningen.</li>
        <li><strong>Fyll diskmaskinen</strong> och välj eco-program, cirka 0,5–1 kWh per disk. Att diska för hand kan dra
          upp till fyra gånger så mycket energi.</li>
        <li><strong>Hoppa över torktumlaren.</strong> Ett torkprogram drar 1,5–3 kWh – två till tre gånger mer än
          tvättmaskinen.</li>
        <li><strong>Släck och stäng av.</strong> Cirka fem procent av ett hushålls el går till standby. LED-lampor är fem
          till sex gånger effektivare än halogen.</li>
        <li><strong>+4 °C i kylen och −18 °C i frysen.</strong> En tio år gammal frys kan dra 400–500 kWh per år mot cirka
          250 för en ny.</li>
      </ul>
      <p>
        Kommunens energi- och klimatrådgivare ger gratis råd om uppvärmning och energikostnader.
      </p>

      <h2>Höga elpriser och hemberedskap</h2>
      <p>
        Samma vanor hjälper om elen försvinner helt. Vet du hur du håller värmen i ett rum, har filtar och sovsäckar och
        en buffert i ekonomin står du bättre rustad både för en dyr vintermånad och ett strömavbrott. Läs{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link> och{" "}
        <Link href="/guider/ekonomisk-beredskap">ekonomisk beredskap</Link>. Använd aldrig grill, gasolkök eller
        utomhusvärmare inomhus för att spara el – risken för kolmonoxidförgiftning är stor, se{" "}
        <Link href="/guider/gasolvarmare-inomhus">gasolvärmare inomhus</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Måste man ansöka om elstödet?",
            a: "Nej. Försäkringskassan betalar ut stödet till hushållen. Har du inte anmält kontouppgifter tidigare bör du göra det när Försäkringskassan meddelar att det går, annars tar utbetalningen längre tid.",
          },
          {
            q: "När betalas elstödet för november ut?",
            a: "Stödet för oktober, november och eventuellt december 2026 betalas ut samlat under vårvintern 2027.",
          },
          {
            q: "Hur räknas elstödet ut?",
            a: "Stödet ges för den del av månadens medelpris i ditt elområde som är över 1,50 kronor per kWh, för 90 procent av din förbrukning den månaden. Moms ingår inte.",
          },
        ]}
      />
    </>
  );
}
