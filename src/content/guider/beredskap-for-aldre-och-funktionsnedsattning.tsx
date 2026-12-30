import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Extra stöd", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/extra-stod/" },
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>För äldre och personer med funktionsnedsättning handlar hemberedskap om att planera för det som gör en
        kris svårare än för andra</strong> – hjälpmedel som behöver el, hemtjänst som kanske inte kommer, mediciner som
        måste förvaras kallt eller information som inte når fram. Med en plan och ett nätverk går det att klara en vecka
        även med större behov.
      </p>

      <h2>Börja med det som kräver el</h2>
      <p>Gör en lista över allt i hemmet som du är beroende av och som behöver ström:</p>
      <ul>
        <li>Andningshjälp, syrgas eller sug</li>
        <li>Elrullstol, lyftanordning eller vårdsäng</li>
        <li>Trygghetslarm</li>
        <li>Hörapparater och laddare</li>
        <li>Mediciner som ska förvaras i kylskåp</li>
      </ul>
      <p>
        Fråga vården eller hjälpmedelscentralen vad som gäller vid strömavbrott, om det finns reservbatterier och vem du
        ska kontakta. En <Link href="/fakta/portabel-kraftstation">portabel kraftstation</Link> kan vara en lösning för
        utrustning som drar lite ström, men kontrollera alltid med vården först.
      </p>
      <Callout title="Medicin för en månad" tone="brick">
        <p>
          Myndigheten för civilt försvar rekommenderar att den som får mediciner och förbrukningsartiklar utskrivna har
          hemma så att det räcker en månad. Läs mer i guiden om{" "}
          <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
        </p>
      </Callout>

      <h2>Bygg ett nätverk</h2>
      <p>
        Det viktigaste för den som har svårt att klara sig själv är människor som vet om det. Bestäm med anhöriga,
        grannar eller vänner vem som kommer och tittar till dig om strömmen går eller telefonen slutar fungera.
        Kommunen och hemtjänsten har också planer för kriser – fråga vad som gäller för dig.
      </p>

      <h2>Anpassa förrådet</h2>
      <ul>
        <li>Välj förpackningar som går att öppna – burkar med öppningsring och flaskor med lätta korkar.</li>
        <li>Ställ förrådet där du når det utan att klättra eller bära tungt.</li>
        <li>Ha vatten i mindre flaskor som är lätta att lyfta.</li>
        <li>Ha extra batterier till hörapparater och laddade reservbatterier till hjälpmedel.</li>
        <li>Placera ficklampor på flera ställen så att du alltid har en nära till hands.</li>
      </ul>
      <Products ids={["ficklampa", "dosett"]} />

      <h2>Information du kan ta till dig</h2>
      <p>
        Myndigheten för civilt försvar har särskilda råd för den som har nedsatt syn, nedsatt hörsel, rörelsehinder,
        intellektuell funktionsnedsättning eller dövblindhet. Har du svårt att höra radion, se till att någon i nätverket
        lovar att berätta om viktiga meddelanden. Läs mer om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad gör jag om mitt hjälpmedel behöver el?",
            a: "Fråga vården eller hjälpmedelscentralen vad som gäller vid strömavbrott och om det finns reservbatterier. Ha en plan för vem du kontaktar, och kontrollera med vården innan du använder en reservkraftkälla.",
          },
          {
            q: "Vem hjälper äldre i en kris?",
            a: "Kommunen har ansvar för hemtjänst och omsorg även i kris, men det kan ta tid. Därför är anhöriga, grannar och vänner som vet om dina behov viktiga.",
          },
        ]}
      />
    </>
  );
}
