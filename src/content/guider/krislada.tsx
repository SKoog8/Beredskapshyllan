import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/din-beredskap/hemberedskap/" },
  { name: "Röda Korset: Krislådan", url: "https://www.rodakorset.se/var-hjalp-i-sverige/krisberedskap/krisladan/" },
  { name: "Myndigheten för civilt försvar: Medicin för en månad hemma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/medicin-for-en-manad-hemma/" },
  { name: "Riksbanken: Rekommendationer till allmänheten", url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En krislåda är en samling saker som gör att hushållet klarar sig hemma i minst en vecka utan el, vatten
        i kranen eller möjlighet att handla.</strong> Myndigheten för civilt försvar (MCF) kallar det grunderna i{" "}
        <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap</Link>: vatten, mat som inte behöver kyl, värme,
        ljus, en radio som fungerar utan el, kontanter och mediciner. Här är hela listan, sorterad efter vad du behöver
        först, med de mängder myndigheterna rekommenderar.
      </p>
      <p>
        Det behöver inte vara en låda. Det mesta har du troligen redan hemma, utspritt i skafferi, garderob och
        förråd. Det viktiga är att du vet var sakerna finns och att de räcker en vecka.
      </p>

      <h2>Checklista: det här ska finnas i krislådan</h2>

      <h3>Vatten</h3>
      <ul>
        <li>
          <strong>Dricksvatten i flaskor eller dunkar</strong> – räkna med 3–5 liter per person och dygn, enligt
          krisinformation.se. Läs mer i <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten du
          behöver</Link>.
        </li>
        <li>
          <strong>En tom dunk</strong> att hämta nödvatten i om kommunen delar ut vatten.
        </li>
        <li>Vattenreningstabletter eller ett sätt att koka vatten.</li>
      </ul>

      <h3>Mat</h3>
      <ul>
        <li>
          <strong>Mat som inte behöver kyl eller frys</strong> och som kan ätas direkt eller lagas med lite vatten:
          konserver, knäckebröd, gryn, pasta, pulvermos, nötter, torkad frukt och sylt. Se exempel i{" "}
          <Link href="/guider/krismat-for-en-vecka">krismat för en vecka</Link>.
        </li>
        <li>Stormkök eller campingkök med bränsle och tändstickor – MCF råder att helst använda det utomhus.</li>
        <li>Manuell konservöppnare.</li>
        <li>Mat till barn och husdjur om ni har det.</li>
      </ul>

      <h3>Värme</h3>
      <ul>
        <li>Sovsäckar, filtar och liggunderlag.</li>
        <li>Varma kläder i lager: ullplagg, mössor, vantar och halsdukar.</li>
        <li>
          Stearinljus, värmeljus och tändstickor. En alternativ värmekälla om ni har möjlighet – läs om{" "}
          <Link href="/guider/hall-varmen-vid-stromavbrott">hur du håller värmen vid strömavbrott</Link>.
        </li>
      </ul>

      <h3>Ljus, information och laddning</h3>
      <ul>
        <li>
          <strong>Radio som går på batterier, vev eller solcell</strong> – i en kris får du information via Sveriges
          Radio P4. Se <Link href="/guider/valj-vevradio">så väljer du vevradio</Link>.
        </li>
        <li>Ficklampa och pannlampa med extra batterier.</li>
        <li>Laddade powerbanks till mobilen.</li>
        <li>Lista på papper med telefonnummer till familj, grannar, vård, kommun och elbolag.</li>
      </ul>

      <h3>Pengar och papper</h3>
      <ul>
        <li>
          <strong>Kontanter i olika valörer</strong> om kort och Swish slutar fungera. Riksbanken rekommenderar
          ungefär 1 000 kronor per vuxen – se <Link href="/guider/kontanter-hemma">kontanter hemma</Link>.
        </li>
        <li>Id-handling och kopior av viktiga papper.</li>
      </ul>

      <h3>Hälsa och hygien</h3>
      <ul>
        <li>
          <strong>Egna mediciner</strong> – MCF rekommenderar att receptbelagda läkemedel räcker en månad. Läs mer om{" "}
          <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
        </li>
        <li>Första hjälpen-kit: plåster, förband, värktabletter.</li>
        <li>Toalettpapper, våtservetter, handsprit, blöjor och mensskydd.</li>
        <li>
          Plastpåsar eller sopsäckar, hink med lock och strö – för en{" "}
          <Link href="/guider/toalett-utan-vatten">nödtoalett</Link> när det inte går att spola.
        </li>
      </ul>

      <h3>Brandsäkerhet</h3>
      <ul>
        <li>
          Brandvarnare – minst en på varje våningsplan. Krisinformation.se råder dig att testa dem en gång i månaden.
        </li>
        <li>Brandfilt och brandsläckare, gärna en på varje våningsplan.</li>
        <li>
          En <Link href="/guider/kolmonoxidvarnare">kolmonoxidvarnare</Link> om du eldar eller använder gasol inomhus.
        </li>
      </ul>

      <h3>För tiden och humöret</h3>
      <ul>
        <li>Kortlek, spel, böcker och pussel – MCF tar med det i sin checklista, och det gör en lång vecka lättare.</li>
      </ul>

      <Callout title="Vill du se vad just ni saknar?" tone="moss">
        <p>
          Fyll i vad ni har hemma i <Link href="/min-beredskap">Min beredskap</Link> så får du en lista över vad ni ska
          komplettera med, det viktigaste först. Eller bocka av punkterna i{" "}
          <Link href="/checklista">checklistan för hemberedskap</Link> och skriv ut den.
        </p>
      </Callout>

      <h2>Vad ska man köpa först?</h2>
      <p>
        Om du börjar från noll är ordningen ungefär den här: vatten, en radio som fungerar utan el, ljus, mat för en
        vecka och sovsäckar eller filtar. Därefter kontanter, mediciner och ett sätt att laga mat. Mycket går att lösa
        billigt – se <Link href="/guider/hemberedskap-pa-budget">hemberedskap på budget</Link>.
      </p>
      <Products ids={["vevradio", "pannlampa", "vattendunk"]} />

      <h2>Krislåda eller krisväska – vad är skillnaden?</h2>
      <p>
        Krislådan är till för att <em>stanna hemma</em> och klara sig. En{" "}
        <Link href="/guider/krisvaska-packlista">krisväska</Link> är en packad väska om ni måste <em>lämna</em> hemmet
        snabbt, till exempel vid brand eller evakuering. Den innehåller mediciner, id, kontanter, laddare och varma
        kläder, men inte en veckas mat och vatten.
      </p>

      <h2>Så sköter du krislådan</h2>
      <ul>
        <li>
          <strong>Använd och fyll på.</strong> Ät av maten i vardagen och köp ny – så blir inget gammalt. Det kallas{" "}
          <Link href="/fakta/rullande-lager">rullande lager</Link>.
        </li>
        <li>
          <strong>Kontrollera vattnet</strong> ett par gånger om året. Förvara det mörkt och svalt.
        </li>
        <li>
          <strong>Testa lampor och radio</strong> och byt batterier. Ladda powerbankarna.
        </li>
        <li>
          <strong>Säkerhet:</strong> låt inte levande ljus eller kaminer brinna när du sover, och använd aldrig
          stormkök, grill eller gasolvärmare i ett stängt rum utan ventilation.
        </li>
      </ul>

      <Faq
        items={[
          {
            q: "Vad ska finnas i en krislåda?",
            a: "Dricksvatten (3–5 liter per person och dygn), mat som inte behöver kyl, ett sätt att laga mat utan el, sovsäckar och varma kläder, ficklampa, radio som fungerar utan el, extra batterier och powerbanks, kontanter, mediciner, hygienartiklar och en lista med viktiga telefonnummer på papper.",
          },
          {
            q: "Hur länge ska en krislåda räcka?",
            a: "Minst en vecka, enligt Myndigheten för civilt försvar. Receptbelagda mediciner bör räcka en månad.",
          },
          {
            q: "Kan man köpa en färdig krislåda?",
            a: "Ja, flera butiker och organisationer säljer färdiga lådor. De innehåller sällan en veckas vatten och mat för hela familjen, så kontrollera innehållet mot listan och komplettera med det som saknas.",
          },
        ]}
      />
    </>
  );
}
