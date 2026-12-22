import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Myndigheten för civilt försvar: Engagera dig i en frivillig försvarsorganisation", url: "https://www.mcf.se/sv/rad-till-privatpersoner/engagera-dig/engagera-dig-i-en-frivillig-forsvarsorganisation---du-behovs/" },
  { name: "Myndigheten för civilt försvar: Grannsamarbete i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/engagera-dig/grannsamarbete-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>De frivilliga försvarsorganisationerna är 18 ideella organisationer som har en utpekad roll i
        totalförsvaret: de utbildar och övar sina medlemmar för att kunna förstärka samhället vid kriser, höjd beredskap
        och krig.</strong> Som medlem kan du få utbildning och ibland ett avtal om att göra en insats för en myndighet
        eller kommun. Här är listan och hur du kommer igång.
      </p>

      <h2>Vad gör en frivillig försvarsorganisation?</h2>
      <p>
        Organisationerna kallas ofta FFO. Myndigheten för civilt försvar (MCF) beskriver dem som organisationer med bred
        kunskap inom till exempel logistik, samband, djursmitta, flyg samt samverkan och ledning. Genom en FFO kan du få
        utbildning som leder till avtal med offentliga aktörer – du får då en bestämd uppgift om något händer.
      </p>

      <h2>Alla 18 frivilliga försvarsorganisationer</h2>
      <p>MCF listar de här organisationerna:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Förkortning</th>
              <th>Organisation</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Bilkåren</td><td>Sveriges Bilkårers Riksförbund</td></tr>
            <tr><td>FAK</td><td>Frivilliga automobilkåren</td></tr>
            <tr><td>FFK</td><td>Frivilliga flygkåren</td></tr>
            <tr><td>FMCK</td><td>Frivilliga motorcykelkåren</td></tr>
            <tr><td>FPF</td><td>Försvarets personaltjänstförbund</td></tr>
            <tr><td>FRO</td><td>Frivilliga radioorganisationen</td></tr>
            <tr><td>FVRF</td><td>Flygvapenfrivilliga</td></tr>
            <tr><td>IIR</td><td>Insatsingenjörerna</td></tr>
            <tr><td>SBK</td><td>Svenska brukshundsklubben</td></tr>
            <tr><td>SBS</td><td>Svenska Blå Stjärnan</td></tr>
            <tr><td>SCF</td><td>Civilförsvarsförbundet</td></tr>
            <tr><td>SFF</td><td>Svenska Fallskärmsförbundet</td></tr>
            <tr><td>SLK</td><td>Riksförbundet Sveriges Lottakårer</td></tr>
            <tr><td>SPSF</td><td>Svenska Pistolskytteförbundet</td></tr>
            <tr><td>SRK</td><td>Svenska röda korset</td></tr>
            <tr><td>Försvarsutbildarna</td><td>Svenska försvarsutbildningsförbundet</td></tr>
            <tr><td>SVK RF</td><td>Sjövärnskårernas riksförbund</td></tr>
            <tr><td>SvSF</td><td>Svenska Skyttesportsförbundet</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Välj gärna efter vad du redan kan eller tycker om: kör du gärna bil, sysslar med radio, har hund eller vill lära
        dig hemberedskap och första hjälpen finns det en organisation som passar. Läs på organisationernas egna
        webbplatser vilka utbildningar de har nära dig.
      </p>

      <h2>Frivilliga resursgruppen i din kommun</h2>
      <p>
        I många kommuner finns en Frivillig resursgrupp, FRG. Där samlas medlemmar från flera frivilliga
        försvarsorganisationer för att kunna hjälpa till lokalt vid en kris, höjd beredskap eller krig. Det kan vara ett
        bra sätt att göra nytta där du bor. Du anmäler intresse via Frivilliga Resursgruppens webbplats.
      </p>

      <h2>Hemvärnet är något annat</h2>
      <p>
        <Link href="/fakta/hemvarnet">Hemvärnet</Link> är inte en frivillig försvarsorganisation utan en del av
        Försvarsmakten, med frivilliga soldater. Dit söker du via Försvarsmakten.
      </p>

      <h2>Andra sätt att engagera sig</h2>
      <ul>
        <li>
          <strong>Andra ideella organisationer.</strong> Många föreningar arbetar med beredskap. Du kan göra en ideell
          insats genom dem, men du kan inte fullgöra din totalförsvarsplikt på det sättet.
        </li>
        <li>
          <strong>MCF:s resursbas.</strong> MCF söker löpande insatspersonal inom olika kompetensområden, men tar inte
          emot spontana ansökningar till pågående insatser.
        </li>
        <li>
          <strong>Dina grannar.</strong> MCF lyfter grannsamarbete som en viktig del av det civila försvaret. Se guiden om{" "}
          <Link href="/guider/beredskap-i-bostadsrattsforeningen">beredskap i bostadsrättsföreningen</Link>.
        </li>
      </ul>

      <Callout title="Vill du hjälpa till i en pågående kris?" tone="straw">
        <p>
          Är du inte med i någon organisation: utgå från vad den ansvariga aktören säger att det finns behov av. Ofta är
          det kommunen, som kan informera på sin webbplats om den behöver frivilliga. Läs mer om{" "}
          <Link href="/guider/kommunen-i-kris">vad kommunen gör i en kris</Link>.
        </p>
      </Callout>

      <h2>Bra att börja med</h2>
      <p>
        Ett långsiktigt engagemang gör enligt MCF ofta att du kan göra större nytta än om du försöker hjälpa till på egen
        hand när krisen väl är här. Många börjar med en kurs i hemberedskap, till exempel hos{" "}
        <Link href="/fakta/civilforsvarsforbundet">Civilförsvarsförbundet</Link>, eller en{" "}
        <Link href="/guider/forsta-hjalpen-kurs">kurs i första hjälpen</Link>. Har du redan en
        uppgift genom plikten kan du läsa mer i guiden om{" "}
        <Link href="/guider/civilplikt-och-krigsplacering">civilplikt och krigsplacering</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur många frivilliga försvarsorganisationer finns det?",
            a: "Myndigheten för civilt försvar listar 18 frivilliga försvarsorganisationer, bland annat Civilförsvarsförbundet, Svenska röda korset, Frivilliga radioorganisationen och Sveriges Bilkårers Riksförbund.",
          },
          {
            q: "Vad är FRG?",
            a: "Frivillig resursgrupp, FRG, finns i många kommuner. Den samlar medlemmar från flera frivilliga försvarsorganisationer som kan hjälpa till lokalt vid en kris, höjd beredskap eller krig.",
          },
          {
            q: "Är Hemvärnet en frivillig försvarsorganisation?",
            a: "Nej. Hemvärnet är en del av Försvarsmakten och består av frivilliga soldater. Du söker dit via Försvarsmakten.",
          },
        ]}
      />
    </>
  );
}
