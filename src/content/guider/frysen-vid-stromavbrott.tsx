import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Livsmedelsverket: Elavbrott – så gör du med maten i frysen", url: "https://www.livsmedelsverket.se/livsmedel-och-innehall/tillagning-forvaring-hallbarhet/forvaring/" },
  { name: "Livsmedelsverket: Elavbrott – så gör du med maten i kylskåpet", url: "https://www.livsmedelsverket.se/livsmedel-och-innehall/tillagning-forvaring-hallbarhet/elavbrott--sa-gor-du-med-maten-i-kylskapet/" },
  { name: "Livsmedelsverket: Frysa mat", url: "https://www.livsmedelsverket.se/livsmedel-och-innehall/tillagning-forvaring-hallbarhet/frysa-mat/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En full frys som hålls stängd kan hålla kylan i upp till två dygn vid ett strömavbrott, enligt
        Livsmedelsverket.</strong> Det viktigaste du gör är alltså att låta bli att öppna den. När strömmen kommer
        tillbaka avgör du med ögon, näsa och fingrar vad som kan frysas in igen, och vad som behöver tillagas eller
        slängas.
      </p>

      <h2>Hur länge håller maten i frysen utan ström?</h2>
      <p>
        Hur länge kylan räcker beror på hur full frysen är och hur ofta den öppnas. En full frys håller kylan längre än
        en halvtom, eftersom de frysta varorna kyler varandra. Varje gång du öppnar dörren släpps kall luft ut.
      </p>
      <ul>
        <li>Håll frysen stängd så länge strömmen är borta.</li>
        <li>Skriv om möjligt upp när avbrottet började, så vet du hur lång tid det har gått.</li>
        <li>Har frysen tomma hyllor kan du fylla dem med plastflaskor med vatten redan nu. Det ger mer kyla att ta av,
          och vattnet går att dricka när det har tinat.</li>
      </ul>
      <p>En lagom temperatur i frysen till vardags är –18 °C.</p>

      <h2>Halvtinad mat – får man frysa om den?</h2>
      <p>Livsmedelsverkets råd för det egna hushållet utgår från hur mycket maten har hunnit tina:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hur maten är</th>
              <th>Vad du kan göra</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Halvtinad: lite mjuk men med iskristaller kvar</td>
              <td>Kan frysas in igen. Kvaliteten kan bli något sämre, men säkerheten påverkas inte.</td>
            </tr>
            <tr>
              <td>Helt tinad men fortfarande kylskåpskall</td>
              <td>Frys in igen eller tillaga direkt.</td>
            </tr>
            <tr>
              <td>Tinad och varm i flera timmar</td>
              <td>Rått kött, fågel, fisk och skaldjur samt vissa pålägg och färdiga rätter kan bli farliga. Kasta dem om
                du är osäker.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Mat som har tinats och tillagats går också bra att frysa in igen. Tänk på att maten blir torrare för varje gång.
      </p>

      <h2>Mat som förstörs snabbt</h2>
      <p>
        Rått rött kött, fågelkött, fisk och skaldjur förstörs snabbt om de blir liggande varmt i flera timmar. Det gäller
        också vissa köttpålägg och tillagade maträtter. Sådan mat kan börja lukta och smaka illa och i värsta fall ge
        matförgiftning. Använd den först om den fortfarande är kall, eller kasta den.
      </p>

      <h2>Använd frysen för att rädda kylen</h2>
      <p>
        Kylskåpet blir varmt mycket snabbare än frysen. Livsmedelsverkets råd är att fylla kylen med frysta kylklampar,
        frysta vattenflaskor eller mat från frysen för att bromsa temperaturökningen. Det som tinar i kylen kan sedan
        lagas och ätas.
      </p>
      <p>Utan ström kan du titta, lukta och smaka på maten i kylen om avbrottet har varat</p>
      <ul>
        <li>högst 7 timmar och kylen höll 4 °C från början</li>
        <li>högst 4 timmar och kylen höll 8 °C från början.</li>
      </ul>
      <p>
        Ställ därför kylen på 4 °C till vardags och ha en kyltermometer som inte behöver el. Är det några plusgrader
        eller kallare ute kan du också förvara mat utomhus, skyddad från fåglar och andra djur.
      </p>

      <Callout title="Extra försiktighet för gravida, äldre och sjuka" tone="brick">
        <p>
          Livsmedelsverket har särskilda råd om listeria för gravida, sköra äldre och personer med nedsatt
          immunförsvar. Var mer försiktig med kylvaror och färdigmat om någon i hushållet hör till de grupperna.
        </p>
      </Callout>
      <Products ids={["kyltermometer", "kylklampar"]} />

      <h2>Ät i rätt ordning</h2>
      <p>
        Vid ett långt avbrott: ät först det som finns i kylen, sedan det som tinar i frysen och sist förrådet. Mat som
        klarar sig utan kyl finns i guiden om <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>, och
        hur du lagar den när spisen inte fungerar står i{" "}
        <Link href="/guider/laga-mat-utan-el">laga mat utan el</Link>. Vill du kunna köra frysen under ett långt
        avbrott, läs om <Link href="/guider/elverk-for-villan">elverk för villan</Link>.
      </p>

      <h2>Ersättning för förstörd mat</h2>
      <p>
        Har maten förstörts på grund av ett elavbrott kan du ha rätt till skadestånd från elnätsföretaget, och efter
        minst 12 timmar utan el har du dessutom rätt till avbrottsersättning. Läs mer i guiden om{" "}
        <Link href="/guider/avbrottsersattning-vid-stromavbrott">avbrottsersättning vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur länge håller frysen vid strömavbrott?",
            a: "En full frys som hålls stängd kan hålla kylan i upp till två dygn, enligt Livsmedelsverket. En halvfull frys och en frys som öppnas ofta håller kortare tid.",
          },
          {
            q: "Kan man frysa om mat som har tinat?",
            a: "Ja, om den fortfarande har iskristaller eller känns kylskåpskall. Kvaliteten kan bli sämre, men säkerheten påverkas inte. Rått kött, fågel och fisk som har varit varmt i flera timmar ska inte frysas om.",
          },
          {
            q: "Ska man öppna frysen och kolla maten under ett strömavbrott?",
            a: "Nej, håll den stängd så länge som möjligt. Ta bara ut det du behöver för att kyla kylskåpet eller för att äta, och stäng snabbt.",
          },
        ]}
      />
    </>
  );
}
