import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "1177: Influensa", url: "https://www.1177.se/sjukdomar--besvar/infektioner/forkylning-och-influensa/influensa/" },
  { name: "1177: Minska risken för smitta i vinter", url: "https://www.1177.se/aktuellt/minska-risken-att-bli-sjuk-i-vinter/" },
  { name: "Folkhälsomyndigheten: Skydda dig själv och andra mot vinterns smittor", url: "https://www.folkhalsomyndigheten.se/vara-amnesomraden/sjukdomsutbrott/skydda-dig-sjalv-och-andra-mot-vinterns-smittor/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>De flesta som får influensa behöver inte söka vård – du vilar, dricker mer än vanligt och stannar hemma
        tills du mår bättre.</strong> Just nu sprids influensa, covid-19 och vinterkräksjuka, enligt
        Folkhälsomyndigheten. Det är också då hemberedskapen gör nytta i vardagen: när hela hushållet ligger sjukt
        samtidigt vill ingen behöva gå till affären.
      </p>

      <h2>Symtom på influensa</h2>
      <p>
        Symtomen kommer snabbt: ont i huvudet, halsen och kroppen, och en känsla av att vara mycket sjuk, matt och frusen.
        Nästan alla hostar, och en del får feber upp till 40 grader i en vecka. Tröttheten och hostan kan sitta kvar
        ytterligare en till två veckor. Små barn kan också må illa, kräkas eller få diarré.
      </p>
      <p>
        Det tar en till tre dagar från smitta till symtom, och du kan smitta redan innan du märker något. De flesta
        smittar inte längre när febern gått ner, ofta efter ungefär en vecka.
      </p>

      <h2>Vad kan jag göra själv?</h2>
      <ul>
        <li>Växla mellan vila och att röra på dig så fort du orkar.</li>
        <li>Drick mer än vanligt, särskilt vid feber eller hosta, så att du inte får vätskebrist. Försök äta.</li>
        <li>Ligg med huvudet högt – lägg en kudde under madrassen.</li>
        <li>Avsvällande nässprej kan hjälpa, men använd den inte mer än tio dagar i följd.</li>
        <li>Något varmt eller kallt att dricka, eller sockerfria halstabletter, kan lindra halsen.</li>
        <li>Undvik rök – hostan blir värre.</li>
      </ul>
      <p>
        Barn kan gå tillbaka till förskola och skola när de orkar en hel dag i gruppen och har varit feberfria i ett dygn
        utan febernedsättande läkemedel.
      </p>

      <h2>När ska man söka vård för influensa?</h2>
      <p>Kontakta vårdcentral eller jouröppen mottagning om:</p>
      <ul>
        <li>du känner dig mycket sjuk</li>
        <li>febern inte går ner efter fyra dygn</li>
        <li>febern har gått ner och börjar stiga igen</li>
        <li>du har symtom och en ökad risk att bli allvarligt sjuk – även om du är vaccinerad.</li>
      </ul>
      <Callout title="Om det är bråttom" tone="brick">
        <p>
          Kontakta genast vårdcentral eller jouröppen mottagning om du plötsligt blir mycket sämre eller får svårt att
          andas även när du vilar. Är det stängt söker du vård på en akutmottagning. Vid livshotande tillstånd ringer du
          112. Är du osäker får du råd dygnet runt på 1177.
        </p>
      </Callout>

      <h2>Så minskar du smittan i hushållet</h2>
      <ul>
        <li>Tvätta händerna med tvål och vatten i cirka 30 sekunder. Handsprit skyddar inte lika bra mot magsjuka.</li>
        <li>Använd egen handduk eller pappershanddukar när någon är sjuk.</li>
        <li>Hosta och nys i armvecket eller i en pappersnäsduk som du slänger.</li>
        <li>Vänta med att träffa personer som är ungefär 65 år eller äldre, har en sjukdom som ökar risken eller är
          yngre än sex månader – även om du bara har lätta symtom.</li>
      </ul>
      <p>
        Folkhälsomyndigheten rekommenderar personer i riskgrupper att vaccinera sig mot influensa och covid-19, och det
        går bra att ta båda samtidigt. Vaccinationen är gratis för dem som rekommenderas den.
      </p>

      <h2>Ha hemma inför vintern</h2>
      <p>
        Det mesta som hjälper vid influensa finns redan i en bra hemberedskap: febernedsättande läkemedel, termometer,
        nässprej, något lätt att äta och mycket att dricka, och mat för några dagar så att ingen sjuk behöver gå och
        handla. Se guiderna om <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link> och{" "}
        <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>. Viktiga nummer hittar du i{" "}
        <Link href="/guider/viktiga-telefonnummer">viktiga telefonnummer i kris</Link>.
      </p>
      <Products ids={["febertermometer"]} />

      <Faq
        items={[
          {
            q: "Hur länge smittar influensa?",
            a: "Du kan smitta en till tre dagar innan du får symtom och är mest smittsam när du känner dig som sjukast. De flesta smittar inte längre när febern har gått ner, ofta efter ungefär en vecka.",
          },
          {
            q: "När ska man söka vård för influensa?",
            a: "Kontakta vårdcentral eller jouröppen mottagning om du känner dig mycket sjuk, har feber efter fyra dygn, om febern kommer tillbaka eller om du har ökad risk att bli allvarligt sjuk. Sök vård genast om du blir plötsligt mycket sämre eller får svårt att andas i vila.",
          },
          {
            q: "Hjälper handsprit mot vinterkräksjuka?",
            a: "Inte tillräckligt. Mot vinterkräksjuka är det extra viktigt att tvätta händerna noggrant med tvål och vatten.",
          },
        ]}
      />
    </>
  );
}
