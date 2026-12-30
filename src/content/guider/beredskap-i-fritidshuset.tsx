import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
  { name: "Myndigheten för civilt försvar: Mängd brandfarlig vätska och gas du får förvara hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/mangd-brandfarlig-vatska-och-gas-du-far-forvara-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett fritidshus kan vara en utmärkt reservbostad i en kris</strong> – med vedspis, brunn och plats att
        odla. Men det kan också vara en fälla om det är vinterstängt, långt bort och saknar förråd. Så gör du stugan
        till en riktig tillgång i beredskapen.
      </p>

      <h2>Stugan som tillflyktsort</h2>
      <p>
        Om ni måste lämna hemmet, eller om staden drabbas hårt av ett långt avbrott, kan det vara skönt att ha ett ställe
        att åka till. Men tänk på:
      </p>
      <ul>
        <li>Kan ni ta er dit? Räcker bränslet i bilen, och är vägen framkomlig på vintern?</li>
        <li>Går huset att värma utan el? En vedspis eller kamin med torr ved är guld värd.</li>
        <li>Finns vatten? En grävd eller borrad brunn kräver oftast el till pumpen.</li>
        <li>Är stugan vinterbonad, eller är vattnet avstängt och ledningarna tömda? Se{" "}
          <Link href="/guider/stanga-sommarstugan">stänga ner sommarstugan inför vintern</Link>.</li>
      </ul>
      <p>
        Följ alltid myndigheternas råd. Om de uppmanar folk att stanna hemma, eller om vägarna behövs för
        utryckningsfordon, är det inte läge att ge sig ut.
      </p>

      <h2>Ett förråd även i stugan</h2>
      <p>
        Ha en grundberedskap på plats så att ni inte behöver packa allt: konserver, knäckebröd, tändstickor, ljus,
        filtar, ett stormkök med bränsle och en radio. Välj sådant som tål att frysa om stugan är ouppvärmd – och
        undvik flaskvatten som kan spricka. Byt ut maten när ni är där på sommaren.
      </p>
      <Callout title="Brunn utan el" tone="fog">
        <p>
          En handpump på brunnen eller en hink med lina kan vara skillnaden mellan att ha vatten och inte. Läs mer om{" "}
          <Link href="/guider/egen-brunn-vid-stromavbrott">egen brunn vid strömavbrott</Link>.
        </p>
      </Callout>
      <Products ids={["stormkok", "batteriradio"]} />

      <h2>Gasol och bränsle</h2>
      <p>
        Många stugor har gasolspis eller gasolkyl. Utan tillstånd får ett hushåll hantera högst 60 liter gasol – och det
        är flaskornas volym som räknas, inte hur mycket gas som finns i dem. En vanlig P11-flaska har en volym på 26
        liter. Förvara flaskorna enligt reglerna, och använd aldrig grill eller utomhusvärmare inomhus.
      </p>

      <h2>Stugan som resurs för fler</h2>
      <p>
        Har ni plats kan stugan bli en trygg plats för släkt och vänner. Kom överens i förväg om vilka som kan komma dit
        och vad var och en tar med. Då räcker förrådet längre – och det är tryggare att vara fler.
      </p>
      <p>
        Mer om värme utan el finns i guiden <Link href="/guider/braskamin-som-reservvarme">braskamin som reservvärme</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Är det bra att åka till sommarstugan i en kris?",
            a: "Det kan vara bra om stugan går att värma utan el, har vatten och ett förråd och om ni kan ta er dit säkert. Följ alltid myndigheternas råd – ibland är det bättre att stanna hemma.",
          },
          {
            q: "Hur mycket gasol får man ha i fritidshuset?",
            a: "Utan tillstånd får ett hushåll hantera högst 60 liter gasol, räknat som flaskornas volym. En P11-flaska har en volym på 26 liter.",
          },
        ]}
      />
    </>
  );
}
