import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "The New Yorker (2016): Sam Altman’s Manifest Destiny", url: "https://www.newyorker.com/magazine/2016/10/10/sam-altmans-manifest-destiny" },
  { name: "Vanity Fair (2026): intervju med Sam Altman, del 1", url: "https://www.vanityfair.com/story/sam-altman-exclusive-interview-part-1" },
  { name: "Fortune (23 december 2026): Sam Altmans ranch och reservkraft", url: "https://fortune.com/2026/12/23/sam-altman-napa-valley-ranch-bunker-openai/" },
  { name: "The Next Web (28 december 2026): om New York Times granskning", url: "https://thenextweb.com/news/sam-altman-napa-ranch-prepper-compound" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
  { name: "Strålsäkerhetsmyndigheten: Jodtabletter", url: "https://www.stralsakerhetsmyndigheten.se/omraden/krisberedskap-och-civilt-forsvar/beredskap-vid-olyckor/skyddsatgarder-vid-en-karnkraftsolycka/jodtabletter/" },
  { name: "1177: Frågor och svar om antibiotika", url: "https://www.1177.se/Stockholm/undersokning-behandling/behandling-med-lakemedel/om-lakemedel/fragor-och-svar-om-antibiotika/" },
  { name: "Polisen: Vapen – regler och tillstånd", url: "https://polisen.se/tjanster-tillstand/vapen-regler-och-tillstand/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Sam Altmans beredskapslager består, enligt honom själv 2016, av vapen, guld, kaliumjodid, antibiotika,
        batterier, vatten och gasmasker.</strong> Altman är vd för OpenAI, företaget bakom ChatGPT, och listan har fått
        nytt liv sedan medier i december 2026 granskat bygglov för hans ranch i Kalifornien. Här är vad som är känt, och
        vad på listan som är vettigt i ett svenskt hem.
      </p>

      <h2>Vad har Sam Altman i sitt beredskapslager?</h2>
      <p>
        Uppgiften kommer från ett porträtt i The New Yorker i oktober 2016. Altman berättade då att han ägnade sig åt att
        förbereda sig för överlevnad och räknade upp vapen, guld, kaliumjodid, antibiotika, batterier, vatten, gasmasker
        från den israeliska försvarsmakten och ett stort markområde i Big Sur som han kunde flyga till.
      </p>
      <p>
        Listan är alltså tio år gammal. Vad han har hemma i dag är inte känt. I Vanity Fair 2026 beskrev han sig som
        intresserad av överlevnad och sa att familjen kan klara sig på ranchen utan elnätet. Han berättade också att han
        hade munskydd, konserver och vattenreningstabletter hemma redan när pandemin kom.
      </p>

      <h2>Har Sam Altman en bunker?</h2>
      <p>
        Själv säger han nej. Enligt Fortune har han berättat att han har förstärkta källare i betong, men inget han skulle
        kalla en bunker. Bygglov som amerikanska medier har gått igenom visar bland annat solceller, reservgeneratorer
        och gasollager på ranchen. OpenAI säger att det är spekulation att koppla bygget till en AI-katastrof, och pekar på
        att Altmans hem attackerades i april 2026.
      </p>

      <h2>Beror förberedelserna på AI?</h2>
      <p>
        Inte enligt Altman själv, som i en intervju 2025 svarade att det inte var på grund av AI utan pekade på krig i
        omvärlden. 2016 nämnde han däremot AI som ett av flera scenarier, vid sidan av ett konstgjort virus och
        kärnvapenkrig. Till Time sa han 2023 att ingen bunker skulle hjälpa om avancerad AI gick riktigt fel.
      </p>
      <p>
        Vad svenska myndigheter säger om riskerna läser du i guiden{" "}
        <Link href="/guider/ai-hotet-och-hemberedskap">AI-hotet och din hemberedskap</Link>.
      </p>

      <h2>Vad på listan behövs i ett svenskt hem?</h2>
      <p>
        Vatten och batterier. De finns på checklistan från Myndigheten för civilt försvar (MCF). Resten gör det inte, och
        en del kan till och med vara olämpligt att skaffa på egen hand.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>På Altmans lista</th><th>I ett svenskt hem</th></tr>
          </thead>
          <tbody>
            <tr><td>Vatten</td><td>Ja. Räkna ut mängden i <Link href="/kalkylator">kalkylatorn</Link>.</td></tr>
            <tr><td>Batterier</td><td>Ja, till radio, ficklampa och pannlampa. Ha även en laddad powerbank.</td></tr>
            <tr><td>Kaliumjodid</td><td>Bara på uppmaning av länsstyrelsen. I beredskapszonerna runt kärnkraftverken delas <Link href="/guider/jodtabletter">jodtabletter</Link> ut i förväg.</td></tr>
            <tr><td>Antibiotika</td><td>Nej. Ta aldrig antibiotika utan att vården har bedömt dig.</td></tr>
            <tr><td>Guld</td><td>Finns inte på MCF:s lista. Ha <Link href="/guider/kontanter-hemma">kontanter</Link> i små valörer och flera sätt att betala.</td></tr>
            <tr><td>Gasmasker</td><td>Finns inte på MCF:s lista. Vid giftig rök är rådet att gå in, stänga fönster och ventilation och lyssna på P4.</td></tr>
            <tr><td>Vapen</td><td>Finns inte på MCF:s lista. Skjutvapen kräver tillstånd från polisen.</td></tr>
          </tbody>
        </table>
      </div>

      <Callout title="Mediciner du redan använder" tone="straw">
        <p>
          Det råd som gäller mediciner i Sverige är ett annat: behandlas du under längre tid med receptbelagd medicin är
          det bra att ha så det räcker för en månad hemma, enligt Socialstyrelsens rekommendation. Fråga vården eller
          apoteket om du är osäker. Läs mer om <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
        </p>
      </Callout>

      <h2>Vad saknas på listan?</h2>
      <p>
        Det mest vardagliga. MCF:s checklista tar också upp det här:
      </p>
      <ul>
        <li>mat som inte behöver kylas och som går att äta direkt</li>
        <li>en <Link href="/guider/valj-vevradio">radio</Link> som går på batterier, vev eller solceller</li>
        <li>sovsäckar, filtar och varma kläder</li>
        <li>stormkök och bränsle, som helst används utomhus</li>
        <li>hygienartiklar och husapotek</li>
        <li>en lista på papper med viktiga telefonnummer.</li>
      </ul>
      <p>
        MCF råder dig också att lära känna dina grannar, så att ni kan samarbeta och dela på det som är dyrt. Det kostar
        ingenting. Så kommer ni i gång: <Link href="/guider/grannsamarbete-i-kris">grannsamarbete i kris</Link>.
      </p>

      <h2>Vad kan man lära sig av Altman?</h2>
      <p>
        Att lite förberedelse räcker långt. Till Vanity Fair sa han att vi förbereder oss för dåligt för ovanliga händelser
        som pandemin, och att det kunde vara värt en liten del av ens tid. Det går bra ihop med det svenska rådet att klara
        en vecka hemma, och det kräver varken ranch eller miljoner. Börja med{" "}
        <Link href="/checklista">checklistan</Link> eller läs om{" "}
        <Link href="/guider/hemberedskap-pa-budget">hemberedskap på budget</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Är Sam Altman prepper?",
            a: "Han sa 2016 till The New Yorker att han förbereder sig för överlevnad, och beskrev 2026 i Vanity Fair att han har ett sådant tankesätt. Han säger samtidigt att han inte har något han skulle kalla en bunker.",
          },
          {
            q: "Vad fanns på Sam Altmans lista?",
            a: "Vapen, guld, kaliumjodid, antibiotika, batterier, vatten, gasmasker och ett markområde i Big Sur i Kalifornien. Uppgiften är från 2016.",
          },
          {
            q: "Behöver jag en gasmask eller jodtabletter hemma?",
            a: "Gasmask finns inte på Myndigheten för civilt försvars checklista. Jodtabletter ska bara tas på uppmaning av länsstyrelsen, som delar ut dem i beredskapszonerna runt kärnkraftverken.",
          },
        ]}
      />
    </>
  );
}
