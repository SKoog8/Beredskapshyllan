import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Mängd brandfarlig vätska och gas du får förvara hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/mangd-brandfarlig-vatska-och-gas-du-far-forvara-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett elverk är en generator som gör el med en bensin- eller dieselmotor</strong>, och det kan hålla igång
        frys, brunnspump, cirkulationspump och belysning under ett långt strömavbrott. Men det måste dimensioneras rätt,
        stå säkert och kopplas in på rätt sätt. Här är det du behöver veta.
      </p>

      <h2>Vad vill du driva?</h2>
      <p>
        Gör en lista med apparaternas effekt (står på märkskylten). Tänk på att motorer – som i frys, kyl och pumpar –
        drar flera gånger mer ström i det ögonblick de startar. Elverket måste klara den startströmmen.
      </p>
      <ul>
        <li><strong>Litet elverk (ca 1–2 kW):</strong> belysning, laddning, router, kyl eller frys.</li>
        <li><strong>Mellanstort (ca 3–5 kW):</strong> även brunnspump, cirkulationspump till pannan och några lampor.</li>
        <li><strong>Stort (över 5 kW):</strong> delar av huset. Kräver omkopplare och ofta trefas.</li>
      </ul>
      <p>
        Element, varmvattenberedare och värmepumpar drar mycket. Att värma ett helt hus med elverk kräver i regel ett
        mycket stort aggregat och mycket bränsle.
      </p>

      <h2>Invertergenerator för elektronik</h2>
      <p>
        Ett elverk med inverter ger en jämnare spänning som passar känslig elektronik som datorer, laddare och
        styrsystem i värmepannor. Invertermodeller är också ofta tystare och drar mindre bränsle vid låg belastning.
      </p>

      <h2>Inkoppling – gör det rätt</h2>
      <Callout title="Koppla aldrig in elverket i elcentralen själv" tone="brick">
        <p>
          Att mata in el från ett elverk i husets elsystem kräver en omkopplare som installeras av ett registrerat
          elinstallationsföretag. Utan den kan ström matas ut på elnätet och skada de som arbetar med att laga det, och
          elverket kan förstöras när nätet kommer tillbaka.
        </p>
      </Callout>
      <p>
        Utan omkopplare ansluter du apparaterna direkt till elverkets uttag med skarvsladdar som är gjorda för
        utomhusbruk och klarar strömmen.
      </p>

      <h2>Placering och bränsle</h2>
      <ul>
        <li>Elverket ska stå <strong>utomhus</strong>, under tak eller skydd mot regn, en bit från fönster, dörrar och
          ventiler – avgaserna innehåller <Link href="/fakta/kolmonoxid">kolmonoxid</Link>.</li>
        <li>Aldrig i garage, förråd eller källare, inte ens med öppen dörr.</li>
        <li>Tanka aldrig när motorn är varm.</li>
        <li>Brandfarliga vätskor som bensin har regler för hur mycket du får ha hemma. Se{" "}
          <Link href="/guider/forvara-bensin-hemma">så mycket bensin får du förvara hemma</Link>.</li>
        <li>Bensin åldras. Använd alkylatbensin eller tillsats för förvaring och provkör elverket några gånger om året.</li>
      </ul>
      <Products ids={["elverk", "kolmonoxidvarnare"]} />

      <h2>Alternativ</h2>
      <p>
        För ljus, laddning och router räcker ofta en batteridriven{" "}
        <Link href="/guider/valj-portabel-kraftstation">portabel kraftstation</Link>, som kan stå inomhus. Har du solceller,
        läs <Link href="/guider/solceller-och-batteri-som-reservkraft">solceller och batteri som reservkraft</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur stort elverk behöver en villa?",
            a: "För belysning, laddning och kyl räcker ofta 1–2 kW. För att även driva brunnspump och cirkulationspump behövs ofta 3–5 kW. Räkna med startströmmen för motorer.",
          },
          {
            q: "Får man koppla in ett elverk i elcentralen?",
            a: "Inte själv. Det kräver en omkopplare som installeras av ett registrerat elinstallationsföretag.",
          },
          {
            q: "Var ska elverket stå?",
            a: "Utomhus, skyddat från regn och en bit från fönster, dörrar och ventiler. Aldrig i garage, förråd eller källare.",
          },
        ]}
      />
    </>
  );
}
