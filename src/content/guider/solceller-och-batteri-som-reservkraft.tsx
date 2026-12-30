import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Många tror att solceller på taket ger el vid strömavbrott – men en vanlig solcellsanläggning stängs av
        när elnätet försvinner.</strong> För att solcellerna ska ge reservkraft krävs en växelriktare och ett batteri som
        är byggda för det. Här är skillnaden.
      </p>

      <h2>Varför stänger solcellerna av?</h2>
      <p>
        En nätansluten växelriktare är gjord för att mata ut el på elnätet. När nätet blir strömlöst måste den stänga av
        av säkerhetsskäl, så att den inte matar ström ut på ledningar som elnätsföretagets personal arbetar med. Det
        gäller även om solen skiner – utan rätt utrustning har du ingen el från panelerna.
      </p>

      <h2>Så får du reservkraft från solen</h2>
      <ul>
        <li><strong>Hybridväxelriktare med backup- eller ö-drift:</strong> kan koppla bort huset från nätet och fortsätta
          leverera el från solceller och batteri till vissa kretsar.</li>
        <li><strong>Hembatteri med reservkraftfunktion:</strong> alla hembatterier klarar inte detta. Kontrollera att
          systemet har en backup-funktion och vilka uttag eller grupper som får ström.</li>
        <li><strong>Separat reservkraftcentral:</strong> en del av husets elcentral som försörjs vid avbrott, med till
          exempel kyl, frys, pumpar och belysning.</li>
      </ul>
      <Callout title="Fråga installatören rätt fråga" tone="straw">
        <p>
          Fråga uttryckligen: "Fungerar systemet som reservkraft vid strömavbrott, och vilka delar av huset får el då?"
          Installationen ska alltid göras av ett registrerat elinstallationsföretag.
        </p>
      </Callout>

      <h2>Räcker det på vintern?</h2>
      <p>
        I Sverige producerar solceller väldigt lite i december och januari, särskilt i norr. Ett batteri som laddas
        från nätet eller solen innan ett avbrott kan driva det viktigaste en tid, men räkna inte med att solcellerna håller
        huset varmt en vintervecka. Se systemet som ett sätt att hålla igång kyl, frys, pumpar, belysning och
        kommunikation.
      </p>

      <h2>Billigare alternativ</h2>
      <p>
        Vill du ha reservkraft utan en stor installation räcker ofta en{" "}
        <Link href="/guider/valj-portabel-kraftstation">portabel kraftstation</Link> med en vikbar solpanel för det
        viktigaste. För större behov finns <Link href="/guider/elverk-for-villan">elverk</Link>.
      </p>
      <p>
        Vill du veta mer om hur solceller och batterier kan sänka elräkningen i vardagen har vår systersajt{" "}
        <a href="https://smartstyra.se/guider/solceller-och-batteri" target="_blank" rel="noopener">Smartstyra</a> en
        guide om det.
      </p>
      <Products ids={["kraftstation", "solcellsladdare"]} />

      <Faq
        items={[
          {
            q: "Fungerar solceller vid strömavbrott?",
            a: "En vanlig nätansluten solcellsanläggning stänger av när elnätet försvinner. För att få el vid avbrott krävs en hybridväxelriktare och batteri med backup- eller ö-drift.",
          },
          {
            q: "Kan ett hembatteri ge reservkraft?",
            a: "Bara om systemet har en reservkraftfunktion. Kontrollera med leverantören vilka delar av huset som får el vid ett avbrott.",
          },
        ]}
      />
    </>
  );
}
