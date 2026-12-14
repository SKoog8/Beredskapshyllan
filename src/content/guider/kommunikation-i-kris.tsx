import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Krisinformation.se", url: "https://www.krisinformation.se/" },
];

export default function Content() {
  return (
    <>
      <p>
        I en kris är information lika viktig som vatten och mat. Du behöver veta vad som har hänt, hur länge det kan
        hålla på och vad du ska göra. När strömmen är borta tystnar routern, och efter en tid kan även mobilmasterna
        sluta fungera. Radion är då den kanal som nästan alltid fungerar.
      </p>

      <h2>Radion är viktigast</h2>
      <p>
        Sveriges Radio har ett särskilt beredskapsansvar, och <Link href="/fakta/p4-beredskapskanal">P4</Link> är
        kanalen där myndigheterna når ut i en kris – både nationellt och lokalt. Det är också där{" "}
        <Link href="/fakta/vma">VMA</Link> sänds. Därför bör varje hushåll ha en radio som fungerar utan el.
      </p>
      <ul>
        <li>
          <strong>Batteriradio:</strong> enkel och billig, ofta bra ljud. Ha extra batterier i förrådet.
        </li>
        <li>
          <strong><Link href="/fakta/vevradio">Vevradio</Link>:</strong> laddas genom att du vevar, ofta med solcell,
          ficklampa och USB-uttag. Fungerar även när batterierna är slut.
        </li>
        <li>
          <strong>Bilradion:</strong> fungerar så länge bilbatteriet räcker. Starta bilen ibland – utomhus.
        </li>
      </ul>
      <p>
        Se till att radion tar emot <strong>FM</strong>. DAB+ är ett bra komplement men FM är det säkraste valet för P4.
        Ta reda på vilken frekvens P4 har där du bor och skriv den på radion.
      </p>
      <Products ids={["vevradio", "batteriradio"]} />

      <h2>Mobilen: spara på batteriet</h2>
      <p>
        Mobilnätet har reservkraft på många platser, men inte överallt och inte hur länge som helst. Så här får du
        mobilen att räcka längre:
      </p>
      <ul>
        <li>Ha laddade powerbanks hemma – minst en per vuxen.</li>
        <li>Slå på energisparläge och sänk skärmens ljusstyrka.</li>
        <li>Stäng av mobildata när du inte behöver den, och använd sms i stället för samtal – sms går ofta fram när
          nätet är överbelastat.</li>
        <li>Ring bara om det är viktigt, så att nätet räcker till larmsamtal.</li>
      </ul>
      <p>
        Mer om laddning hittar du i guiden <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>

      <h2>VMA och Hesa Fredrik</h2>
      <p>
        <Link href="/fakta/vma">Viktigt meddelande till allmänheten (VMA)</Link> används när det finns fara för liv,
        hälsa, egendom eller miljö. Meddelandet sänds i radio och tv och skickas till mobiler i området, sedan
        sommaren 2026 även med larmet <Link href="/guider/se-alert">SE-Alert</Link>. I många tätorter
        finns dessutom utomhussignalen <Link href="/fakta/hesa-fredrik">Hesa Fredrik</Link>.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Signal</th>
              <th>Låter så här</th>
              <th>Gör så här</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Viktigt meddelande</td>
              <td>7 sekunders ljud, 14 sekunders tystnad, i minst 2 minuter</td>
              <td>Gå inomhus, stäng dörrar, fönster och ventilation. Lyssna på P4.</td>
            </tr>
            <tr>
              <td>Faran över</td>
              <td>En sammanhängande signal i 30 sekunder</td>
              <td>Faran är över. Fortsätt lyssna efter information.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Signalen testas klockan 15.00 den första helgfria måndagen i mars, juni, september och december. Hör du den vid
        någon annan tid är det på riktigt. Vid höjd beredskap används även signaler för flyglarm och beredskapslarm –
        de beskrivs i broschyren <Link href="/fakta/om-krisen-eller-kriget-kommer">Om krisen eller kriget kommer</Link>.
      </p>

      <h2>Var hittar du information?</h2>
      <ul>
        <li><strong>Sveriges Radio P4</strong> – nationellt och lokalt.</li>
        <li><strong>Krisinformation.se</strong> – myndigheternas samlade information.</li>
        <li><strong><Link href="/fakta/113-13">113 13</Link></strong> – nationellt informationsnummer vid olyckor och kriser.</li>
        <li><strong>Kommunens webbplats</strong> – om vatten, värmestugor och trygghetspunkter.</li>
        <li><strong>112</strong> – bara vid fara för liv, hälsa, egendom eller miljö.</li>
      </ul>

      <Callout title="Var källkritisk" tone="straw">
        <p>
          I kriser sprids rykten och ibland medveten desinformation. Lita på myndigheternas kanaler, kontrollera vem som
          står bakom ett meddelande och dela inte vidare sådant du inte vet är sant.
        </p>
      </Callout>

      <h2>Kom överens inom familjen</h2>
      <p>
        Bestäm i förväg var ni ska samlas om ni inte kan nå varandra, och skriv upp viktiga telefonnummer på papper. Om
        mobilen dör vet du ändå hur du når dina närmaste från en annan telefon.
      </p>

      <Faq
        items={[
          {
            q: "Vilken radiokanal ska man lyssna på i en kris?",
            a: "Sveriges Radio P4. Kanalen har ett särskilt beredskapsansvar och sänder VMA och information från myndigheterna, både nationellt och lokalt.",
          },
          {
            q: "När testas Hesa Fredrik?",
            a: "Klockan 15.00 den första helgfria måndagen i mars, juni, september och december. Hör du signalen vid någon annan tid är det på riktigt.",
          },
          {
            q: "Behöver man en vevradio?",
            a: "Du behöver en radio som fungerar utan el. Det kan vara en vevradio, en solcellsradio eller en vanlig batteriradio med extra batterier. Vevradion har fördelen att den fungerar även när batterierna tar slut.",
          },
        ]}
      />
    </>
  );
}
