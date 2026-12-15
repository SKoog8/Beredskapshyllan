import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Höga temperaturer och värmebölja", url: "https://www.krisinformation.se/forbered-dig/hoga-temperaturer/" },
  { name: "Myndigheten för civilt försvar: Förbered dig för värmebölja", url: "https://www.mcf.se/sv/rad-till-privatpersoner/extremvader-och-naturolyckor/forbered-dig-for-varmebolja/" },
  { name: "1177: Råd vid mycket varmt väder", url: "https://www.1177.se/liv--halsa/sol-och-varme/rad-vid-mycket-varmt-vader/" },
  { name: "SMHI: Varning för höga temperaturer", url: "https://www.smhi.se/kunskapsbanken/meteorologi/varningar-och-meddelanden/varning-for-hoga-temperaturer" },
  { name: "SMHI: Meddelande om höga temperaturer", url: "https://www.smhi.se/kunskapsbanken/meteorologi/varningar-och-meddelanden/meddelande-om-hoga-temperaturer" },
  { name: "Krisinformation.se (lättläst): Vattenbrist", url: "https://www.krisinformation.se/lattlast-svenska/rad-vid-olika-kriser/farligt-vader-och-naturkatastrofer/lattlast-vattenbrist/" },
  { name: "Myndigheten för civilt försvar: Eldningsförbud", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-skog-mark-och-tradgard/eldningsforbud/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Beredskap för värmebölja och torka handlar om att hålla dig och ditt hem svalt, dricka tillräckligt,
        hålla koll på personer i riskgrupp och spara vatten när kommunen ber om det.</strong> Långvarig värme kan vara
        skadlig för hälsan, och i kombination med torka kan den leda till vattenbrist och ökad risk för bränder i skog och
        mark. Det mesta går att förbereda i god tid före sommaren.
      </p>

      <h2>När varnar SMHI för värme?</h2>
      <p>
        SMHI går ut med meddelanden och varningar när det väntas bli varmt flera dagar i rad. Både den högsta
        dagstemperaturen och hur många dagar värmen håller i sig avgör nivån.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nivå</th>
              <th>Högsta dagstemperatur</th>
              <th>Riktar sig till</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Meddelande om höga temperaturer</td>
              <td>26–30 grader tre dagar i följd</td>
              <td>Främst riskgrupper</td>
            </tr>
            <tr>
              <td>Gul varning</td>
              <td>30 grader eller mer tre till fyra dagar i följd</td>
              <td>Alla</td>
            </tr>
            <tr>
              <td>Orange varning</td>
              <td>30 grader fem dagar i följd, eller 33 grader minst tre dagar i följd</td>
              <td>Alla</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Följ prognoserna på smhi.se eller i SMHI:s app. Samlad information från myndigheterna finns också på
        krisinformation.se.
      </p>

      <h2>Förbered hemmet före sommaren</h2>
      <Callout title="Checklista inför varma perioder" tone="straw">
        <ul>
          <li>Skaffa en inomhustermometer så att du ser hur varmt det faktiskt är</li>
          <li>Se till att du har gardiner, persienner eller markiser som stänger ute solen</li>
          <li>Ta reda på vilket rum eller vilken del av bostaden som är svalast</li>
          <li>Fundera på om du behöver en fläkt eller annan kylutrustning</li>
          <li>Läs på förpackningen hur dina mediciner ska förvaras – vissa ska stå under 25 grader eller i kylskåp</li>
          <li>Ha vatten och dunkar hemma, ifall kranvattnet skulle behöva sparas</li>
        </ul>
      </Callout>
      <p>
        På längre sikt ger träd och grönska nära huset skugga, och gröna ytor i stället för hårdgjorda värms inte upp lika
        mycket. Det tipsar både Myndigheten för civilt försvar och krisinformation.se om.
      </p>

      <h2>Så håller du dig sval under värmeböljan</h2>
      <ul>
        <li>Drick regelbundet, även om du inte är törstig. Vatten är bäst. Undvik stora mängder söta drycker och alkohol.</li>
        <li>Ät mat med mycket vatten, som frukt och grönsaker.</li>
        <li>Stäng ute solen på dagen och vädra när det är svalare, till exempel på natten.</li>
        <li>Stäng av golvvärme, apparater och lampor som ger ifrån sig värme.</li>
        <li>Svalka dig med en sval dusch eller en blöt handduk runt nacken.</li>
        <li>Bär löst sittande kläder i naturmaterial och använd hatt i solen.</li>
        <li>Undvik fysisk ansträngning under dagens varmaste timmar.</li>
      </ul>
      <p>
        Att du kissar mindre än vanligt eller är torr i munnen kan vara tecken på att du behöver dricka mer.
      </p>

      <h2>Riskgrupper – och varför du ska höra av dig till dem</h2>
      <p>
        Äldre, personer med kroniska sjukdomar som hjärt- eller njursjukdom, personer med funktionsnedsättning, små barn,
        gravida och personer som tar vissa mediciner påverkas mer av värme. Vissa läkemedel påverkar kroppens vätskebalans.
        Tar du mediciner regelbundet: fråga din läkare hur du ska tänka vid värme, och hur mycket extra du bör dricka.
      </p>
      <p>
        Ring eller titta till äldre släktingar och grannar när det är varmt länge. Små barn känner inte alltid törst och kan
        behöva hjälp att dricka. Fler råd för den som behöver extra stöd finns i guiden om{" "}
        <Link href="/guider/beredskap-for-aldre-och-funktionsnedsattning">beredskap för äldre och personer med
        funktionsnedsättning</Link>.
      </p>
      <Callout title="Varningstecken på att värmen påverkar kroppen" tone="brick">
        <p>
          Höjd puls, trötthet, snabbare andning, yrsel eller feber. Oftast räcker det att dricka mer och svalka sig. Ring{" "}
          1177 för råd om du är osäker. Tror du att du eller någon annan har fått värmeslag och mår mycket dåligt: ring 112.
        </p>
      </Callout>

      <h2>Torka och vattenbrist</h2>
      <p>
        När det har varit torrt länge kan kommunen uppmana alla att spara vatten eller införa bevattningsförbud. Det betyder
        att du inte får använda kranvatten till vissa saker, till exempel att vattna trädgården. Vad som gäller hos dig
        står på kommunens webbplats.
      </p>
      <p>Så sparar du vatten enligt krisinformation.se:</p>
      <ul>
        <li>Duscha i stället för att bada, och duscha kortare.</li>
        <li>Stäng av kranen när du borstar tänderna eller tvålar in dig.</li>
        <li>Diska inte under rinnande vatten, och kör bara fulla disk- och tvättmaskiner.</li>
        <li>Ha en kanna kallt vatten i kylskåpet.</li>
        <li>Laga läckande kranar.</li>
        <li>Vattna på kvällen, med kanna i stället för spridare, och använd regnvatten.</li>
      </ul>
      <p>
        Om dricksvattnet tar slut kan kommunen ställa ut vattentankar. Då behöver du rena dunkar att hämta vatten i. Hur
        mycket ni behöver räknar du ut i <Link href="/kalkylator">kalkylatorn</Link> och i guiden om{" "}
        <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten man behöver</Link>. Regnvatten till trädgården
        tar du hand om enligt guiden om att <Link href="/guider/samla-regnvatten">samla regnvatten</Link>.
      </p>
      <p>
        Har du egen brunn ansvarar du själv för vattnet. Ha en plan för tillfällig vattenbrist och mät gärna vattennivån
        regelbundet om brunnen tar grundvatten. Läs mer om{" "}
        <Link href="/guider/egen-brunn-vid-stromavbrott">egen brunn i kris</Link>.
      </p>
      <Products ids={["vattendunk"]} />

      <h2>Brandrisk och eldningsförbud</h2>
      <p>
        Varmt och torrt väder ökar risken för bränder i skog och mark. Kommunen eller länsstyrelsen beslutar om
        eldningsförbud och hur länge det gäller. Du ansvarar själv för att ta reda på om det är eldningsförbud där du är,
        och du kan få böter om du bryter mot det.
      </p>
      <ul>
        <li>Kolla kartan över eldningsförbud på krisinformation.se eller appen Brandrisk Ute innan du eldar eller grillar.</li>
        <li>Även utan förbud kan brandrisken vara hög. Välj då ett alternativ till att elda.</li>
        <li>Är du osäker på vad som gäller: fråga räddningstjänsten i din kommun.</li>
        <li>Sprider sig en eld: ring 112 direkt.</li>
      </ul>

      <h2>Maten i värmen</h2>
      <p>
        Höga temperaturer gör att bakterier växer snabbare i mat och dricksvatten, vilket ökar risken för matförgiftning. Låt därför inte
        kylvaror stå framme i värmen. Mer om
        hållbarhet finns i guiden om <Link href="/guider/hallbarhet-bast-fore">bäst före-datum</Link>.
      </p>

      <Faq
        items={[
          {
            q: "När räknas det som värmebölja?",
            a: "SMHI varnar utifrån både temperatur och antal dagar. Gul varning ges när högsta dagstemperaturen väntas bli 30 grader eller mer tre till fyra dagar i följd. Redan vid 26–30 grader tre dagar i följd går SMHI ut med ett meddelande som främst riktar sig till riskgrupper.",
          },
          {
            q: "Hur håller man lägenheten sval utan AC?",
            a: "Stäng ute solen med gardiner, persienner eller markiser på dagen, vädra när det är svalare på natten och stäng av apparater och lampor som ger värme. Vistas i den svalaste delen av bostaden och använd fläkt om du har.",
          },
          {
            q: "Vad innebär bevattningsförbud?",
            a: "Att kommunen förbjuder att kranvatten används till vissa saker, till exempel att vattna trädgården. Vad som gäller hos dig står på kommunens webbplats.",
          },
        ]}
      />
    </>
  );
}
