import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tvätt och toalett i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/hygien-tvatt-och-toalett/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Regnvatten är gratis och kan räcka långt till allt utom att dricka</strong>: att spola toaletten, tvätta
        sig, diska och vattna odlingen. En regntunna under stupröret är en av de billigaste investeringarna i
        hemberedskapen, och den sparar dricksvatten till det som verkligen behövs.
      </p>

      <h2>Hur mycket regnvatten kan man samla?</h2>
      <p>
        Det beror på takets yta och hur mycket det regnar. En enkel räkneregel: <strong>en millimeter regn på en
        kvadratmeter tak ger ungefär en liter vatten</strong>. Ett skyfall på 10 millimeter över ett tak på 50
        kvadratmeter kan alltså ge runt 500 liter – betydligt mer än en vanlig regntunna rymmer.
      </p>

      <h2>Så kommer du igång</h2>
      <ul>
        <li>Ställ en tunna med lock under ett stuprör. Lock hindrar löv, insekter och barn från att komma åt vattnet.</li>
        <li>En stupröravledare leder vattnet till tunnan och släpper resten när tunnan är full.</li>
        <li>Ställ tunnan på en stadig sockel så att du kan få in en hink eller kanna under kranen.</li>
        <li>Töm tunnan inför vintern så att den inte fryser sönder.</li>
      </ul>
      <Products ids={["regntunna"]} />

      <h2>Kan man dricka regnvatten?</h2>
      <p>
        Inte utan rening. Regnvatten från tak kan innehålla fågelspillning, löv, partiklar och ämnen från takmaterialet.
        Använd det i första hand till toalett, hygien och disk. I en nödsituation kan regnvatten göras drickbart genom
        att filtrera bort partiklar och sedan <Link href="/guider/koka-vatten">koka det</Link> – men vatten från tak med koppar, tjärpapp eller gamla material kan
        innehålla ämnen som inte försvinner. Läs mer om{" "}
        <Link href="/guider/vattenfilter-for-kris">vattenfilter och rening</Link>.
      </p>

      <Callout title="Spara dricksvattnet" tone="fog">
        <p>
          En toalettspolning tar flera liter. Har avloppet fungerat men inte vattnet kan du spola med en hink regnvatten
          i stället för med det lagrade dricksvattnet. Fungerar inte avloppet ska du inte spola alls – se{" "}
          <Link href="/guider/toalett-utan-vatten">toalett utan vatten</Link>.
        </p>
      </Callout>

      <h2>Använd tunnan i vardagen</h2>
      <p>
        Regnvatten är perfekt till trädgården och växthuset. Använder du tunnan hela sommaren vet du att den fungerar
        när den behövs. Har du en odling blir den dessutom en del av matberedskapen – se guiden om att{" "}
        <Link href="/guider/odla-sjalv-for-beredskap">odla själv</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Kan man dricka regnvatten i Sverige?",
            a: "Inte utan rening. Regnvatten från tak kan innehålla bakterier och ämnen från takmaterialet. Använd det i första hand till toalett, hygien och disk.",
          },
          {
            q: "Hur mycket regnvatten kan man samla från taket?",
            a: "Ungefär en liter per kvadratmeter takyta och millimeter regn. 10 millimeter regn på 50 kvadratmeter tak ger alltså runt 500 liter.",
          },
        ]}
      />
    </>
  );
}
