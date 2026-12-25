import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Energimarknadsinspektionen: Elavbrott", url: "https://ei.se/konsument/el/elavbrott" },
  { name: "Konsumenternas Energimarknadsbyrå: Elkvalitet och strömavbrott", url: "https://www.energimarknadsbyran.se/el/konsumentratt/elkvalitet-och-stromavbrott/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Har elen varit borta i minst 12 timmar i följd har du rätt till avbrottsersättning från ditt
        elnätsföretag – för 2026 minst 1 200 kronor.</strong> Du behöver inte ansöka, ersättningen ska betalas ut
        automatiskt. Om avbrottet har orsakat skador, till exempel förstörd mat eller trasiga apparater, kan du dessutom
        ha rätt till skadestånd, oavsett hur länge elen var borta. Det framgår av Energimarknadsinspektionen (Ei) och
        Konsumenternas Energimarknadsbyrå.
      </p>

      <h2>Hur mycket är avbrottsersättningen?</h2>
      <p>
        Ersättningen räknas på din beräknade årliga kostnad för elnätet – alltså nätavgiften, inte elhandeln. Den har
        ett lägsta belopp som följer prisbasbeloppet. Ei anger beloppen så här för 2026:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Avbrottets längd</th>
              <th>Ersättning</th>
              <th>Lägst</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Under 12 timmar</td>
              <td>Ingen avbrottsersättning</td>
              <td>–</td>
            </tr>
            <tr>
              <td>12–24 timmar</td>
              <td>12,5 % av årlig nätkostnad</td>
              <td>1 200 kr</td>
            </tr>
            <tr>
              <td>Varje ny påbörjad period om 24 timmar</td>
              <td>+25 % av årlig nätkostnad</td>
              <td>+1 200 kr</td>
            </tr>
            <tr>
              <td>Tak</td>
              <td>300 % av årlig nätkostnad</td>
              <td>–</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Lägsta beloppet är 2 procent av prisbasbeloppet, avrundat uppåt till närmaste hundratal kronor. Prisbasbeloppet
        ändras varje år, så ett avbrott 2027 räknas med 2027 års belopp.
      </p>
      <p>
        <strong>Exempel:</strong> Om din nätavgift är 8 000 kronor om året och elen är borta i 30 timmar har du passerat
        den första perioden och påbörjat en ny 24-timmarsperiod. Då blir ersättningen 12,5 + 25 = 37,5 procent av 8 000
        kronor, alltså 3 000 kronor. Det är mer än lägsta beloppet för två perioder (2 400 kronor), så du får 3 000
        kronor.
      </p>

      <h2>När räknas elen som borta?</h2>
      <ul>
        <li>De första 12 timmarna måste elen ha varit borta <strong>i följd</strong>, annars blir det ingen ersättning.</li>
        <li>Efter det räknas avbrottet som slut först när elen har fungerat <strong>utan avbrott i minst 2 timmar</strong>.
          Kommer elen tillbaka en kort stund och försvinner igen räknas det alltså som samma avbrott.</li>
        <li>Undantag finns i ellagen, till exempel vid planerad frånkoppling eller om du själv har brutit mot avtalet.</li>
      </ul>

      <h2>Så får du pengarna</h2>
      <p>
        Elnätsföretaget ska betala ut ersättningen utan att du begär den. Har du inte fått något, kontakta
        elnätsföretaget. Du måste göra anspråk inom <strong>två år</strong>, annars kan rätten gå förlorad. Spara gärna
        en anteckning om när elen försvann och när den kom tillbaka – det underlättar om ni inte är överens.
      </p>
      <Callout title="Elnätsföretaget, inte elbolaget" tone="fog">
        Ersättningen kommer från företaget som äger ledningarna där du bor. Det står på fakturan för elnätet. Elhandlaren
        du köper el av har inte ansvaret.
      </Callout>

      <h2>Skadestånd för förstörd mat och trasiga saker</h2>
      <p>
        Om avbrottet eller dålig elkvalitet har orsakat dig en ekonomisk skada kan du ha rätt till skadestånd från
        elnätsföretaget. Det gäller oavsett hur länge avbrottet varade. Även hem- eller villaförsäkringen kan ersätta
        vissa skador, så kontrollera dina villkor. Fotografera det som förstörts och spara kvitton.
      </p>
      <p>
        Läs om hur du skyddar maten i guiden om{" "}
        <Link href="/guider/frysen-vid-stromavbrott">frysen vid strömavbrott</Link>.
      </p>

      <h2>Om ni inte kommer överens</h2>
      <ol>
        <li>Kontakta elnätsföretaget och förklara vad du kräver.</li>
        <li>Få gratis vägledning från Konsumenternas Energimarknadsbyrå eller din kommuns konsumentvägledare.</li>
        <li>Begär prövning i Allmänna reklamationsnämnden (ARN).</li>
      </ol>
      <p>
        Enligt lagen får ett elavbrott inte vara längre än 24 timmar. Har du drabbats av ett längre avbrott, eller har du
        många avbrott, kan du anmäla det till Ei, som kan granska elnätsföretaget och kräva förbättringar.
      </p>

      <h2>Ersättning är inte beredskap</h2>
      <p>
        Pengarna kommer i efterhand. Under själva avbrottet behöver du klara dig på egen hand: ljus, värme, vatten och
        en radio för information. Läs mer i <Link href="/guider/stromavbrott-ljus-och-laddning">strömavbrott: ljus och
        laddning</Link> och <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Måste jag ansöka om avbrottsersättning?",
            a: "Nej. Elnätsföretaget ska betala ut ersättningen automatiskt när avbrottet varat minst 12 timmar i följd. Får du ingen ersättning ska du kontakta elnätsföretaget, och det måste ske inom två år.",
          },
          {
            q: "Hur mycket får man vid ett strömavbrott på 12 timmar?",
            a: "12,5 procent av din beräknade årliga elnätskostnad, men minst 1 200 kronor för 2026. Ersättningen ökar för varje ny påbörjad 24-timmarsperiod och kan bli högst 300 procent av den årliga nätkostnaden.",
          },
          {
            q: "Kan jag få ersättning för maten i frysen?",
            a: "Ja, du kan ha rätt till skadestånd från elnätsföretaget om avbrottet orsakat en ekonomisk skada, oavsett avbrottets längd. Hem- eller villaförsäkringen kan också ersätta vissa skador. Dokumentera det som förstörts.",
          },
        ]}
      />
    </>
  );
}
