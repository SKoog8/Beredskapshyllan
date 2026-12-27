import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Konsumenternas Försäkringsbyrå: Minska risken för skador på ditt fritidshus", url: "https://www.konsumenternas.se/forsakringar/boendeforsakringar/fritidshusforsakringar/skadeforebyggande-tips/" },
  { name: "Folksam: Stänga fritidshuset", url: "https://www.folksam.se/forsakringar/fritidshusforsakring/stanga-fritidshuset" },
  { name: "If: Så förbereder du fritidshuset inför vintern", url: "https://www.if.se/privat/forsakringar/fritidshusforsakring/vinterstanga-fritidshuset" },
  { name: "Elsäkerhetsverket: Kontrollera elanläggningen i ditt fritidshus", url: "https://www.elsakerhetsverket.se/privatpersoner/din-elanlaggning/kontrollera-din-elanlaggning/kontrollera-elanlaggningen-i-ditt-fritidshus/" },
  { name: "Livsmedelsverket: Förvaring av mat utomhus över vintern", url: "https://fragor.livsmedelsverket.se/org/livsmedelsverket/d/forvaring-av-mat-utomhus-over-vintern/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
  { name: "Folkhälsomyndigheten: Sjukdomsinformation om sorkfeber", url: "https://www.folkhalsomyndigheten.se/vara-amnesomraden/smittsamma-sjukdomar/smittsam-sjukdom/sjukdomsinformation-om-sorkfeber/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Att stänga ner sommarstugan inför vintern är framför allt att stänga av vattnet och tömma allt som kan
        frysa.</strong> Därefter väljer du om huset ska ha grundvärme eller stå kallt, drar ur elektronik, tar hand om
        maten och ordnar så att någon tittar till huset. Gör det innan den första riktiga kylan.
      </p>

      <h2>Hur stänger man av vattnet i sommarstugan?</h2>
      <p>
        Stäng huvudkranen, töm ledningarna och låt kranarna stå öppna. Följ tillverkarens anvisningar för beredare och
        pump. Ordningen nedan bygger på råd från Folksam, If och Konsumenternas Försäkringsbyrå:
      </p>
      <ol>
        <li>Stäng huvudkranen. Har du egen brunn: slå av strömmen till pumpen och töm pump och hydrofor.</li>
        <li>Stäng av strömmen till varmvattenberedaren innan du tömmer den.</li>
        <li>Öppna alla kranar och töm ledningarna vid lägsta punkten.</li>
        <li>Spola toaletten så att cisternen töms.</li>
        <li>Töm vattenlåsen i handfat, diskho, golvbrunn och toalett, eller fyll dem med frostskyddsvätska.</li>
        <li>Koppla loss trädgårdsslangen och töm utekranen.</li>
        <li>Töm kaffemaskin, vattenkokare och andra apparater med vatten i.</li>
      </ol>
      <p>
        Vatten kan bli kvar i låga delar av rören. If rekommenderar att ledningarna även blåses rena med kompressor om
        huset ska stå helt utan värme. Är du osäker, eller har huset vattenburen värme, ta hjälp av en vvs-firma.
      </p>

      <h2>Ska värmen vara på i stugan under vintern?</h2>
      <p>
        Det beror på huset och på din försäkring, men vattnet bör vara avstängt i båda fallen. Enligt Konsumenternas
        Försäkringsbyrå rekommenderar försäkringsbolagen en grundvärme på omkring 15 grader.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Val</th>
              <th>Tänk på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Grundvärme</td>
              <td>Stäng ändå huvudkranen. Några timmars strömavbrott kan enligt Folksam räcka för att ledningarna ska
                frysa. Lämna skåpdörrar öppna så att värmen kommer åt rören.</td>
            </tr>
            <tr>
              <td>Helt utan värme</td>
              <td>Alla ledningar och behållare måste tömmas. Enligt If finns risk för mögel om värmen stängs av helt i ett
                välisolerat hus.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Har du luftvärmepump: ta reda på vilken lägsta temperatur den klarar att hålla. Se också till att inget brännbart
        ligger mot elementen.
      </p>

      <Callout title="Läs villkoren innan du sänker värmen" tone="straw">
        <p>
          Har du inte följt försäkringens krav på aktsamhet kan ersättningen för en frysskada minskas med 25 procent,
          enligt Konsumenternas Försäkringsbyrå. Vid stor oaktsamhet kan den minskas mer eller utebli. Fråga ditt
          försäkringsbolag vad som gäller för ditt hus.
        </p>
      </Callout>

      <h2>Hur minskar du brandrisken när huset står tomt?</h2>
      <p>
        Dra ur kontakten till all elektronik som inte behöver vara på, och håll möss och råttor ute. Elsäkerhetsverket
        varnar för att gnagda elkablar är en brandfara, och att skadorna inte alltid syns eftersom de kan sitta inne i
        väggar, tak och golv.
      </p>
      <ul>
        <li>Stäng källarluckor och täta hål. En mus kan enligt If ta sig in genom en öppning på 6–8 millimeter.</li>
        <li>Täta inte ventilationen. Sätt metallnät över ventilerna i stället.</li>
        <li>Stapla inte ved intill huset, där möss kan gömma sig.</li>
        <li>Hittar du spår av gnagare: rådgör med ett elinstallationsföretag.</li>
        <li>Förvara gasol och brandfarliga vätskor oåtkomligt för barn och obehöriga. Läs mer om{" "}
          <Link href="/guider/forvara-bensin-hemma">reglerna för bränsle hemma</Link>.</li>
      </ul>
      <p>
        Kontrollera också att <Link href="/guider/brandskyddskontroll">brandskyddskontrollen</Link> av eldstaden är
        gjord, så att du kan elda när du kommer tillbaka.
      </p>

      <h2>Vilken mat kan stå kvar i en kall stuga?</h2>
      <p>
        Lämna helst ingen mat som kan frysa sönder eller locka till sig möss. Livsmedelsverket skriver att konserver kan
        frysa vid minusgrader så att burkar och förpackningar går sönder, och att torrvaror som pasta och flingor är
        populära hos möss.
      </p>
      <p>
        Töm kyl och frys, stäng av dem och ta med maten hem. Är stugan en del av din beredskap kan du ta hem det som är
        frostkänsligt och fylla på igen till våren. Mer om det finns i guiden{" "}
        <Link href="/guider/beredskap-i-fritidshuset">beredskap i fritidshuset</Link>.
      </p>

      <h2>Checklista innan du låser dörren</h2>
      <ul>
        <li>Rensa hängrännor och stuprör, och se efter skador på taket.</li>
        <li>Ta in eller förankra utemöbler och annat löst. Se{" "}
          <Link href="/guider/forbered-huset-for-storm">förbered huset för storm</Link>.</li>
        <li>Ta med värdesaker och lås in stegar och verktyg.</li>
        <li>Öppna innerdörrar, skåp och lådor för att minska risken för fukt och mögel.</li>
        <li>Skriv upp vad du har stängt av och tömt. Då blir det enklare att öppna i vår.</li>
        <li>Be en granne titta till huset, särskilt efter storm, kraftigt snöfall och sträng kyla.</li>
      </ul>

      <h2>Vad gör du när du öppnar stugan igen?</h2>
      <p>
        Värm upp huset långsamt och stäng alla kranar innan du släpper på vattnet. Leta efter läckor, och testa
        jordfelsbrytaren. Misstänker du att ett rör har frusit finns råd i guiden{" "}
        <Link href="/guider/frusna-vattenror">frusna vattenrör</Link>.
      </p>
      <p>
        Finns det spillning från gnagare ska du inte dammsuga eller torrsopa. Sorkfeber smittar framför allt genom damm
        från sorkars urin och avföring. Folkhälsomyndigheten råder dig att spreja med disk- eller desinfektionsmedel,
        torka med en blöt engångstrasa, använda handskar och tvätta händerna efteråt. Får du hög feber veckorna efter
        städningen: ring 1177 för råd.
      </p>

      <Faq
        items={[
          {
            q: "När ska man stänga av vattnet i sommarstugan?",
            a: "Innan det blir minusgrader, eller redan när du lämnar huset för säsongen. Stäng huvudkranen varje gång du åker under den kalla delen av året, även om värmen är på.",
          },
          {
            q: "Hur varmt ska det vara i ett tomt fritidshus på vintern?",
            a: "Försäkringsbolagen rekommenderar omkring 15 grader, enligt Konsumenternas Försäkringsbyrå. Ska huset vara kallare behöver vattnet vara avstängt och ledningar, beredare och pumpar tömda. Kontrollera villkoren i din försäkring.",
          },
          {
            q: "Räcker det att stänga huvudkranen?",
            a: "Nej, inte om huset kan bli kallt. Vatten som står kvar i rör, varmvattenberedare, toalett och vattenlås kan fortfarande frysa och spräcka dem. Töm därför systemet och frostskydda vattenlåsen.",
          },
        ]}
      />
    </>
  );
}
