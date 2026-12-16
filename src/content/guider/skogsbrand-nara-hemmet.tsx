import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Gräs- och skogsbrand", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/extremvader-och-naturolyckor/gras--och-skogsbrand/gras-och-skogsbrand/" },
  { name: "Myndigheten för civilt försvar: Skydda ditt hus mot vegetationsbrand", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-skog-mark-och-tradgard/skydda-ditt-hus-mot-vegetationsbrand/" },
  { name: "Myndigheten för civilt försvar: Om du behöver utrymma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/om-du-behover-utrymma-eller-evakuera/" },
  { name: "Myndigheten för civilt försvar: Säkerhet vid eldning i skog och mark", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-skog-mark-och-tradgard/sakerhet-vid-eldning-i-skog-och-mark/" },
  { name: "Myndigheten för civilt försvar: Risker efter skogsbrand", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-skog-mark-och-tradgard/risker-efter-skogsbrand/" },
  { name: "Myndigheten för civilt försvar: Vad är VMA och hur går en varning till?", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/viktigt-meddelande-till-allmanheten-vma-och-andra-varningar/vad-ar-vma-och-hur-gar-en-varning-till/" },
  { name: "1177: Frågor och svar vid skogsbrand", url: "https://www.1177.se/olyckor--skador/akuta-rad---forsta-hjalpen/fragor-och-svar-vid-skogsbrand/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Att förbereda sig för skogsbrand nära hemmet handlar om att göra tomten svårare för elden att ta sig
        fram över, att ha vatten och en utrymningsplan redo och att veta hur du får besked om du behöver lämna
        bostaden.</strong> Enligt Myndigheten för civilt försvar antänds omkring 30 hus varje år i svenska bränder i gräs
        och skog. De flesta av de bränderna är små och börjar på våren, när eldning av trädgårdsavfall eller fjolårsgräs
        går snett. Mycket av skyddet kan du alltså ordna själv, i lugn och ro, långt innan det brinner.
      </p>

      <h2>Så skyddar du huset mot gräs- och skogsbrand</h2>
      <p>
        De flesta hus som tar eld i svenska vegetationsbränder gör det via torrt gräs som leder elden ända fram till
        väggen. Glöd och gnistor som följer med vinden, så kallade flygbränder, kan också tända på huset. Myndigheten för
        civilt försvar och krisinformation.se ger de här råden:
      </p>
      <Callout title="Checklista för tomten" tone="straw">
        <ul>
          <li>Håll gräset kort runt alla byggnader, även uthus – särskilt på våren innan det nya gräset har kommit.</li>
          <li>Förvara ved, sopkärl, trädgårdsmöbler och annat brännbart på säkert avstånd från fasaden.</li>
          <li>Plantera inte barrträd som tuja, cypress, gran och en intill huset. De är mycket eldfängda. Klipp bort de nedersta grenarna på befintliga träd.</li>
          <li>Behåll lövträd runt tomten. De brinner sämre och kan skydda mot flygbränder.</li>
          <li>Rensa hängrännorna och se till att det finns nät i ventilationsgallren.</li>
          <li>Ha tillgång till vatten vid huset, till exempel en vattenslang eller en fylld tunna.</li>
          <li>Gör en utrymningsplan och tänk igenom alternativa vägar till och från huset.</li>
        </ul>
      </Callout>
      <p>
        Bor du i villa nära skog eller i ett <Link href="/guider/beredskap-i-fritidshuset">fritidshus på
        landet</Link> är det klokt att gå igenom listan varje vår. Ved som ligger staplad mot husväggen är ett vanligt
        exempel på något som är lätt att flytta – läs mer om förvaring i guiden om{" "}
        <Link href="/guider/ved-for-en-vecka">ved för en vecka</Link>.
      </p>

      <h2>Håll koll på brandrisken och eldningsförbud</h2>
      <p>
        Brandrisken kan vara hög även när det inte är eldningsförbud. Följ den i appen Brandrisk Ute eller i SMHI:s
        brandriskprognoser. Eldningsförbud beslutas av kommunen eller länsstyrelsen, och det är ditt eget ansvar att ta
        reda på vad som gäller där du är. På krisinformation.se finns en karta över aktuella eldningsförbud. Mer om
        torra somrar finns i guiden om <Link href="/guider/varmebolja-och-torka">värmebölja och torka</Link>.
      </p>

      <h2>Om du ser att det brinner</h2>
      <ol>
        <li>
          <strong>Ring 112</strong> och larma räddningstjänsten. Beskriv vad som har hänt och var. Med 112-appen kan
          du skicka din position.
        </li>
        <li><strong>Varna</strong> människor i närheten.</li>
        <li>
          <strong>Försök stoppa spridningen bara om det känns säkert.</strong> Krisinformation.se beskriver hur du kan
          använda en ruska av små granar, gärna blöt, för att trycka ner lågorna och sopa in brinnande material mot
          elden, och plocka bort ris och kvistar framför den. Din egen säkerhet går först – blir det för varmt eller rökigt,
          gå därifrån.
        </li>
      </ol>

      <h2>När branden närmar sig huset</h2>
      <p>Enligt krisinformation.se ska du som äger ett hus:</p>
      <ul>
        <li>stänga fönster, fönsterluckor, dörrar och takluckor</li>
        <li>fälla in markiser och plocka undan lättantändliga saker runt byggnaderna</li>
        <li>blöta ner marken runt huset och hålla den fuktig – det kräver mindre vatten än att släcka en brand</li>
        <li>förbereda en eventuell utrymning.</li>
      </ul>
      <p>
        Lyssna på din lokala P4-station, som är beredskapskanal, och följ krisinformation.se. Ett VMA (viktigt
        meddelande till allmänheten) sänds i radio och tv och kan komma direkt i mobilen via{" "}
        <Link href="/guider/se-alert">SE-Alert</Link>. Har du frågor om en pågående brand kan du ringa
        informationsnumret 113 13. Ring inte 112 för att få information – det numret är till för akut fara.
      </p>
      <Products ids={["vevradio"]} />

      <h2>Utrym rätt</h2>
      <p>
        Vid en brand är det räddningstjänsten som beslutar om utrymning. Följ alltid deras och andra myndigheters
        instruktioner. Vid en olycka kan man ofta flytta tillbaka efter några timmar eller någon dag, men det kan ta
        längre tid.
      </p>
      <p>
        Tänk igenom i förväg vad du vill ta med, och förvara viktiga papper där alla i familjen hittar dem. Myndigheten
        för civilt försvar nämner bland annat:
      </p>
      <ul>
        <li>mat och vatten för några dagar</li>
        <li>ID-handlingar, bankkort, kontanter och bank-ID</li>
        <li>nycklar</li>
        <li>mediciner, recept och hjälpmedel som glasögon och hörapparat</li>
        <li>batteri-, sol- eller vevradio med extra batterier</li>
        <li>mobil och laddare som även fungerar i bilen</li>
        <li>varma kläder, regnkläder och ombyte</li>
        <li>viktiga telefonnummer och försäkringsuppgifter på papper</li>
        <li>favoritsaker för barnen.</li>
      </ul>
      <p>
        Berätta för barn och äldre vad som händer, och hjälp den som inte kan packa själv. Stäng av gas, vatten och el,
        stäng fönstren och lås dörrarna när du går. En färdigpackad{" "}
        <Link href="/guider/krisvaska-packlista">krisväska</Link> och en{" "}
        <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link> med mötesplats gör det lättare att
        komma iväg snabbt. Glöm inte husdjuren – se guiden om{" "}
        <Link href="/guider/beredskap-for-husdjur">beredskap för husdjur</Link>. Läs också om{" "}
        <Link href="/fakta/utrymning">utrymning</Link> i faktabasen.
      </p>

      <h2>Rök från skogsbranden</h2>
      <p>
        Kommer det rök mot ditt område: stanna inomhus och håll fönster stängda. Enligt 1177 tar luften inte slut om du
        tätar bostaden, eftersom inget hem är helt lufttätt, men det kan bli varmt inne. Rök kan ge tillfälliga besvär
        som irriterade luftvägar.
      </p>
      <Callout title="När du ska söka vård" tone="brick">
        <p>
          Ring 112 direkt om du eller ditt barn får svårt att andas eller har andats in mycket rök. Ring 1177 för
          sjukvårdsrådgivning. Har du astma, KOL eller hjärtsjukdom: ta dina mediciner som vanligt och stanna inne. Barn
          under ett år har känsligare luftvägar och bör hållas inomhus.
        </p>
      </Callout>

      <h2>Efter branden</h2>
      <p>
        Även när lågorna är släckta kan det ta flera månader innan det är säkert att gå i skogen. Träd med skadade
        rötter kan falla av en vindpust, och glöd i marken kan blossa upp igen eller ha bildat håligheter som man kan
        trampa ner i. Följ avspärrningar och besked från myndigheter och markägare. Har du egen brunn bör du kontrollera
        dricksvattnet efter en skogsbrand – läs mer i guiden om{" "}
        <Link href="/guider/egen-brunn-vid-stromavbrott">egen brunn</Link>. Dricker du kommunalt vatten och det luktar
        eller smakar konstigt efter en brand: drick det inte och kontakta kommunens miljökontor.
      </p>

      <Faq
        items={[
          {
            q: "Vad gör jag om skogsbranden kommer nära mitt hus?",
            a: "Ring 112 om räddningstjänsten inte redan vet om branden. Stäng fönster, dörrar och takluckor, flytta brännbart material från fasaden, blöt ner marken runt huset och förbered dig på att utrymma. Följ räddningstjänstens besked och lyssna på P4.",
          },
          {
            q: "Vem bestämmer att man måste utrymma vid skogsbrand?",
            a: "Räddningstjänsten beslutar om utrymning vid en brand. Information kommer bland annat via VMA i radio, tv och mobilen, på krisinformation.se och genom informationsnumret 113 13.",
          },
          {
            q: "Är röken från en skogsbrand farlig?",
            a: "Rök kan irritera luftvägarna, och det är aldrig bra att andas in rök, men enligt 1177 är bestående skador inte troliga. Stanna inne med stängda fönster. Ring 112 vid andningssvårigheter och 1177 för råd.",
          },
        ]}
      />
    </>
  );
}
