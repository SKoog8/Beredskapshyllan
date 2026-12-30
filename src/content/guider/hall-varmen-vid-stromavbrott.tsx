import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        De flesta svenska hus behöver el för att hålla värmen – även de som eldas med pellets, olja eller fjärrvärme,
        eftersom pumpar, fläktar och styrning går på el. En kall vinterdag sjunker inomhustemperaturen snabbt när
        strömmen går. Så här håller ni värmen utan att utsätta er för fara.
      </p>

      <h2>Hur snabbt blir huset kallt?</h2>
      <p>
        Det beror på hur välisolerat huset är och hur kallt det är ute. Ett modernt, välisolerat hus kan hålla en
        acceptabel temperatur i ett dygn eller mer, medan ett äldre, dragigt hus kan bli kallt redan efter några timmar
        när det är riktigt kallt ute. Räkna med att ni behöver kunna hålla er varma utan uppvärmning i flera dygn.
        Siffror för olika hustyper finns i guiden om{" "}
        <Link href="/guider/sa-lange-haller-huset-varmen">hur länge huset håller värmen</Link>.
      </p>

      <h2>Samla er i ett rum</h2>
      <p>
        Det är mycket lättare att hålla ett rum varmt än ett helt hus. Välj ett litet rum, gärna mitt i huset och med få
        fönster – eller rummet med kamin om ni har en.
      </p>
      <ul>
        <li>Stäng dörrarna till resten av huset.</li>
        <li>Häng filtar för fönster och dörrar, och täta springor med handdukar.</li>
        <li>Lägg mattor eller liggunderlag på golvet.</li>
        <li>Bygg gärna en "koja" av ett tält eller filtar över ett bord – kroppsvärmen stannar kvar.</li>
        <li>Sov tillsammans och använd sovsäckar.</li>
      </ul>
      <p>
        Ljus i rummet ordnar ni säkrast med batterier i stället för levande ljus. Vad som passar bäst står i guiden om{" "}
        <Link href="/guider/ficklampa-eller-lykta">ficklampa eller lykta vid strömavbrott</Link>.
      </p>

      <h2>Klä er rätt – även inomhus</h2>
      <p>
        Klä dig i lager som på en vinterpromenad: underställ av ull eller syntet närmast kroppen, en värmande tröja och
        ett vindtätt lager. Mössa, raggsockor och tofflor gör stor skillnad. Rör på dig regelbundet och ät och drick
        ordentligt – kroppen behöver energi för att hålla värmen.
      </p>
      <Products ids={["sovsack", "liggunderlag", "ullunderstall", "tatningslist"]} />

      <h2>Värmekällor utan el – och riskerna</h2>
      <h3>Braskamin, kakelugn och vedspis</h3>
      <p>
        Den bästa reservvärmen är en eldstad som är godkänd och sotad. Ha torr ved för minst en vecka och tändmaterial
        hemma. Låt sotaren kontrollera eldstaden regelbundet, särskilt om den inte används ofta.
      </p>
      <h3>Gasolvärmare och fotogenkamin</h3>
      <p>
        Det finns gasolvärmare som är gjorda för inomhusbruk. De förbrukar syre och kan bilda kolmonoxid, så rummet måste
        ventileras, värmaren får aldrig stå obevakad och ni ska inte sova med den igång. Läs tillverkarens anvisningar
        noga och förvara gasoltuber enligt reglerna.
      </p>
      <h3>Det här får du aldrig göra</h3>
      <ul>
        <li>Grilla eller använda grill eller utomhuskök inomhus, inte heller i garage eller förråd.</li>
        <li>Köra ett elverk inomhus eller nära fönster och ventiler.</li>
        <li>Värma rummet med gasspisen eller ugnen.</li>
        <li>Lämna levande ljus utan uppsikt.</li>
      </ul>
      <Callout title="Kolmonoxid märks inte förrän det är för sent" tone="brick">
        <p>
          <Link href="/fakta/kolmonoxid">Kolmonoxid</Link> är luktfri och färglös. Huvudvärk, yrsel, illamående och
          trötthet kan vara tecken på förgiftning – gå ut i friska luften och ring 112. Sätt upp en batteridriven
          kolmonoxidvarnare om du eldar eller använder gasol inomhus, och kontrollera att brandvarnarna har fungerande
          batterier.
        </p>
      </Callout>
      <Products ids={["kolmonoxidvarnare"]} />

      <h2>Skydda huset mot frysskador</h2>
      <p>
        Om huset blir riktigt kallt kan vattenledningar frysa och spricka. Vid ett långvarigt avbrott på vintern kan det
        vara klokt att stänga av huvudkranen och tömma ledningarna. Ta reda på var huvudkranen sitter redan i dag.
        Mer om detta i guiden om <Link href="/guider/frusna-vattenror">frusna vattenrör och vattenmätare</Link>.
      </p>

      <h2>Om det inte går att hålla värmen</h2>
      <p>
        Om ni inte kan hålla värmen hemma – särskilt om ni har små barn, äldre eller sjuka i hushållet – lyssna på P4 och
        kommunens information. Kommunen kan öppna värmestugor eller{" "}
        <Link href="/fakta/trygghetspunkt">trygghetspunkter</Link>. Hör av er till grannar som kanske har en kamin.
      </p>

      <Faq
        items={[
          {
            q: "Hur håller man värmen vid strömavbrott?",
            a: "Samla familjen i ett litet rum, stäng dörrar och täta fönster med filtar, klä er i lager med ull och mössa, använd sovsäckar och ät och drick ordentligt. Har ni en godkänd eldstad är den den bästa reservvärmen.",
          },
          {
            q: "Får man använda gasolvärmare inomhus?",
            a: "Bara värmare som är gjorda för inomhusbruk, och då med god ventilation, under uppsikt och aldrig medan ni sover. Gasolvärmare förbrukar syre och kan bilda kolmonoxid. Grillar och utomhuskök får aldrig användas inomhus.",
          },
          {
            q: "Fungerar fjärrvärme vid strömavbrott?",
            a: "Fjärrvärmeverken har ofta reservkraft, men cirkulationspumpen och styrningen i ditt hus behöver vanligtvis el. Därför kan elementen kallna även om fjärrvärmen levereras.",
          },
        ]}
      />
    </>
  );
}
