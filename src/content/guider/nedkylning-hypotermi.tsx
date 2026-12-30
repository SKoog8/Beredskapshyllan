import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Issäkerhetsrådet: Nedkylning (Peter Lundgren och Andreas Claesson)", url: "https://www.issakerhet.se/nedkylning/" },
  { name: "Svenska HLR-rådet: Hjärtstopp i samband med accidentiell hypotermi", url: "https://www.hlr.nu/hjartstopp-samband-med-accidentiell-hypotermi/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Nedkylning, eller hypotermi, betyder att kroppens inre temperatur har sjunkit under 35 grader.</strong>{" "}
        De första tecknen är kraftig huttring, stela händer, sluddrigt tal och dåligt omdöme. Flytta personen till värme,
        byt till torra kläder och ge varm, söt dryck. Om personen slutar huttra, blir stel eller omtöcknad: ring 112. Varje
        år dör ungefär 30–45 personer i Sverige av nedkylning, enligt Issäkerhetsrådet.
      </p>

      <h2>Vem riskerar att bli nedkyld?</h2>
      <p>
        Alla kan bli nedkylda, men risken är större för äldre, för den som är blöt, och vid alkohol, sjukdom eller vissa
        mediciner. Vatten leder bort värme ungefär 25 gånger bättre än luft, så den som har legat i vattnet kyls ner
        snabbt. Även inomhus kan det bli farligt om huset är kallt under ett långt strömavbrott, särskilt för äldre som
        rör sig lite.
      </p>

      <h2>Tecken och vad du gör</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kroppstemperatur</th>
              <th>Tecken</th>
              <th>Gör så här</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>35–32 °C (lindrig)</td>
              <td>Kraftig huttring, nedsatt känsel i händer och fötter, sluddrigt tal, likgiltighet, dåligt omdöme</td>
              <td>Flytta till värme och skydd, byt till torra kläder, ge varm söt dryck, rörelse hjälper. Ring 1177 eller
                112 vid behov.</td>
            </tr>
            <tr>
              <td>32–28 °C (måttlig)</td>
              <td>Huttringen har slutat, stela muskler, omtöcknad eller medvetslös</td>
              <td>Ring 112. Flytta personen mycket varsamt och liggande. Den som andas men är medvetslös läggs i stabilt
                sidoläge på isolerande underlag. Täck med filtar, kläder eller en sovsäck.</td>
            </tr>
            <tr>
              <td>Under 28 °C (svår)</td>
              <td>Medvetslös, kan verka livlös, stor risk för hjärtstopp</td>
              <td>Ring 112. Personen kan fortfarande leva. Kontrollera medvetande och andning i upp till en minut och
                starta HLR om du misstänker hjärtstopp.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Callout title="Att sluta huttra är ett varningstecken" tone="brick">
        Huttringen avtar när kroppstemperaturen sjunker under ungefär 32 grader. Den som slutar huttra men fortfarande
        är kall blir alltså inte bättre – nedkylningen går då snabbare.
      </Callout>

      <h2>Förebygg nedkylning</h2>
      <ul>
        <li>Klä dig i lager och håll dig torr. Byt blöta kläder så fort du kan.</li>
        <li>Ha ett torrt ombyte vattentätt packat på isen, i bilen och på vinterutflykter.</li>
        <li>Undvik alkohol i kyla. Den vidgar blodkärlen, minskar förmågan att huttra och försämrar omdömet.</li>
        <li>Vinterbada aldrig ensam, och avstå om du inte är frisk.</li>
        <li>Ät och drick – kroppen behöver energi för att hålla värmen.</li>
      </ul>
      <Products ids={["ullunderstall", "sovsack"]} />

      <h2>Nedkylning inomhus vid strömavbrott</h2>
      <p>
        Om värmen försvinner i flera dygn kan inomhustemperaturen sjunka så mycket att det blir en risk, särskilt för
        äldre, små barn och den som är sjuk. Samla familjen i ett rum, klä er varmt och sov i sovsäck. Läs mer i{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link> och{" "}
        <Link href="/guider/valj-sovsack-for-beredskap">välj sovsäck för beredskap</Link>. Använd aldrig grill eller
        gasolkök inomhus för att få värme.
      </p>
      <p>
        Vill du lära dig HLR och hur du tar hand om en skadad person finns tips i guiden om{" "}
        <Link href="/guider/forsta-hjalpen-kurs">första hjälpen-kurs</Link>. På isen gäller särskilda råd – se{" "}
        <Link href="/guider/isvett-sakert-pa-isen">isvett</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vid vilken temperatur räknas man som nedkyld?",
            a: "Nedkylning, hypotermi, betyder att kroppens inre temperatur har sjunkit under 35 grader. Mellan 35 och 32 grader är den lindrig, mellan 32 och 28 grader måttlig och under 28 grader svår.",
          },
          {
            q: "Hur hjälper man någon som är nedkyld?",
            a: "Flytta personen till värme och skydd, byt till torra kläder och ge varm söt dryck om personen är vaken. Om personen slutat huttra, är omtöcknad eller medvetslös: ring 112, flytta personen varsamt och liggande och täck med filtar.",
          },
          {
            q: "Varför är det farligt att sluta huttra?",
            a: "Huttringen är kroppens sätt att skapa värme. Den avtar när kroppstemperaturen sjunker under ungefär 32 grader, och då går nedkylningen snabbare. Ring 112.",
          },
        ]}
      />
    </>
  );
}
