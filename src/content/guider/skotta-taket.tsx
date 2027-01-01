import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Boverket: Taksäkerhet", url: "https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/sakerhet-anvandning/taksakerhet/" },
  { name: "Arbetsmiljöverket: Säkrare snöröjning", url: "https://www.av.se/halsa-och-sakerhet/sakrare-snorojning/" },
  { name: "Arbetsmiljöverket: Säkrare snöskottning (broschyr, ADI 660)", url: "https://www.av.se/globalassets/filer/publikationer/broschyrer/sakrare-snoskottning-broschyr-adi660.pdf" },
  { name: "Ordningslag (1993:1617), 3 kap. 3 §", url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/ordningslag-19931617_sfs-1993-1617/" },
  { name: "Konsumenternas Försäkringsbyrå: Villaförsäkringar – naturskador", url: "https://www.konsumenternas.se/forsakringar/boendeforsakringar/villaforsakringar/naturskador/" },
  { name: "Folksam: Snö och is på taket", url: "https://www.folksam.se/forsakringar/hemforsakring/tips-och-rad/sno-pa-tak" },
  { name: "If: Skotta snö från taket", url: "https://www.if.se/privat/forsakringar/hemforsakring/villaforsakring/villaagare/skotta-sno" },
  { name: "Dina Försäkringar: Låt inte snön skada ditt tak", url: "https://www.dina.se/forsakringar/hemforsakring/tips-och-rad-om-hemforsakring/takskottning-hjalper-dig-undvika-skador-pa-huset.html" },
  { name: "Villaägarna: Så skottar du bort snö från taket", url: "https://www.villaagarna.se/radgivning-och-tips/utomhus/senaste/sa-skottar-du/" },
  { name: "SMHI och Boverket: Aktuell snötyngd i Sverige", url: "https://vattenwebb.smhi.se/modelsnowload/client/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>De flesta villatak behöver inte skottas.</strong> Ett tak som är rätt byggt och underhållet ska klara
        snön även en mycket snörik vinter, enligt Boverket. För småhus är risken att någon skadas vid skottningen ofta högre
        än risken att taket kollapsar. Det finns ändå lägen då snön behöver bort, och då är det säkrast att anlita någon som
        är van.
      </p>

      <h2>När behöver man skotta taket?</h2>
      <p>
        Skottning kan behövas när snön samlas på ett ställe, när taket är svagare än ett vanligt hustak eller när snö och is
        riskerar att falla på någon. Håll extra koll på det här:
      </p>
      <ul>
        <li><strong>Snö som har drivit ihop sig</strong>, till exempel på takets läsida eller mellan huset och ett lågt
          altantak.</li>
        <li><strong>Altantak, uterum, växthus och förråd.</strong> De är ofta inte byggda för lika tung snö som
          bostadshuset.</li>
        <li><strong>Platta och svagt lutande tak</strong>, där snön ligger kvar.</li>
        <li><strong>Töväder efter mycket snö.</strong> Blöt snö trycker hårdare på taket, särskilt om det kommer ny snö
          ovanpå, enligt Folksam.</li>
        <li><strong>Tak som är gamla, ombyggda eller skadade</strong>, om du är osäker på vad de håller för.</li>
      </ul>
      <p>
        Försäkringsbolagen är mer angelägna om skottning än Boverket. Flera av dem kräver att du ser till att taket blir
        skottat om snömängden blir stor. Läs därför dina egna villkor.
      </p>

      <h2>Hur mycket snö tål ett tak?</h2>
      <p>
        Det beror på var i landet huset står, takets form och hur det är byggt. Försäkringsbolaget If anger att ett vanligt
        villatak ska klara minst 150 kilo snö per kvadratmeter, vilket enligt bolaget motsvarar ungefär 4 decimeter blötsnö.
        I snörika områden är kraven högre.
      </p>
      <p>
        Djupet säger alltså inte allt, eftersom torr snö väger mycket mindre än blöt. SMHI och Boverket har en{" "}
        <a href="https://vattenwebb.smhi.se/modelsnowload/client/">karta över aktuell snötyngd</a>. Läs mer om hur{" "}
        <Link href="/fakta/snolast">snölast</Link> beräknas. Är du osäker på taket: fråga en byggnadskonstruktör eller
        annan sakkunnig.
      </p>
      <Callout title="Ser taket skadat ut?" tone="brick">
        <p>
          Gå inte upp på ett tak som du misstänker är skadat, och vistas inte i rummet under det. Kontakta en fackman och ditt
          försäkringsbolag. Ring 112 om det finns risk för att någon skadas.
        </p>
      </Callout>

      <h2>Hur skottar man taket säkert?</h2>
      <p>
        Det säkraste är att stå kvar på marken eller att anlita ett företag. Snö på altantak, växthus och låga förråd kan ofta
        sopas eller krattas ner från marken, till exempel med en snöhyvel på långt skaft. Stå aldrig rakt under snön du
        drar ner, och håll avstånd till elledningar.
      </p>
      <p>
        Att arbeta på ett snöigt tak är riskfyllt även för den som är van. Gå inte upp om du saknar fallskydd eller inte vet hur
        det används. Råden från Arbetsmiljöverket, försäkringsbolagen och Villaägarna är i korthet:
      </p>
      <ul>
        <li><strong>Aldrig ensam.</strong> Arbetsmiljöverket rekommenderar yrkesfolk att vara två på taket, och ofta minst en vakt
          på marken.</li>
        <li><strong>Säkerhetssele och lina</strong>, inte midjebälte. Linan ska vara fäst i en fast förankring rakt ovanför dig
          och så kort att du inte kan nå takkanten.</li>
        <li><strong>Hjälm och skor med bra grepp.</strong></li>
        <li><strong>Spärra av marken nedanför.</strong> Snö som glider av kan landa längre ut från huset än man tror.</li>
        <li><strong>Märk ut takfönster</strong> som är täckta av snö, så att ingen trampar igenom.</li>
        <li><strong>Skotta i lager och jämnt</strong> över hela taket. Om du tömmer ena halvan först blir lasten sned, vilket kan
          skada konstruktionen.</li>
        <li><strong>Lämna 10–20 centimeter snö</strong> och använd plastskyffel, så skonar du taket.</li>
        <li><strong>Lägg inte snön mot husväggen.</strong> Den kan ge vatten i huset när den smälter.</li>
      </ul>
      <p>
        Om ett tak måste skottas bör det ske efter en skottningsplan, enligt Boverket. Den kan visa var taket är starkt och svagt, och är
        särskilt viktig på stora tak. Anlitar du ett
        företag: fråga om deras ansvarsförsäkring omfattar snöskottning på tak.
      </p>

      <h2>Vem ansvarar för snö och istappar på taket?</h2>
      <p>
        Det gör fastighetsägaren. Enligt ordningslagen ska snö och is som kan rasa ner och skada någon på offentlig plats,
        till exempel en trottoar, tas bort från tak och rännor utan oskäligt dröjsmål. Ansvaret kan också ligga på den som har
        tagit över det genom avtal. I en bostadsrättsförening är det normalt föreningen som äger huset.
      </p>
      <p>
        Spärra av under taket direkt om du ser istappar eller snö som hänger ut, och använd en annan ingång om det går.
        Slå inte hårt på isen, eftersom taket kan skadas. Stora istappar kan också vara ett tecken på att värme läcker ut
        genom taket.
      </p>

      <h2>Gäller försäkringen om taket rasar av snö?</h2>
      <p>
        Ofta, men bara för bostadshuset. Om den bärande konstruktionen i bostadshusets tak bryter samman av snötryck täcks det
        som regel av villaförsäkringen, enligt Konsumenternas Försäkringsbyrå. Skador på tak över altaner och uterum, och på
        andra byggnader, ersätts däremot inte.
      </p>
      <p>
        Ersättningen kan bli lägre eller utebli om du inte har försökt förebygga skadan. Fotografera snön och skadorna från en
        säker plats och anmäl till bolaget så snart du kan.
      </p>

      <h2>Förbered dig innan snön kommer</h2>
      <ul>
        <li>Läs villkoren om snötryck i din försäkring.</li>
        <li>Ta reda på vilket företag du kan ringa. Det kan bli kö när det snöar mycket.</li>
        <li>Låt en fackman se över snörasskydd och förankringspunkter på taket.</li>
        <li>Kom överens med grannar om att hålla koll på varandras hus vid resor.</li>
      </ul>
      <p>
        Kraftigt snöfall kan också ge strömavbrott och stängda vägar. Läs vidare om hur du{" "}
        <Link href="/guider/snooveder-hemma">klarar ett snöoväder hemma</Link>, och titta till{" "}
        <Link href="/guider/beredskap-i-fritidshuset">fritidshuset</Link> om det står tomt under vintern.
      </p>

      <Faq
        items={[
          {
            q: "Måste man skotta taket på en villa?",
            a: "Oftast inte. Ett rätt byggt och underhållet tak ska klara snön, enligt Boverket. Men försäkringsvillkoren kan kräva att du skottar om snömängden blir stor, och snö eller is som kan falla på en offentlig plats måste tas bort.",
          },
          {
            q: "Hur mycket snö ska man lämna kvar på taket?",
            a: "Lämna 10–20 centimeter, enligt försäkringsbolagen Folksam och If. Då minskar risken att skyffeln skadar papp, plåt eller takpannor.",
          },
          {
            q: "Kan man ta bort snö från taket från marken?",
            a: "Ja, på låga tak. Använd en snöhyvel eller kratta med långt skaft, stå vid sidan av där snön faller och håll avstånd till elledningar. Försök inte nå högre än du kan göra stadigt från marken.",
          },
        ]}
      />
    </>
  );
}
