import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Pliktguiden (Plikt- och prövningsverket): Om mönstringsunderlaget", url: "https://pliktguiden.pliktverket.se/monstring/monstringsunderlaget/om-monstringsunderlaget" },
  { name: "Pliktguiden: Vilka behöver inte svara?", url: "https://pliktguiden.pliktverket.se/monstring/monstringsunderlaget/vilka-behover-inte-svara" },
  { name: "Pliktguiden: Inför mönstringen", url: "https://pliktguiden.pliktverket.se/monstring/infor-monstringen" },
  { name: "Pliktguiden: Testerna på mönstringen", url: "https://pliktguiden.pliktverket.se/monstring/sa-gar-monstringen-till/testerna-pa-monstringen" },
  { name: "Pliktguiden: Packlista inför mönstringen", url: "https://pliktguiden.pliktverket.se/monstring/infor-monstringen/packlista" },
  { name: "Pliktguiden: Efter mönstringen", url: "https://pliktguiden.pliktverket.se/monstring/efter-monstringen" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Mönstringsunderlaget är ett frågeformulär på webben med cirka 40 frågor som du är skyldig att svara på i
        början av det år du fyller 18.</strong> Breven med inloggningsuppgifter skickas ut av Plikt- och prövningsverket
        mellan januari och februari. Svaren avgör om du kallas till mönstring – en till två dagars tester som är det
        första steget mot värnplikt eller civilplikt.
      </p>

      <h2>Vad är mönstringsunderlaget?</h2>
      <p>
        Alla svenska medborgare som är folkbokförda i Sverige får ett brev det år de fyller 18. Det tar ungefär en kvart
        att svara, och du har två veckor på dig. Frågorna är indelade i fem avsnitt: min hälsa, min fysik, min skoltid,
        min personlighet och min inställning. De flesta handlar om hälsan.
      </p>
      <Callout title="Du måste svara" tone="brick">
        <p>
          Den som inte svarar kan få betala vite, alltså en summa pengar som bestäms i varje fall. Den som medvetet lämnar
          felaktiga uppgifter kan dömas till böter.
        </p>
      </Callout>

      <h2>Vilka behöver inte svara?</h2>
      <p>Du får inget brev om du till exempel:</p>
      <ul>
        <li>är svensk medborgare men folkbokförd utomlands</li>
        <li>är intagen för psykiatrisk tvångsvård, rättspsykiatrisk vård, sluten ungdomsvård eller på särskilt ungdomshem</li>
        <li>har fått assistansersättning eller bilstöd, eller dina föräldrar har fått vårdbidrag eller omvårdnadsbidrag</li>
        <li>har beviljats en LSS-insats från kommunen.</li>
      </ul>

      <h2>Kallelsen till mönstring</h2>
      <p>
        Bara ett begränsat antal kallas. Kallelsen kommer ungefär två månader före din mönstringstid, och eftersom
        mönstringsperioden pågår från maj till april kan den komma så sent som i februari året efter. Du måste bekräfta
        kallelsen på minsida.pliktverket.se. Uteblir du utan giltigt skäl kan du anmälas för brott mot
        totalförsvarsplikten och dömas till böter.
      </p>

      <h2>Hur går mönstringen till?</h2>
      <p>
        Mönstringen tar en till två dagar, vanligtvis cirka åtta timmar per dag, och görs i Stockholm, Göteborg, Malmö
        eller Umeå. Mobil och smartklocka låses in hela dagen. Klarar du inte ett moment kan mönstringen avbrytas.
      </p>
      <ol>
        <li><strong>I-provet</strong> – ett teoretiskt prov om ordförståelse, logiskt tänkande och rumsuppfattning.</li>
        <li><strong>Förundersökning</strong> av sjuksköterska, EKG, puls och blodtryck.</li>
        <li><strong>Syn, hörsel och färgseende.</strong></li>
        <li><strong>Styrketest</strong> i en maskin som mäter styrkan i ben, bål, rygg och skuldror.</li>
        <li><strong>Cykeltest</strong> där belastningen ökar tills du inte orkar längre.</li>
        <li><strong>Läkarbedömning</strong> och <strong>psykologintervju</strong>.</li>
        <li><strong>Inskrivningssamtal</strong>, där du kan lämna önskemål om utbildning.</li>
      </ol>
      <p>
        Plikt- och prövningsverket råder dig att träna allsidigt, både kondition och styrka, och att vara utvilad och ha
        ätit ordentligt.
      </p>

      <h2>Packlista</h2>
      <ul>
        <li>giltig svensk id-handling (provisoriskt pass räknas inte)</li>
        <li>ifylld och utskriven hälsodeklaration</li>
        <li>utskriven lista över uthämtade läkemedel de senaste fem åren från Läkemedelskollen – även om den är tom</li>
        <li>träningskläder, gympaskor och handduk</li>
        <li>glasögon eller linser och synrecept från optiker</li>
        <li>intyg eller journalkopia om du har en sjukdom eller skada</li>
        <li>kontaktuppgifter till en referensperson för säkerhetsprövningen, gärna en lärare eller mentor</li>
        <li>en bok – det kan bli långa väntetider.</li>
      </ul>

      <h2>Efter mönstringen</h2>
      <p>
        Innan du åker hem får du ett preliminärt besked. Senast fyra månader efter mönstringen kommer beslutet om du
        skrivs in till grundutbildning med värnplikt eller civilplikt. Du kan begära ändrad inskrivning eller överklaga,
        och den som inte skrivs in hamnar i utbildningsreserven. Kan du inte använda vapen mot någon annan kan du ansöka
        om vapenfri tjänst. Läs mer i guiden om{" "}
        <Link href="/guider/civilplikt-och-krigsplacering">civilplikt och krigsplacering</Link>.
      </p>
      <p>
        Blir du inte kallad kan du själv ansöka om prövning till värnplikt efter att du fyllt 18, eller engagera dig i
        någon av de <Link href="/guider/frivilliga-forsvarsorganisationer">frivilliga försvarsorganisationerna</Link>.
        Plikten gäller fram till 70 års ålder – se <Link href="/fakta/totalforsvarsplikt">totalförsvarsplikt</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Måste man svara på mönstringsunderlaget?",
            a: "Ja. Svenska medborgare som är folkbokförda i Sverige är skyldiga att svara det år de fyller 18. Den som inte svarar kan få betala vite, och den som medvetet lämnar fel uppgifter kan dömas till böter.",
          },
          {
            q: "När kommer mönstringsunderlaget?",
            a: "Breven med inloggningsuppgifter skickas ut i omgångar mellan januari och februari varje år. Du har två veckor på dig att svara, och det tar ungefär en kvart.",
          },
          {
            q: "Hur lång tid tar mönstringen?",
            a: "En till två dagar. En mönstringsdag tar vanligtvis cirka åtta timmar, och den som bor långt bort kan övernatta i Plikt- och prövningsverkets lokaler.",
          },
        ]}
      />
    </>
  );
}
