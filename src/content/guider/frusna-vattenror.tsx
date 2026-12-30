import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "NSVA: Skydda vattenmätaren mot frost", url: "https://nsva.se/mitt-vatten/vattenmatare/skydda-vattenmataren-mot-frost/" },
  { name: "NSVA: Vattenmätaren har fryst sönder", url: "https://nsva.se/mitt-vatten/om-nagot-gar-snett/vattenmataren/vattenmataren-har-fryst-sonder/" },
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Vattenledningar och vattenmätare fryser sönder när de sitter i ett utrymme som blir kallare än noll
        grader – vatten som fryser utvidgar sig och spräcker rör och mätare.</strong> Det bästa skyddet är att
        vattenmätaren sitter i ett uppvärmt utrymme och att du håller koll när det är sträng kyla eller strömavbrott.
        Har något redan frusit sönder: stäng ventilerna direkt för att undvika en vattenskada.
      </p>

      <h2>Var fryser det först?</h2>
      <ul>
        <li>vattenmätare i ouppvärmd källare, garage, förråd eller krypgrund</li>
        <li>ledningar längs ytterväggar och i dåligt isolerade utrymmen</li>
        <li>utekranar och ledningar till uthus</li>
        <li>fritidshus som står ouppvärmda med vattnet på.</li>
      </ul>
      <p>
        Vid ett strömavbrott på vintern kan det gå fort. Enligt VA-bolaget NSVA tar det bara några timmar innan värmen
        sjunker, och då ska du kontrollera vattenmätaren regelbundet.
      </p>

      <h2>Så förebygger du frusna rör</h2>
      <ol>
        <li><strong>Håll mätarplatsen uppvärmd.</strong> Vattenmätaren ska sitta frostfritt. Sitter den där den kan
          frysa ska den flyttas – ta hjälp av en vvs-firma.</li>
        <li><strong>Isolera</strong> ledningar som går genom kalla utrymmen.</li>
        <li><strong>Lär dig var avstängningsventilerna sitter</strong>, både huvudkranen och ventilerna vid mätaren, och
          kontrollera att de går att vrida.</li>
        <li><strong>Stäng och töm utekranar</strong> inför vintern om de inte är frostfria.</li>
        <li><strong>Se över fritidshuset</strong>: står det ouppvärmt bör vattnet vara avstängt och ledningarna tömda.
          Se <Link href="/guider/stanga-sommarstugan">stänga ner sommarstugan inför vintern</Link>.</li>
      </ol>
      <Callout title="Ditt ansvar som husägare" tone="fog">
        VA-bolaget äger vattenmätaren, men fastighetsägaren ansvarar för ledningarna på tomten och för att skydda mätaren
        mot frost. Fryser mätaren sönder brukar du få betala för en ny enligt kommunens VA-taxa.
      </Callout>
      <Products ids={["rorisolering", "inomhustermometer"]} />

      <h2>Om vattnet slutar komma – röret har frusit</h2>
      <ol>
        <li>Kontrollera om det gäller hela huset eller bara en kran. Fråga grannen eller kolla VA-bolagets driftinfo –
          det kan vara ett avbrott i nätet.</li>
        <li>Om mätaren eller ett rör har frusit: värm upp utrymmet försiktigt, till exempel med ett element eller en
          varmluftsfläkt.</li>
        <li><strong>Använd aldrig öppen låga</strong>, som en gasolbrännare eller ett tändstål, eftersom det är
          brandfarligt.</li>
        <li>När det har tinat: isolera mätaren och ledningen så att det inte händer igen.</li>
      </ol>

      <h2>Om röret eller mätaren har frusit sönder</h2>
      <ol>
        <li><strong>Stäng avstängningsventilerna</strong> så fort som möjligt för att stoppa läckan.</li>
        <li>Låt en vvs-firma kontrollera och provtrycka installationen. Även andra delar kan ha fått frysskador.</li>
        <li>Kontakta VA-bolaget eller kommunen för en ny vattenmätare. Den sätts upp först när installationen är
          säker.</li>
        <li>Kontakta ditt försäkringsbolag om det blivit en vattenskada, och fotografera skadorna.</li>
      </ol>

      <h2>Vid ett långt strömavbrott på vintern</h2>
      <p>
        Blir huset riktigt kallt kan det vara klokt att stänga huvudkranen och tömma ledningarna innan de fryser. Försök
        först hålla värmen i ett rum, se <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid
        strömavbrott</Link>. Ha alltid dricksvatten hemma om kranvattnet försvinner – se{" "}
        <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten behöver man</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur tinar man en frusen vattenmätare?",
            a: "Värm upp utrymmet försiktigt, till exempel med ett element eller en varmluftsfläkt, och isolera sedan mätaren och ledningen. Använd aldrig öppen låga, eftersom det är brandfarligt. Om mätaren har spruckit ska du stänga ventilerna och kontakta VA-bolaget.",
          },
          {
            q: "Vem betalar för en sönderfrusen vattenmätare?",
            a: "Fastighetsägaren ansvarar för att skydda vattenmätaren mot frost. Fryser den sönder brukar du debiteras för en ny enligt kommunens VA-taxa. En vattenskada kan ersättas av försäkringen, beroende på villkoren.",
          },
          {
            q: "Vad gör jag om ett vattenrör har spruckit?",
            a: "Stäng huvudkranen eller avstängningsventilerna direkt. Kontakta sedan en vvs-firma som kan kontrollera och provtrycka installationen, och ring ditt försäkringsbolag om det har blivit en vattenskada.",
          },
        ]}
      />
    </>
  );
}
