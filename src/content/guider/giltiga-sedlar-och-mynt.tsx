import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Riksbanken: Giltiga sedlar", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/sedlar/giltiga-sedlar/" },
  { name: "Riksbanken: Giltiga mynt", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/mynt/giltiga-mynt/" },
  { name: "Riksbanken: Att lösa in ogiltiga sedlar", url: "https://www.riksbank.se/sv/betalningar--kontanter/sedlar--mynt/sedlar/att-losa-in-ogiltiga-sedlar/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Kontanter i hemberedskapen är bara värda något om sedlarna är giltiga.</strong> Den som har haft en
        "krisburk" sedan förra sedelbytet kan ha pengar som inte längre går att betala med. Så här ser du vilka sedlar och
        mynt som gäller i dag.
      </p>

      <h2>Giltiga sedlar</h2>
      <p>
        De sedlar som gäller är den nya serien som Riksbanken gav ut 2015–2016. Det finns sex valörer:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Valör</th>
              <th>Porträtt</th>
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

      <h2>Giltiga mynt</h2>
      <p>
        Det finns fyra giltiga mynt: 1 krona, 2 kronor, 5 kronor och 10 kronor. Äldre mynt – till exempel den gamla
        större enkronan och femkronan – är inte längre giltiga.
      </p>

      <h2>Har du gamla sedlar?</h2>
      <p>
        De äldre sedlarna slutade gälla i samband med sedelbytet 2016–2017. Enligt Riksbanken går det att ansöka om att
        lösa in ogiltiga svenska sedlar till och med den 30 juni 2027. Läs mer om hur det går till hos Riksbanken.
      </p>
      <Callout title="Använd krispengarna ibland" tone="straw">
        <p>
          Riksbanken rekommenderar att hushåll använder kontanter regelbundet. Betala med sedlarna i krisburken då och då
          och fyll på med nya – då vet du att de alltid är giltiga.
        </p>
      </Callout>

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
            a: "20, 50, 100, 200, 500 och 1 000 kronor i den serie som Riksbanken gav ut 2015–2016.",
          },
          {
            q: "Vilka mynt är giltiga?",
            a: "1 krona, 2 kronor, 5 kronor och 10 kronor.",
          },
          {
            q: "Kan man växla in gamla sedlar?",
            a: "Enligt Riksbanken går det att ansöka om att lösa in ogiltiga svenska sedlar till och med den 30 juni 2027.",
          },
        ]}
      />
    </>
  );
}
