import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Internetkunskap (Internetstiftelsen): AI gör bedrägerier mer effektiva och trovärdiga", url: "https://internetkunskap.se/artiklar/sakerhet-pa-natet/ai-gor-bedragerier-mer-effektiva-och-trovardiga/" },
  { name: "Region Stockholm: AI, deepfakes och falska nyheter", url: "https://www.regionstockholm.se/om-region-stockholm/kallkritik-och-verifiering/ai-deepfakes-och-falska-nyheter/" },
  { name: "Polisen: Telefonbedrägeri, vishing", url: "https://polisen.se/utsatt-for-brott/polisanmalan/bedragerier/bedragerier/telefonbedrageri/" },
  { name: "Dagens Nyheter: Polisen – hemligt kodord kan skydda mot bedrägerier", url: "https://www.dn.se/ekonomi/polisen-hemligt-kordord-kan-skydda-mot-bedragerier/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett AI-bedrägeri med klonad röst är när någon härmar en person du känner med hjälp av AI för att få dig att
        skicka pengar eller lämna ut uppgifter.</strong> Det bästa skyddet är enkelt: lägg på och ring själv upp personen på
        ett nummer du vet är rätt. Kom också överens om ett kodord i familjen.
      </p>

      <h2>Hur går ett bedrägeri med klonad röst till?</h2>
      <p>
        Du får ett samtal där rösten låter som ditt barn, en kollega eller någon annan du litar på. Personen har hamnat i
        en krissituation och behöver pengar snabbt, till exempel till bärgning av bilen. Enligt Internetstiftelsens sajt
        Internetkunskap räcker det oftast med några sekunders ljud för att skapa en trovärdig röstklon, och många har
        sin röst i videor på sociala medier.
      </p>
      <p>
        Samma teknik används i videosamtal och i falska reklamfilmer där kända personer ser ut att tipsa om investeringar.
        Hur många privatpersoner i Sverige som har fått sin röst kopierad är svårt att veta, enligt polisens it-brottsexpert
        Jan Olsson.
      </p>

      <h2>Hur skyddar du dig?</h2>
      <ol>
        <li><strong>Lägg på och ring upp själv.</strong> Använd ett nummer du redan har eller har letat upp på egen hand.</li>
        <li><strong>Fråga efter kodordet.</strong> Kan personen inte svara: avsluta samtalet.</li>
        <li><strong>Använd aldrig BankID på uppmaning</strong> av någon som har ringt upp dig.</li>
        <li><strong>Låt dig inte stressas.</strong> Bedragare vill att du ska handla fort. Prata med någon du litar på först.</li>
        <li><strong>Var misstänksam när det gäller pengar.</strong> Särskilt om samtalet kommer på en ovanlig tid eller något känns fel.</li>
      </ol>

      <h2>Så väljer ni ett kodord i familjen</h2>
      <p>
        Ett kodord är ett ord som bara ni känner till och bara använder i en riktig nödsituation. Både Region Stockholm och
        polisens expert tipsar om det. Så här kan ni göra:
      </p>
      <ul>
        <li>Välj ett ord som är lätt att minnas men inte går att gissa, alltså inte husdjurets eller gatans namn.</li>
        <li>Bestäm det när ni ses, inte i sms, mejl eller sociala medier.</li>
        <li>Se till att barn och äldre släktingar kan det, och öva en gång.</li>
        <li>Byt ord om någon utanför familjen har fått veta det.</li>
      </ul>
      <p>
        Ta gärna upp det när ni gör er <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link>. Skriv inte
        kodordet på en lapp som andra kan se.
      </p>

      <Callout title="Glömt kodordet i en riktig nödsituation?" tone="straw">
        <p>
          Kodordet är ett extra skydd och får aldrig hindra hjälp. Är någon i fara: ring 112. Kan personen inte ordet, ring
          upp på det vanliga numret eller kontakta någon annan i familjen.
        </p>
      </Callout>

      <h2>Går det att höra om en röst är gjord med AI?</h2>
      <p>
        Lita inte på det. Vid längre samtal kan det märkas att något inte stämmer, men korta samtal är lätta att få
        övertygande. Bedragare vill därför sällan prata längre än de behöver. En röst eller ett ansikte du känner igen
        är inte längre ett bevis för vem du pratar med.
      </p>

      <h2>Vad gör du om du har blivit lurad?</h2>
      <ol>
        <li><strong>Ring din bank direkt</strong>, så att den kan försöka stoppa betalningen och spärra kortet.</li>
        <li><strong>Polisanmäl</strong> på 114 14 eller på en polisstation. Ring 112 om brottet pågår.</li>
        <li><strong>Skriv ner det du minns:</strong> telefonnummer, tid och vad som sades.</li>
      </ol>
      <p>
        Bedragarna är skickliga, och vem som helst kan bli lurad. Berätta för andra, så att fler känner igen upplägget. Spara
        gärna numren från guiden om <Link href="/guider/viktiga-telefonnummer">viktiga telefonnummer</Link>.
      </p>

      <h2>Varför är det här en beredskapsfråga?</h2>
      <p>
        I en kris är många stressade och beredda att hjälpa till snabbt, och det kan bedragare utnyttja. Vanan att
        kontrollera vem du pratar med är användbar även då. Läs mer om{" "}
        <Link href="/guider/ai-hotet-och-hemberedskap">AI-hotet och din hemberedskap</Link> och om{" "}
        <Link href="/guider/kallkritik-i-kris">källkritik i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket ljud behövs för att klona en röst?",
            a: "Oftast räcker det med några sekunder, enligt Internetkunskap från Internetstiftelsen.",
          },
          {
            q: "Vad ska jag göra om en anhörig ringer och ber om pengar?",
            a: "Lägg på och ring själv upp personen på ett nummer du vet är rätt. Fråga efter ert kodord om ni har ett. Skicka inga pengar innan du är säker.",
          },
          {
            q: "Vart anmäler jag ett AI-bedrägeri?",
            a: "Kontakta först din bank och anmäl sedan till polisen på 114 14 eller på en polisstation. Ring 112 om brottet pågår.",
          },
        ]}
      />
    </>
  );
}
