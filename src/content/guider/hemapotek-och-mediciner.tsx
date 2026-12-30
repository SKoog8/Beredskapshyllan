import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
];

export default function Content() {
  return (
    <>
      <p>
        I en kris kan det vara svårt att komma till apoteket eller vårdcentralen, och vården kommer att prioritera de
        svårast sjuka. Därför behöver du kunna ta hand om enklare skador och sjukdomar själv – och ha dina mediciner
        hemma i god tid.
      </p>

      <h2>Mediciner för en månad</h2>
      <p>
        Myndigheten för civilt försvar rekommenderar att du som brukar få mediciner eller förbrukningsartiklar utskrivna
        av vården har hemma så att det räcker i <strong>en månad</strong> – alltså längre än resten av
        hemberedskapen. Leveranser av läkemedel kan påverkas längre än en vecka.
      </p>
      <ul>
        <li>Förnya recept i god tid, innan det tar slut.</li>
        <li>Hämta ut nästa förpackning när du har ungefär en månad kvar, om reglerna för ditt recept tillåter det.</li>
        <li>Fråga din läkare eller ditt apotek om vad som gäller för just dina läkemedel.</li>
        <li>Behöver något förvaras kallt? Ta reda på hur länge det tål rumstemperatur.</li>
        <li>Ha en papperslista över alla mediciner och doser – mobilen kan vara urladdad.</li>
      </ul>
      <Callout title="Glöm inte förbrukningsartiklar" tone="brick">
        <p>
          Teststickor, pennkanyler, stomimaterial, inkontinensskydd och batterier till hörapparater tar också slut. Ha
          marginal på allt du använder varje dag.
        </p>
      </Callout>

      <h2>Checklista för hemapoteket</h2>
      <h3>Sår och skador</h3>
      <ul>
        <li>Plåster i olika storlekar och skavsårsplåster</li>
        <li>Sterila kompresser, tryckförband och elastisk binda</li>
        <li>Sårtvätt eller koksaltlösning</li>
        <li>Sax, pincett och engångshandskar</li>
        <li>En värmefilt (räddningsfilt)</li>
      </ul>
      <h3>Receptfria läkemedel</h3>
      <ul>
        <li>Febernedsättande och smärtstillande, till vuxna och barn</li>
        <li>Vätskeersättning vid magsjuka</li>
        <li>Allergimedicin om någon i familjen behöver det</li>
        <li>Salva mot klåda och insektsbett</li>
        <li>Nässpray och halstabletter</li>
      </ul>
      <h3>Övrigt</h3>
      <ul>
        <li>Febertermometer som går på batteri</li>
        <li>Handsprit och tvål</li>
        <li>Munskydd</li>
        <li>Extra glasögon eller linser</li>
      </ul>
      <p>
        Läs alltid bipacksedeln och följ doseringen, och fråga apoteket om du är osäker på vad som passar dig eller
        barnen. Förvara läkemedel oåtkomligt för barn och lämna gamla läkemedel till apoteket.
      </p>
      <Products ids={["forsta-hjalpen", "febertermometer", "dosett"]} />

      <h2>Lär dig första hjälpen</h2>
      <p>
        Saker på en hylla gör störst nytta om du vet hur de ska användas. En kurs i hjärt-lungräddning och första hjälpen
        tar några timmar och kan rädda liv – i en kris eller en helt vanlig dag. Kurser ordnas av bland annat
        Röda Korset, Civilförsvarsförbundet och många arbetsgivare.
      </p>
      <p>
        Mer om hygien när vattnet är borta hittar du i guiden{" "}
        <Link href="/guider/toalett-utan-vatten">toalett utan vatten</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket medicin ska man ha hemma?",
            a: "Myndigheten för civilt försvar rekommenderar att du som får mediciner eller förbrukningsartiklar utskrivna av vården har så att det räcker en månad.",
          },
          {
            q: "Vad ska finnas i ett hemapotek?",
            a: "Plåster, kompresser och tryckförband, sårtvätt, sax och pincett, febertermometer, febernedsättande och smärtstillande läkemedel, vätskeersättning samt det familjen behöver för allergier och andra kända besvär.",
          },
        ]}
      />
    </>
  );
}
