import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Odla själv", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/mat/att-odla-sjalv/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Att odla själv stärker beredskapen på längre sikt</strong> – du lär dig något som är värdefullt i en
        utdragen kris och får färska grönsaker även när affärerna har ont om varor. Det ersätter inte förrådet för den
        första veckan, men det kompletterar det. Och det går att börja litet, även på en balkong.
      </p>

      <h2>Grödor som ger mest för insatsen</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Gröda</th>
              <th>Varför</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Potatis</td><td>Mycket energi per kvadratmeter, lätt att odla och lagra.</td></tr>
            <tr><td>Bönor och ärtor</td><td>Protein. Torkade bönor håller länge.</td></tr>
            <tr><td>Morötter och rödbetor</td><td>Lagras länge i svalt och fuktigt.</td></tr>
            <tr><td>Grönkål</td><td>Tål kyla och kan skördas långt in på vintern.</td></tr>
            <tr><td>Lök och vitlök</td><td>Lätta att lagra och ger smak åt allt.</td></tr>
            <tr><td>Squash och pumpa</td><td>Stor skörd från få plantor. Pumpa lagras i månader.</td></tr>
            <tr><td>Sallad, rädisor och örter</td><td>Snabba – skörd efter några veckor, även på balkongen.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Kom igång</h2>
      <ol>
        <li><strong>Börja litet.</strong> En pallkrage eller några krukor räcker första året.</li>
        <li><strong>Välj solläge.</strong> De flesta grönsaker behöver minst sex timmar sol om dagen.</li>
        <li><strong>Spara fröer.</strong> Bönor, ärtor och många örter går att fröa av sig, så att du har utsäde till
          nästa år. Köp fröpåsar i förväg och förvara dem svalt och torrt.</li>
        <li><strong>Samla regnvatten.</strong> Odlingar behöver vatten – se{" "}
          <Link href="/guider/samla-regnvatten">samla regnvatten</Link>.</li>
        <li><strong>Lär dig lagra.</strong> Rotfrukter i sand i en sval källare, bönor torkade, bär frysta eller syltade.</li>
      </ol>

      <Callout title="Kunskap är en del av beredskapen" tone="moss">
        <p>
          Det tar ofta några säsonger att lära sig odla bra. Därför är det smart att börja nu, när det inte är bråttom.
          Koloniföreningar, studieförbund och odlingsföreningar har kurser och mycket kunskap att dela med sig av.
        </p>
      </Callout>
      <Products ids={["gronsaksfroer", "regntunna"]} />

      <h2>Odla på balkongen</h2>
      <p>
        Även i lägenhet går det att odla: sallad, spenat, rädisor, örter, tomater och chili i krukor. Det blir inte en
        veckas mat, men färska grönsaker gör mycket för både näring och humör. Se också{" "}
        <Link href="/guider/hemberedskap-i-lagenhet">hemberedskap i lägenhet</Link>.
      </p>
      <p>
        För den första veckan är det förrådet som gäller – se <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad är bäst att odla för självförsörjning?",
            a: "Potatis ger mycket energi per yta och är lätt att lagra. Bönor och ärtor ger protein, och rotfrukter, lök, grönkål och pumpa går att lagra eller skörda länge.",
          },
          {
            q: "Kan man odla i lägenhet?",
            a: "Ja, på balkongen eller i ett soligt fönster. Sallad, spenat, rädisor, örter, tomater och chili fungerar bra i krukor.",
          },
        ]}
      />
    </>
  );
}
