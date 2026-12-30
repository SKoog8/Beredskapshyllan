import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
  { name: "Myndigheten för civilt försvar: Förvaring av brandfarliga gaser och vätskor hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/forvaring-av-brandfarliga-gaser-och-vatskor-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Hemberedskap i lägenhet handlar om att få plats med en veckas förråd på liten yta</strong> – och om att
        tänka på sådant som villaägare slipper, som hissar som stannar, trapphus utan ljus och regler för gasol. Det går
        utmärkt att ha bra beredskap i en etta, men det kräver lite planering.
      </p>

      <h2>Hitta plats för förrådet</h2>
      <ul>
        <li><strong>Under sängen:</strong> platta lådor med konserver, knäckebröd och vattenflaskor.</li>
        <li><strong>Garderobens översta hylla:</strong> sovsäckar, filtar och krisväska.</li>
        <li><strong>Köksskåpen:</strong> ett <Link href="/fakta/rullande-lager">rullande lager</Link> av vanlig mat.</li>
        <li><strong>Källarförrådet:</strong> vattendunkar och sådant du sällan behöver. Tänk på att det kan vara svårt att
          ta sig dit i mörker.</li>
      </ul>
      <p>
        Vatten tar mest plats. 21 liter för en person i en vecka motsvarar ungefär två backar med flaskor. Komplettera med
        hopfällbara dunkar som du kan fylla när du hör att något är på väg, och med vattenreningstabletter.
      </p>

      <h2>Lägenhetens särskilda utmaningar</h2>
      <h3>Hiss och trapphus</h3>
      <p>
        Hissen stannar när strömmen går, och trapphuset kan bli helt mörkt. Ha en pannlampa nära dörren. Bor du högt upp
        blir det tungt att bära hem nödvatten – flera mindre dunkar och en dragkärra underlättar.
      </p>
      <h3>Vatten och avlopp</h3>
      <p>
        I höga hus behövs ofta pumpar för att vattnet ska nå de översta våningarna. Vattnet kan alltså försvinna snabbare
        där. Spola inte toaletten om avloppet inte fungerar – det kan svämma över hos grannarna under. Gör hellre en{" "}
        <Link href="/guider/toalett-utan-vatten">nödtoalett</Link>.
      </p>
      <h3>Gasol och matlagning</h3>
      <p>
        I en lägenhet i ett flerbostadshus med flera våningar får du bara ha behållare med brandfarlig gas som rymmer
        högst 5 liter inne i lägenheten, till exempel en liten campingbehållare. Ett spritkök med T-röd är ett enkelt
        alternativ. Laga mat vid ett öppet fönster eller på balkongen, och aldrig med grill inomhus.
      </p>
      <Callout title="Värme i lägenhet" tone="brick">
        <p>
          Lägenheter håller värmen bättre än villor eftersom grannarna värmer väggarna. Samla er ändå i det rum som har
          minst ytterväggar och fönster, och ha sovsäckar hemma. Läs mer om att{" "}
          <Link href="/guider/hall-varmen-vid-stromavbrott">hålla värmen vid strömavbrott</Link>.
        </p>
      </Callout>
      <Products ids={["torrdass-pasar", "vattendunk"]} />

      <h2>Grannarna är din största resurs</h2>
      <p>
        I ett flerbostadshus finns många människor nära. Prata med grannarna om beredskap, byt telefonnummer och ta reda
        på vem som kan behöva hjälp – en äldre granne kanske inte kan gå i trapporna. Bostadsrättsföreningen eller
        hyresvärden kan också ha en plan för skyddsrummet i källaren.
      </p>

      <Faq
        items={[
          {
            q: "Hur får man plats med hemberedskap i en liten lägenhet?",
            a: "Använd ytan under sängen, garderobens översta hylla och källarförrådet. Gör maten till ett rullande lager i köksskåpen och komplettera vattenflaskorna med hopfällbara dunkar och reningstabletter.",
          },
          {
            q: "Får man ha gasol i lägenhet?",
            a: "I ett flerbostadshus med flera våningar får du inne i lägenheten bara ha behållare som rymmer högst 5 liter brandfarlig gas, till exempel en blå campingbehållare.",
          },
          {
            q: "Försvinner vattnet snabbare i höghus?",
            a: "Det kan göra det, eftersom pumpar ofta behövs för att trycka upp vattnet till de övre våningarna. Ha därför vatten lagrat hemma.",
          },
        ]}
      />
    </>
  );
}
