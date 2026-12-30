import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Livsmedelsverket: Bäst före och sista förbrukningsdag", url: "https://www.livsmedelsverket.se/matvanor-halsa--miljo/matsvinn/tips/vad-betyder-datummarkningen/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Bäst före betyder att tillverkaren garanterar matens kvalitet fram till datumet – inte att den blir
        farlig efteråt.</strong> För den som har ett krisförråd är det viktigt att förstå skillnaden mellan bäst före och
        sista förbrukningsdag. Det sparar både pengar och mat.
      </p>

      <h2>Bäst före och sista förbrukningsdag</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Märkning</th>
              <th>Betyder</th>
              <th>Efter datumet</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bäst före</td>
              <td>Kvaliteten är garanterad till datumet om maten förvaras rätt.</td>
              <td>Ofta fullt ätbar. Titta, lukta och smaka.</td>
            </tr>
            <tr>
              <td>Sista förbrukningsdag</td>
              <td>Används på lättfördärvliga varor som färskt kött och fisk.</td>
              <td>Ska inte ätas – kan vara en hälsorisk.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Det mesta i ett krisförråd – konserver, knäckebröd, pasta, ris, nötter – är märkt med bäst före.
      </p>

      <h2>Konserver efter bäst före</h2>
      <p>
        Konserver är hettebehandlade och lufttäta, och en hel burk som förvarats svalt håller ofta långt efter bäst
        före-datumet. Smak, färg och konsistens kan försämras med tiden. Kasta däremot burken om:
      </p>
      <ul>
        <li>den är bucklig vid falsen eller buktar ut</li>
        <li>den läcker eller är rostig</li>
        <li>det sprutar eller pyser när du öppnar den</li>
        <li>innehållet luktar eller ser konstigt ut</li>
      </ul>
      <Callout title="Använd sinnena" tone="straw">
        <p>
          För mat med bäst före-märkning: titta, lukta och smaka lite försiktigt. Ser maten bra ut och luktar som den
          ska, går den oftast att äta. Är du osäker – låt bli.
        </p>
      </Callout>

      <h2>Torrvaror</h2>
      <p>
        Pasta, ris, havregryn och mjöl håller länge om de förvaras torrt och tätt, gärna i burkar med lock så att
        mjölbaggar och fukt inte kommer åt dem. Nötter och fullkornsprodukter innehåller fett som kan härskna, så de
        håller kortare tid. Knäckebröd kan bli mjukt men är fortfarande ätbart.
      </p>
      <Products ids={["forvaringsburkar"]} />

      <h2>Förvara rätt så håller maten längre</h2>
      <ul>
        <li>Svalt, torrt och mörkt – inte bredvid ugnen eller i ett varmt förråd.</li>
        <li>Ställ inte konserver direkt på ett fuktigt golv.</li>
        <li>Märk lådorna med datum och ät det äldsta först – ett <Link href="/fakta/rullande-lager">rullande lager</Link>.</li>
      </ul>
      <p>
        Läs mer i guiden <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Kan man äta mat efter bäst före-datum?",
            a: "Ofta ja. Bäst före betyder att tillverkaren garanterar kvaliteten till datumet. Titta, lukta och smaka. Mat märkt med sista förbrukningsdag ska däremot inte ätas efter datumet.",
          },
          {
            q: "Hur länge håller konserver efter bäst före?",
            a: "En hel, oskadd konservburk som förvarats svalt håller ofta långt efter datumet, men kvaliteten kan försämras. Kasta burkar som buktar, läcker eller luktar konstigt.",
          },
        ]}
      />
    </>
  );
}
