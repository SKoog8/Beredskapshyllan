import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Riksbanken: Giltiga sedlar", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/sedlar/giltiga-sedlar/" },
  { name: "Riksbanken: Giltiga mynt", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/mynt/giltiga-mynt/" },
  { name: "Riksbanken: Att lösa in ogiltiga sedlar", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/sedlar/att-losa-in-ogiltiga-sedlar/" },
  { name: "Riksbanken: Ogiltiga sedlar", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/sedlar/ogiltiga-sedlar/" },
  { name: "Riksbanken: Ogiltiga mynt", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/mynt/ogiltiga-mynt/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Giltiga sedlar i Sverige är 20, 50, 100, 200, 500 och 1 000 kronor i den serie som Riksbanken gav ut
        2015–2016, och giltiga mynt är 1, 2, 5 och 10 kronor.</strong> Äldre sedlar kan lösas in hos Riksbanken till
        och med den 30 juni 2027 mot en avgift. Gamla mynt går däremot inte att lösa in alls. Kontrollera pengarna i
        krisburken – den som har sparat kontanter sedan förra sedelbytet kan ha pengar som inte längre går att betala med.
      </p>

      <h2>Giltiga sedlar</h2>
      <p>Det finns sex valörer, alla med en känd svensk på framsidan:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Valör</th>
              <th>Porträtt på giltig sedel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>20 kronor</td><td>Astrid Lindgren</td></tr>
            <tr><td>50 kronor</td><td>Evert Taube</td></tr>
            <tr><td>100 kronor</td><td>Greta Garbo</td></tr>
            <tr><td>200 kronor</td><td>Ingmar Bergman</td></tr>
            <tr><td>500 kronor</td><td>Birgit Nilsson</td></tr>
            <tr><td>1 000 kronor</td><td>Dag Hammarskjöld</td></tr>
          </tbody>
        </table>
      </div>
      <p>Riksbanken har också gett ut en minnessedel på 100 kronor som är giltig.</p>

      <h2>Är 500-lappen giltig?</h2>
      <p>
        Det beror på vilken 500-lapp du har. Den med operasångerskan Birgit Nilsson är giltig. Den äldre 500-lappen
        slutade gälla efter den 30 juni 2017. Den kan du inte betala med eller lämna in på banken, men du kan ansöka om att
        lösa in den hos Riksbanken till och med den 30 juni 2027.
      </p>
      <p>
        Samma sak gäller de äldre 20-, 50-, 100- och 1 000-lapparna. 20-, 50- och 1 000-lapparna blev ogiltiga efter den
        30 juni 2016 och 100-lappen efter den 30 juni 2017.
      </p>

      <h2>Giltiga mynt</h2>
      <p>
        Det finns fyra giltiga mynt: 1 krona, 2 kronor, 5 kronor och 10 kronor. De äldre 1-, 2- och 5-kronorna blev
        ogiltiga 2017, och öresmynten försvann helt 2010 när 50-öringen slutade gälla.
      </p>

      <h2>Vad gör man med gamla mynt?</h2>
      <p>
        Ogiltiga mynt kan varken lösas in på banken eller hos Riksbanken. Riksbanken skriver att mynten kan betraktas som
        metallskrot och lämnas till metallåtervinning. Tror du att mynten kan ha ett samlarvärde, till exempel äldre eller
        ovanliga mynt, kan du fråga en mynthandlare innan du gör dig av med dem.
      </p>

      <h2>Så löser du in gamla sedlar</h2>
      <ol>
        <li>Gör en ansökan hos Riksbanken, enklast med BankID. Utan BankID finns en blankett.</li>
        <li>Skicka ansökan och sedlarna med post till Riksbanken. Det går inte att lämna dem personligen, och bankerna
          tar inte emot dem.</li>
        <li>Beskriv hur du har fått sedlarna och skicka med underlag, till exempel kontoutdrag, gåvobrev eller
          arvskifteshandling. Vid belopp från 5 000 kronor behövs också ett kontobevis.</li>
        <li>Handläggningen tar normalt 3–4 veckor. Beviljas ansökan sätts pengarna in på ditt konto, minus avgiften på
          300 kronor.</li>
      </ol>
      <Callout title="Sista dag: 30 juni 2027" tone="brick">
        <p>
          Från den 1 juli 2027 löser Riksbanken inte längre in sedlar som har varit ogiltiga i mer än tio år. Ansökan ska
          ha kommit fram senast den 30 juni 2027, så skicka den i god tid. Har du bara en eller två gamla sedlar kan
          avgiften på 300 kronor vara högre än det du får tillbaka.
        </p>
      </Callout>

      <h2>Använd krispengarna ibland</h2>
      <p>
        Riksbanken rekommenderar att hushåll använder kontanter regelbundet. Betala med sedlarna i krisburken då och då
        och fyll på med nya – då vet du att de alltid är giltiga. Vad mer som ska finnas hemma står i guiden{" "}
        <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link>.
      </p>

      <h2>Blandade valörer</h2>
      <p>
        I en kris kan det vara svårt att få växel. Ha mest 20-, 50- och 100-lappar och några mynt, och undvik att bara ha
        stora sedlar. Riksbanken rekommenderar cirka 1 000 kronor i kontanter per vuxen – läs mer i guiden{" "}
        <Link href="/guider/kontanter-hemma">hur mycket kontanter ska man ha hemma</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vilka sedlar är giltiga i Sverige?",
            a: "20, 50, 100, 200, 500 och 1 000 kronor i den serie som Riksbanken gav ut 2015–2016, plus Riksbankens minnessedel på 100 kronor.",
          },
          {
            q: "Är den gamla 500-lappen giltig?",
            a: "Nej. Den äldre 500-lappen slutade gälla efter den 30 juni 2017. Den giltiga 500-lappen har Birgit Nilsson på framsidan. Gamla 500-lappar kan lösas in hos Riksbanken till och med den 30 juni 2027 mot en avgift på 300 kronor.",
          },
          {
            q: "Vad gör man med gamla mynt?",
            a: "Ogiltiga mynt kan inte lösas in, varken på banken eller hos Riksbanken. Lämna dem till metallåtervinning, eller fråga en mynthandlare om du tror att de har ett samlarvärde.",
          },
          {
            q: "Hur löser man in gamla sedlar?",
            a: "Ansök hos Riksbanken med BankID eller blankett och skicka sedlarna med post. Riksbanken drar en avgift på 300 kronor. Ansökan måste ha kommit in senast den 30 juni 2027.",
          },
          {
            q: "Vilka mynt är giltiga?",
            a: "1 krona, 2 kronor, 5 kronor och 10 kronor i de versioner som gäller i dag. De äldre 1-, 2- och 5-kronorna blev ogiltiga 2017.",
          },
        ]}
      />
    </>
  );
}
