import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Naturvårdsverket: Elda med ved i kamin, spis och ugn", url: "https://naturvardsverket.se/vagledning-och-stod/luft-och-klimat/vedeldning/elda-med-ved-i-kamin-spis-och-ugn" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
  { name: "Brandskyddsföreningen: Goda råd om vedeldning (pdf)", url: "https://www.brandskyddsforeningen.se/globalassets/artikelsidor/sakra-hemmet/goda-rad-blad/goda-rad-blad-pdf/aldre/gr_vedeldning.pdf" },
  { name: "Lag (2003:778) om skydd mot olyckor, 3 kap. 4 §", url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2003778-om-skydd-mot-olyckor_sfs-2003-778/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Hur mycket ved du behöver för en vecka beror på din eldstad, ditt hus och hur kallt det är – därför är
        det säkraste sättet att mäta din egen förbrukning en kall dag och multiplicera med sju.</strong> Lika viktigt som mängden
        är att veden är torr. Blöt ved ger lite värme, mycket sot och ökar risken för soteld. Här går vi igenom hur du
        räknar, hur du förvarar veden och hur du eldar säkert när kaminen är husets enda värmekälla.
      </p>

      <h2>Varför ved är en del av beredskapen</h2>
      <p>
        Myndigheten för civilt försvar påpekar att en fungerande kakelugn, öppen spis eller kamin är till stor hjälp om
        strömmen går och det blir kallt. Men kaminen är bara så bra som förrådet bredvid den. Det går sällan att köpa
        torr ved när ett långt strömavbrott redan har börjat, och nyhuggen ved behöver månader på sig för att torka. Läs
        mer om själva eldstaden i guiden <Link href="/guider/braskamin-som-reservvarme">braskamin som reservvärme</Link>.
      </p>

      <h2>Hur mycket ved går åt på en vecka?</h2>
      <p>
        Det finns ingen siffra som passar alla. En liten kamin i ett välisolerat radhus och en kakelugn i ett gammalt
        trähus drar helt olika mängder. Räkna därför med din egen förbrukning:
      </p>
      <ol>
        <li>Välj en kall dag och elda som ni skulle göra om elen var borta – det vill säga mer än vanligt, men
          inte mer än eldstaden är gjord för.</li>
        <li>Väg en full vedkorg på en badrumsvåg, eller räkna antalet vedträn ni lägger in under dagen.</li>
        <li>Multiplicera dagens förbrukning med sju. Lägg gärna till lite extra för tändved och för att det kan bli
          kallare än den dag du mätte.</li>
      </ol>

      <Callout title="Räkneexempel (påhittade siffror)" tone="straw">
        <p>
          Anta att en full vedkorg väger 15 kg och att ni går åt två korgar en kall dag. Det blir 30 kg per dag och
          ungefär 210 kg på en vecka. Dina egna siffror kan vara helt andra – det är metoden som är poängen, inte
          resultatet.
        </p>
      </Callout>

      <p>
        Elda inte mer än eldstaden tål för att få ut mer värme. Brandskyddsföreningen skriver att de flesta
        lokaleldstäder är avsedda för högst omkring 2 kg torr ved i timmen, och att för mycket ved kan ge farligt
        höga rökgastemperaturer. Det är skötselanvisningen för just din eldstad som gäller – saknas den, fråga
        tillverkaren.
      </p>
      <p>
        Köper du ved säljs den ofta per kubikmeter. Fråga säljaren om det gäller travad eller löst hälld ved och hur
        länge den har torkat, så vet du vad du får.
      </p>

      <h2>Så torr ska veden vara</h2>
      <p>
        Enligt Naturvårdsverket ska veden ha en fukthalt på 15–20 procent. Nyhuggen ved har runt 50 procent. Tumregeln
        är att veden ska ligga utomhus under tak i minst ett halvår, helst ett år, för att komma ner till rätt nivå.
      </p>
      <ul>
        <li><strong>Tvåltestet:</strong> stryk diskmedel och vatten på ena änden av ett vedträ och blås kraftigt i den
          andra. Bildas det bubblor är veden lagom torr.</li>
        <li><strong>Fuktmätare:</strong> vill du veta mer exakt kan du köpa en fuktmätare för ved.</li>
        <li><strong>Inte för torr heller:</strong> ved under tio procent fukthalt brinner snabbt och ger lite mindre
          värme. Naturvårdsverket råder därför att du eldar upp ved du tagit in i huset inom ett par veckor.</li>
      </ul>

      <h2>Så förvarar du veden</h2>
      <ul>
        <li><strong>Kluven och kapad.</strong> Veden torkar bättre och passar eldstaden om den är kapad i lagom längd och
          kluven.</li>
        <li><strong>Under tak och luftigt.</strong> Brandskyddsföreningen råder att lagra veden torrt och luftigt i
          minst ett år – inte under en presenning, där fukten stängs inne.</li>
        <li><strong>En veckas förbrukning nära till hands.</strong> Ha en del av förrådet där du kommer åt det även i
          mörker, snö och kyla, till exempel i ett vedförråd vid huset eller en vedkorg inomhus. Följ eldstadens
          anvisningar om avstånd till brännbart material.</li>
        <li><strong>Tändved och tändmaterial.</strong> Ha finkluven tändved, tändpåsar eller liknande och tändstickor
          i reserv. Naturvårdsverket råder att undvika tidningspapper och tändvätska.</li>
      </ul>

      <h2>Elda säkert när kaminen är enda värmen</h2>
      <p>
        I en kris eldar många mer och längre än vanligt. Det ökar risken för soteld och brand. Tänk på det här:
      </p>
      <ul>
        <li>Tänd uppifrån: stapla veden luftigt, lägg tändmaterialet under de översta vedträna och tänd i toppen.</li>
        <li>Pyreldning – att strypa luften så att elden bara pyr – ger mycket sot och tjära i skorstenen och ökar
          risken för soteld.</li>
        <li>Elda aldrig plast, sopor, målat eller impregnerat virke.</li>
        <li>Lägg sot och aska i en plåthink med tätt lock på ett obrännbart underlag. Det kan finnas glöd i askan i
          flera dygn.</li>
        <li>Myndigheten för civilt försvar råder att inte använda kamin eller levande ljus när du sover.</li>
        <li>Ha brandvarnare och en <Link href="/fakta/kolmonoxid">kolmonoxidvarnare</Link> i huset, och en
          brandsläckare eller brandfilt nära eldstaden.</li>
        <li>Vid soteld: stäng eldstadens luckor och ring 112.</li>
      </ul>
      <Products ids={["kolmonoxidvarnare"]} />

      <h2>Sotning före vintern</h2>
      <p>
        Kommunen ansvarar enligt lagen om skydd mot olyckor för att eldstäder och skorstenar sotas och{" "}
        <Link href="/guider/brandskyddskontroll">brandskyddskontrolleras</Link>. Använder du kaminen sällan är det
        extra viktigt att den är kontrollerad innan du behöver den i en kris. Se <Link href="/fakta/sotning">sotning</Link> och kontakta kommunens sotare om du är osäker
        på när det gjordes senast.
      </p>

      <h2>Har du ingen eldstad?</h2>
      <p>
        Då gäller andra råd: samla familjen i ett rum, täta drag och använd sovsäckar och filtar. Läs guiden{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link> och gå igenom{" "}
        <Link href="/checklista">checklistan</Link>. Har du en stuga med vedspis finns fler tips i{" "}
        <Link href="/guider/beredskap-i-fritidshuset">beredskap i fritidshuset</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket ved behöver man för en vecka?",
            a: "Det beror på eldstaden, huset och vädret. Mät hur mycket ni eldar en kall dag – väg vedkorgen eller räkna vedträn – och multiplicera med sju. Lägg till lite extra för tändved.",
          },
          {
            q: "Hur länge ska ved torka?",
            a: "Enligt Naturvårdsverket minst ett halvår och helst ett år utomhus under tak. Då sjunker fukthalten från runt 50 till 15–20 procent.",
          },
          {
            q: "Kan man förvara ved inomhus?",
            a: "Ja, men ta inte in mer än ni eldar upp inom ett par veckor – annars kan veden bli för torr. Följ eldstadens anvisningar om avstånd till brännbart material.",
          },
        ]}
      />
    </>
  );
}
