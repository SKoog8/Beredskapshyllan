import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Plikt- och prövningsverket: Om totalförsvarsplikten", url: "https://pliktverket.se/totalforsvarsplikt-och-krigsplaceringar/om-totalforsvarsplikten" },
  { name: "Plikt- och prövningsverket: Krigsplaceringar med civilplikt", url: "https://pliktverket.se/totalforsvarsplikt-och-krigsplaceringar/krigsplaceringar/krigsplaceringar-med-civilplikt" },
  { name: "Plikt- och prövningsverket: Civilplikt utan mönstring", url: "https://pliktverket.se/totalforsvarsplikt-och-krigsplaceringar/civilplikt-utan-monstring" },
  { name: "Plikt- och prövningsverket: Militära krigsplaceringar", url: "https://pliktverket.se/totalforsvarsplikt-och-krigsplaceringar/krigsplaceringar/militara-krigsplaceringar" },
  { name: "Arbetsförmedlingen: Vid höjd beredskap och krig", url: "https://arbetsformedlingen.se/vid-hojd-beredskap-och-krig" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Civilplikt är den civila motsvarigheten till värnplikt: du bemannar samhällsviktig verksamhet, till
        exempel elförsörjning eller räddningstjänst, om Sverige hamnar i höjd beredskap.</strong> Den som är
        civilpliktig blir krigsplacerad, alltså har en bestämd uppgift vid krig, och får ett skriftligt beslut om det
        från Plikt- och prövningsverket. Här går vi igenom vad plikten innebär och hur du vet om du har en uppgift.
      </p>

      <h2>Totalförsvarsplikt gäller nästan alla</h2>
      <p>
        Från början av det år du fyller 16 till slutet av det år du fyller 70 omfattas du av{" "}
        <Link href="/fakta/totalforsvarsplikt">totalförsvarsplikten</Link>. Den gäller svenska medborgare och alla som
        bor i Sverige, och den gäller lika för kvinnor och män. Plikten kan fullgöras på tre sätt:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Plikt</th>
              <th>Vad den innebär</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Värnplikt</td>
              <td>Militär tjänst. Efter grundutbildning hos Försvarsmakten blir du krigsplacerad.</td>
            </tr>
            <tr>
              <td>Civilplikt</td>
              <td>Civil tjänst i samhällsviktig verksamhet, till exempel som brandman på en flygplats eller med
                elförsörjningen. Inga egentliga stridsuppgifter, men bevakning och ordning kan ingå.</td>
            </tr>
            <tr>
              <td>Allmän tjänsteplikt</td>
              <td>Gäller alla andra när regeringen aktiverar den. Du kan bli skyldig att arbeta kvar i ditt jobb eller
                bli anvisad till annat totalförsvarsviktigt arbete.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Hur blir man civilpliktig?</h2>
      <p>Enligt Plikt- och prövningsverket finns flera vägar in:</p>
      <ul>
        <li>via mönstringen, som de flesta 18-åringar får frågor om genom mönstringsunderlaget</li>
        <li>genom en kort grundutbildning med civilplikt</li>
        <li>utan grundutbildning, om du redan har en kompetens som en utpekad myndighet behöver. Då svarar du på en så
          kallad annan utredning.</li>
      </ul>
      <p>
        För att bli krigsplacerad med civilplikt krävs relevant kompetens, antingen från grundutbildningen eller från
        ditt yrke. Krigsplacerade civilpliktiga kan också kallas till repetitionsutbildning.
      </p>

      <h2>Vad är en krigsplacering?</h2>
      <p>
        En <Link href="/fakta/krigsplacering">krigsplacering</Link> är den uppgift du har om det blir höjd beredskap
        eller krig. Du kan bara vara krigsplacerad på ett ställe. Plikt- och prövningsverket håller register över alla
        som är krigsplacerade – som värnpliktiga, civilpliktiga, anställda eller avtalspersonal – så att ingen får två
        uppgifter.
      </p>

      <h2>Hur vet jag om jag är krigsplacerad?</h2>
      <ul>
        <li>
          <strong>Som civilpliktig eller värnpliktig</strong> får du ett skriftligt beslut från Plikt- och
          prövningsverket. Är du placerad i en befattning i ett krigsförband eller en krigsenhet får du också en
          krigsplaceringsorder.
        </li>
        <li>
          <strong>Genom din anställning</strong> kan arbetsgivaren registrera dig som krigsplacerad med
          anställningsavtalet som grund, om verksamheten har bedömts som viktig för totalförsvaret. I Försvarsmakten
          står krigsplaceringen i anställningsavtalet. Är du osäker: fråga din arbetsgivare.
        </li>
      </ul>
      <p>
        Krigsplaceringsordern talar om bland annat var du ska inställa dig om Sverige mobiliserar. Med ordern följer ett
        mottagningserkännande som du skickar tillbaka. Ordern gäller tills du får besked om att förstöra den.
      </p>
      <Callout title="Det här gäller den som är krigsplacerad genom jobbet" tone="fog">
        <p>
          Enligt Arbetsförmedlingen innebär en krigsplacering via arbetsgivaren att du vid höjd beredskap inte kan säga
          upp dig, och att du kan straffas om du uteblir.
        </p>
      </Callout>

      <h2>Allmän tjänsteplikt – om du inte har någon krigsplacering</h2>
      <p>
        Om regeringen aktiverar den allmänna tjänsteplikten kan Arbetsförmedlingen besluta att du ska fortsätta arbeta
        där du är eller anvisa dig till annat arbete som är viktigt för totalförsvaret, till exempel om du är arbetslös
        eller har en efterfrågad utbildning. Du kan inte utan ditt samtycke anvisas till arbete som innebär att bruka
        vapen mot någon. Du har samma förmåner och villkor som andra i liknande arbete.
      </p>

      <h2>Planera hemma om du har en uppgift</h2>
      <p>
        Är du krigsplacerad kan du behöva lämna hemmet med kort varsel. Prata igenom med familjen vem som tar hand om
        barn, äldre och husdjur, och skriv in det i er{" "}
        <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link>. Hemberedskapen blir extra viktig för
        dem som stannar hemma. Vill du bidra frivilligt finns{" "}
        <Link href="/guider/frivilliga-forsvarsorganisationer">de frivilliga försvarsorganisationerna</Link>, och
        broschyren <Link href="/guider/om-krisen-eller-kriget-kommer">Om krisen eller kriget kommer</Link> förklarar
        resten av totalförsvaret.
      
      </p>
      <p>
        Har du yrkesutbildning kan civilplikten gälla dig särskilt: läs om{" "}
        <Link href="/guider/civilplikt-for-elektriker">civilplikt för elektriker</Link> och{" "}
        <Link href="/guider/civilplikt-for-sjukskoterskor">civilplikt för sjuksköterskor och läkare</Link>.
</p>

      <Faq
        items={[
          {
            q: "Vad är skillnaden mellan civilplikt och värnplikt?",
            a: "Värnplikt är militär tjänst i Försvarsmakten. Civilplikt är den civila motsvarigheten, där du stärker samhällsviktig verksamhet som elförsörjning eller räddningstjänst. Civilplikt får inte innehålla egentliga stridsuppgifter.",
          },
          {
            q: "Hur vet man om man är krigsplacerad?",
            a: "Som värnpliktig eller civilpliktig får du ett skriftligt beslut från Plikt- och prövningsverket, och ibland en krigsplaceringsorder. Är du krigsplacerad genom jobbet ska arbetsgivaren känna till det – fråga om du är osäker.",
          },
          {
            q: "Kan man ha flera krigsplaceringar?",
            a: "Nej. Du kan bara vara krigsplacerad på ett ställe. Plikt- och prövningsverket för register just för att ingen ska ha mer än en uppgift.",
          },
        ]}
      />
    </>
  );
}
