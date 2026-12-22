import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "SOS Alarm: Viktiga telefonnummer", url: "https://www.sosalarm.se/112-och-andra-viktiga-nummer/viktiga-nummer/" },
  { name: "SOS Alarm: 113 13 – informationsnummer vid olyckor och kriser", url: "https://www.sosalarm.se/112-och-andra-viktiga-nummer/viktiga-nummer/11313/" },
  { name: "SOS Alarm: 1177 – numret för sjukvårdsrådgivning", url: "https://www.sosalarm.se/112-och-andra-viktiga-nummer/viktiga-nummer/1177/" },
  { name: "Polisen: Telefonnummer till polisen", url: "https://polisen.se/om-polisen/kontakt/polisens-telefonnummer/" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ring 112 när det är fara för liv, egendom eller miljö, 113 13 för information om allvarliga olyckor och
        kriser, 114 14 för polisärenden som inte är akuta och 1177 för sjukvårdsrådgivning.</strong> Att ringa rätt
        nummer gör att 112 hålls fritt för dem som behöver akut hjälp. Skriv upp numren på papper – i en kris kan mobilen
        vara urladdad.
      </p>

      <h2>Vilket nummer ska jag ringa?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nummer</th>
              <th>När</th>
              <th>Bra att veta</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>112</strong></td>
              <td>Akut nödsituation: fara för liv, egendom eller miljö</td>
              <td>Gratis. Ambulans, räddningstjänst, polis, sjö- och fjällräddning.</td>
            </tr>
            <tr>
              <td><strong>113 13</strong></td>
              <td>Information om allvarliga olyckor och kriser</td>
              <td>Öppet dygnet runt. Kostar som ett vanligt samtal.</td>
            </tr>
            <tr>
              <td><strong>114 14</strong></td>
              <td>Polisärenden som inte är pågående eller akuta</td>
              <td>Öppet dygnet runt. Inte gratis.</td>
            </tr>
            <tr>
              <td><strong>1177</strong></td>
              <td>Sjukvårdsrådgivning när du eller en närstående är sjuk</td>
              <td>Dygnet runt, även på 1177.se.</td>
            </tr>
            <tr>
              <td><strong>116 000</strong></td>
              <td>Anmäla försvunna barn</td>
              <td>Dygnet runt, i alla EU-länder.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>112 – när det är akut</h2>
      <p>
        112 är Sveriges och EU:s nödnummer. SOS Alarm svarar och skickar rätt hjälp. Via 112 kan du också få kontakt med
        giftinformation och jourhavande präst. Enligt polisen ska du också ringa 112:
      </p>
      <ul>
        <li>om du är eller nyligen har varit utsatt för brott, hur allvarligt det än är</li>
        <li>om ett brott pågår, nyss har skett eller kommer att begås</li>
        <li>om du har varit med om en viltolycka i trafiken.</li>
      </ul>
      <p>
        Den som är döv, har en hörselnedsättning eller talsvårigheter kan kontakta 112 med realtidstext (RTT) eller via
        förmedlingstjänsterna från Post- och telestyrelsen.
      </p>

      <h2>113 13 – när du vill veta vad som händer</h2>
      <p>
        <Link href="/fakta/113-13">113 13</Link> är Sveriges nationella informationsnummer. Ring dit vid till exempel
        elavbrott, vattenföroreningar, smittspridning, stora stormar eller bränder, när du vill ha bekräftad information
        eller vill lämna information. Allt som sägs är avstämt med ansvariga myndigheter eller kommuner. Du kan också
        ringa om du känner oro över något som pågår.
      </p>
      <Callout title="113 13 är inte ett larmnummer" tone="brick">
        <p>
          Ringer du 113 13 när du egentligen behöver 112 blir du ombedd att ringa 112. Samtalet kopplas inte vidare,
          eftersom 112 då skulle förlora uppgifter som ditt nummer och var du är. Vid akut fara: ring alltid 112 direkt.
        </p>
      </Callout>

      <h2>114 14 och polisens e-tjänster</h2>
      <p>
        114 14 är för brott och händelser som inte pågår eller är akuta. Polisen ber dig i första hand använda
        e-tjänsterna på polisen.se för att anmäla brott eller lämna tips – det kan vara lång väntetid i telefon.
      </p>

      <h2>Ringer du från utlandet eller med utländskt abonnemang?</h2>
      <ul>
        <li>113 13: +46 77 33 113 13</li>
        <li>114 14: +46 77 114 14 00</li>
        <li>1177: +46 771 1177 00</li>
      </ul>

      <h2>Skriv en egen nummerlista</h2>
      <p>
        Myndigheten för civilt försvar rekommenderar en lista på papper med telefonnummer till familj, anhöriga, grannar,
        sjukhus, kommun, räddningstjänst och elleverantör. Lägg den i hemberedskapen och i{" "}
        <Link href="/guider/krisplan-for-familjen">familjens krisplan</Link>, och skriv gärna en kopia till varje
        familjemedlem.
      </p>
      <p>
        Fungerar inte mobilnätet kan det vara svårt att ringa alls. Läs om andra sätt att hålla kontakten i guiderna om{" "}
        <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link> och{" "}
        <Link href="/guider/mobilen-i-kris">mobilen i kris</Link>. Varningar till allmänheten kommer via{" "}
        <Link href="/guider/se-alert">SE-Alert</Link> och Sveriges Radio P4.
      </p>

      <Faq
        items={[
          {
            q: "När ska man ringa 113 13?",
            a: "När du vill få eller lämna information om en allvarlig olycka eller kris som inte är akut, till exempel ett stort elavbrott, en vattenförorening, en storm eller en brand. Vid fara för liv eller egendom ringer du 112.",
          },
          {
            q: "Är det gratis att ringa 112?",
            a: "Ja, 112 är gratis. 113 13 kostar som ett vanligt samtal, och 114 14 är inte heller gratis – samtalstaxan beror på ditt abonnemang.",
          },
          {
            q: "Ska man ringa 112 eller 114 14 vid inbrott?",
            a: "Pågår inbrottet eller har det nyss hänt: ring 112. Har det hänt tidigare anmäler du det i första hand via polisens e-tjänster eller på 114 14.",
          },
        ]}
      />
    </>
  );
}
