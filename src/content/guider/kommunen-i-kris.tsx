import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Samhällets ansvar", url: "https://www.krisinformation.se/detta-gor-samhallet/mer-om-sveriges-krishanteringssystem/samhallets-ansvar/" },
  { name: "Krisinformation.se: Trygghetspunkter", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/trygghetspunkter/" },
  { name: "Myndigheten för civilt försvar: Kommunala trygghetspunkter", url: "https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/befolkningsskydd/utrymning/kommunala-trygghetspunkter/" },
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
  { name: "Livsmedelsverket: Nödvattenplanering", url: "https://www.livsmedelsverket.se/beredskap/beredskap-inom-dricksvattenforsorjning/guider-handbocker-och-rad-i-dricksvattenberedskap/nodvattenplanering/" },
  { name: "Myndigheten för civilt försvar: Kommunens arbete med krisberedskap", url: "https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/beredskap-for-aktorer/beredskap-for-kommuner-och-regioner/overgripande-processer-kommunens-arbete-med-krisberedskap/" },
  { name: "Krisinformation.se: Lättläst – Så hanterar Sverige kriser", url: "https://www.krisinformation.se/lattlast-svenska/sveriges-beredskap/lattlast-sa-hanterar-sverige-kriser/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Kommunen är grunden i samhällets krisberedskap: den ska se till att skola, äldreomsorg och andra
        viktiga verksamheter fungerar, samordna arbetet i kommunen och ge stöd till dem som drabbas.</strong> Vid
        till exempel ett långt strömavbrott eller störningar i vattnet kan kommunen också öppna trygghetspunkter och
        ställa ut nödvatten. Men kommunens hjälp är till för att komplettera din egen hemberedskap, inte ersätta den.
        Här går vi igenom vad du kan räkna med och vad du gör själv.
      </p>

      <h2>Kommunens ansvar i en kris</h2>
      <p>
        Krisberedskapen i Sverige bygger på några principer. Enligt ansvarsprincipen har den som ansvarar för något i
        vardagen samma ansvar i en kris. Kommunen fortsätter alltså att sköta till exempel skola och äldreomsorg.
        Närhetsprincipen innebär att en kris hanteras där den inträffar, av dem som står närmast. Därför är det i
        första hand den drabbade kommunen och regionen som leder arbetet, och staten kommer in först när de lokala
        resurserna inte räcker.
      </p>
      <p>Enligt krisinformation.se ska kommunen bland annat:</p>
      <ul>
        <li>se till att viktiga verksamheter fortsätter att fungera</li>
        <li>samordna arbetet mellan myndigheter, företag, föreningar och andra aktörer</li>
        <li>ha planer för hur olika kriser ska hanteras och öva på dem</li>
        <li>ge stöd till personer som drabbas av en allvarlig händelse</li>
      </ul>
      <p>
        Varje kommun har dessutom en krisledningsnämnd som kan träda i funktion vid en extraordinär händelse. Vid
        sådana händelser ska kommunen också verka för att informationen till allmänheten samordnas. Andra delar
        ligger på andra aktörer: regionen ansvarar bland annat för sjukvård och kollektivtrafik, och länsstyrelsen
        samordnar när flera kommuner drabbas.
      </p>

      <h2>Trygghetspunkter: vad du kan få där</h2>
      <p>
        <Link href="/fakta/trygghetspunkt">Trygghetspunkter</Link> är samlingsplatser som kommuner kan öppna vid
        allvarliga händelser och kriser, och som enligt Myndigheten för civilt försvar ska kunna fungera även vid höjd
        beredskap och krig. En trygghetspunkt är bemannad och drivs av kommunen. Myndigheten rekommenderar att den
        erbjuder:
      </p>
      <ul>
        <li>skydd mot väder och vind</li>
        <li>information om vad som har hänt och vad samhället gör</li>
        <li>dricksvatten och något varmt att dricka</li>
        <li>möjlighet att ladda mobilen och annan elektronik</li>
        <li>första hjälpen-kit, toalett och belysning</li>
        <li>information om närmaste öppna skyddsrum, apotek, sjukvård, drivmedel och livsmedelsbutik</li>
        <li>möjlighet att larma 112</li>
      </ul>
      <p>
        Vad som faktiskt finns på plats kan variera beroende på vad som har hänt. Enligt Myndigheten för civilt
        försvar finns det i dag inget lagkrav på att kommuner ska ha trygghetspunkter, men en statlig utredning har
        föreslagit ett sådant krav. Därför skiljer det sig mellan kommuner, och det är kommunen som bestämmer var
        punkterna ligger.
      </p>
      <Callout title="Trygghetspunkten är främst till för de mest utsatta" tone="straw">
        <p>
          Krisinformation.se skriver att trygghetspunkternas viktigaste uppgift är att stödja de mest utsatta, som
          äldre, personer med funktionsnedsättning och barn. Den som klarar sig bra i vardagen bör kunna klara sig
          själv en tid. Ju bättre beredskap var och en har, desto mer av samhällets hjälp kan gå till dem som behöver
          den mest.
        </p>
      </Callout>

      <h2>Nödvatten när kranvattnet inte fungerar</h2>
      <p>
        Om dricksvattnet slutar fungera är det kommunen som har det övergripande ansvaret för att planera{" "}
        <Link href="/fakta/nodvatten">nödvatten</Link> i sitt område, och vattenleverantören ska leverera det enligt
        kommunens plan. I praktiken kan kommunen ställa ut vattentankar på bestämda platser, dit du går och hämtar
        vatten i egna kärl.
      </p>
      <ul>
        <li>
          <strong>Ha dunkar hemma.</strong> Du behöver något att bära vattnet i. Använd dunkar som är gjorda för
          dricksvatten. Flera mindre dunkar är lättare att bära än en stor – läs mer i guiden om att{" "}
          <Link href="/guider/valj-vattendunk">välja vattendunk</Link>.
        </li>
        <li>
          <strong>Räkna med begränsade mängder.</strong> Myndigheten för civilt försvar skriver att du kan behöva
          räkna med att bara få hämta begränsade mängder, eftersom vattnet ska räcka till så många som möjligt.
        </li>
        <li>
          <strong>Ha ett eget lager.</strong> En vuxen behöver tre till fem liter vatten per dygn för att dricka,
          laga mat och sköta den enklaste hygienen. Se <Link href="/guider/hur-mycket-vatten-behover-man">hur
          mycket vatten du behöver</Link>.
        </li>
        <li>
          <strong>Följ kommunens besked.</strong> Om kommunen ger en{" "}
          <Link href="/fakta/kokningsrekommendation">kokningsrekommendation</Link> ska vattnet kokas innan du dricker
          det eller lagar mat med det. Så gör du i guiden om att <Link href="/guider/koka-vatten">koka vatten</Link>.
        </li>
      </ul>
      <Products ids={["vattendunk"]} />

      <h2>Information från kommunen</h2>
      <p>
        Var din kommun tänker öppna trygghetspunkter eller ställa ut vattentankar framgår av kommunens webbplats, och
        du kan också kontakta kommunen och fråga. Ta reda på det innan något händer, och skriv upp adresserna på
        papper – mobilen och internet kan sluta fungera vid ett långt strömavbrott.
      </p>
      <p>Under en pågående kris kan du hålla dig informerad via:</p>
      <ul>
        <li>kommunens webbplats</li>
        <li>
          Sveriges Radio P4, som är <Link href="/fakta/p4-beredskapskanal">beredskapskanal</Link> – ha en radio som
          går på batteri eller vev
        </li>
        <li><Link href="/fakta/krisinformation-se">krisinformation.se</Link> och appen Krisinformation</li>
        <li><Link href="/fakta/113-13">113 13</Link> för att få eller lämna information om allvarliga olyckor och kriser</li>
      </ul>
      <p>
        Ring 112 bara vid fara för liv, hälsa, egendom eller miljö. Mer om radio och andra kanaler finns i guiden om{" "}
        <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <h2>Stöd efter en allvarlig händelse</h2>
      <p>
        Efter en allvarlig händelse kan kommunen ordna krisstöd – medmänskligt, praktiskt och psykologiskt stöd i det
        akuta skedet. Funktionen kallas ofta POSOM. Enligt Myndigheten för civilt försvar finns ingen särskild
        skyldighet för kommunen att erbjuda krisstöd, men socialtjänstlagen ger kommunen ett allmänt ansvar för stöd
        till människor i kommunen. Hur det är ordnat skiljer sig därför åt. Mår du dåligt efter en händelse kan du
        alltid ringa 1177 för råd, och vid akut fara 112.
      </p>

      <h2>Det här gör du själv</h2>
      <ol>
        <li>Ta reda på om din kommun har trygghetspunkter och var de ligger.</li>
        <li>Läs vad kommunen skriver om nödvatten och var tankar kan ställas ut.</li>
        <li>Skaffa dunkar för dricksvatten och ett eget vattenlager.</li>
        <li>Skriv ner adresser och telefonnummer på papper och lägg i krislådan.</li>
        <li>
          Bygg upp en hemberedskap för minst en vecka – börja med{" "}
          <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link> eller{" "}
          <Link href="/checklista">checklistan</Link>.
        </li>
        <li>
          Tänk på grannar som kan behöva hjälp att ta sig till en trygghetspunkt eller att bära hem vatten, och lägg in
          det i <Link href="/guider/krisplan-for-familjen">familjens krisplan</Link>.
        </li>
      </ol>

      <Faq
        items={[
          {
            q: "Vad är en trygghetspunkt?",
            a: "En samlingsplats som kommunen kan öppna vid allvarliga händelser och kriser. Där kan du till exempel få information, dricksvatten, ladda mobilen och larma 112. Vad som finns varierar, och alla kommuner har inte trygghetspunkter.",
          },
          {
            q: "Var hittar jag min kommuns trygghetspunkter?",
            a: "På kommunens webbplats, eller genom att kontakta kommunen och fråga. Ta reda på det i förväg och skriv upp adressen på papper.",
          },
          {
            q: "Vem ansvarar för nödvatten?",
            a: "Kommunen har det övergripande ansvaret för att planera nödvatten, och vattenleverantören ska leverera det enligt kommunens plan. Kommunen kan ställa ut tankar på bestämda platser, och du hämtar vattnet i egna dunkar.",
          },
        ]}
      />
    </>
  );
}
