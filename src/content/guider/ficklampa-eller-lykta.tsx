import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Myndigheten för civilt försvar: Brandsäkerhet vid kris och krig", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandsakerhet-vid-kris-och-krig/" },
  { name: "Krisinformation.se: Strömavbrott", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/stromavbrott/" },
  { name: "Kemikalieinspektionen: Lampoljor", url: "https://www.kemi.se/rad-till-privatpersoner/kemikalier-i-hemmet-och-pa-fritiden/lampoljor" },
  { name: "Brandskyddsföreningen: Levande ljus och belysning", url: "https://www.brandskyddsforeningen.se/brandsakerhet-i-hemmet/levande-ljus-och-belysning/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Det bästa ljuset vid strömavbrott är en kombination: en ficklampa eller pannlampa som du bär med dig och
        en batteridriven LED-lykta som lyser upp rummet ni är i.</strong> Ficklampan lyser där du riktar den, lyktan sprider
        ljuset åt alla håll. Myndigheten för civilt försvar rekommenderar ficklampa och pannlampa med extra batterier i
        hemberedskapen. Här går vi igenom skillnaderna och hur du väljer.
      </p>

      <h2>Ficklampa, pannlampa eller lykta – vad är skillnaden?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ljuskälla</th>
              <th>Bäst till</th>
              <th>Tänk på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ficklampa</td>
              <td>Gå mellan rum, leta i förrådet, gå ut i mörkret</td>
              <td>Du har bara en hand fri</td>
            </tr>
            <tr>
              <td>Pannlampa</td>
              <td>Laga mat, packa, ta hand om barn – allt där du behöver båda händerna</td>
              <td>Bländar den du pratar med, använd lågt läge inomhus</td>
            </tr>
            <tr>
              <td>LED-lykta med batteri</td>
              <td>Rumsljus vid matbordet, i badrummet eller där ni sover</td>
              <td>Sämre när du ska se långt bort</td>
            </tr>
            <tr>
              <td>Fotogen- eller oljelampa</td>
              <td>Reservljus om batterierna tar slut</td>
              <td>Öppen låga: brandrisk, kräver ventilation och uppsikt</td>
            </tr>
            <tr>
              <td>Stearinljus och värmeljus</td>
              <td>Komplement och lite stämning</td>
              <td>Vanlig orsak till bostadsbränder, aldrig utan uppsikt</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Ficklampan: den du alltid hittar</h2>
      <p>
        En ficklampa är det första du letar efter när strömmen går, så den ska ligga på en fast plats som alla i hushållet
        känner till – till exempel i en låda i hallen. Ha gärna en till vid sängen. Små barn har ofta lättare för en
        ficklampa än en pannlampa, och den är bra när ni ska gå ut och kontrollera huset eller tomten.
      </p>
      <p>
        Välj en modell som går på samma batterityp som dina andra saker, till exempel AA eller AAA. Då räcker ett
        gemensamt <Link href="/guider/batterier-for-beredskap">batteriförråd</Link> till allt. Kontrollera ficklamporna
        när du ändå går igenom krisförrådet.
      </p>
      <Products ids={["ficklampa"]} />

      <h2>Pannlampan: händerna fria</h2>
      <p>
        En pannlampa är ficklampans praktiska kusin. Den lyser där du tittar och gör att du kan hålla i kastrullen eller
        barnet samtidigt. Hur du väljer en bra modell, med rött läge och låsfunktion, går vi igenom i guiden om{" "}
        <Link href="/guider/valj-pannlampa">pannlampa för hemberedskap</Link>.
      </p>
      <Products ids={["pannlampa"]} />

      <h2>Lyktan: ljus i hela rummet</h2>
      <p>
        En batteridriven LED-lykta ställs på bordet eller hängs i taket och ger ett jämnt ljus i rummet. Det gör det lättare
        att äta, spela spel eller läsa tillsammans, och det känns lugnare än att alla sitter med var sin pannlampa. Den
        ersätter också många av de stearinljus som annars tänds vid strömavbrott – utan öppen låga.
      </p>
      <p>Det här är bra att titta efter när du väljer lykta:</p>
      <ul>
        <li><strong>Flera ljuslägen.</strong> Ett lågt läge räcker oftast inomhus och gör att batterierna räcker längre.</li>
        <li><strong>Brinntid på lågt läge.</strong> Läs tillverkarens uppgift för det läge du kommer att använda mest, inte
          bara för maxläget.</li>
        <li><strong>Strömkälla.</strong> Vanliga batterier fungerar så länge förrådet räcker. En laddbar lykta kan laddas
          från en <Link href="/fakta/powerbank">powerbank</Link> eller en{" "}
          <Link href="/fakta/portabel-kraftstation">portabel kraftstation</Link>, men slutar lysa när de är tomma.</li>
        <li><strong>Krok eller handtag</strong> så att du kan hänga upp den.</li>
      </ul>
      <p>
        Ljusstyrka anges i lumen, som är ett mått på hur mycket ljus lampan sänder ut totalt. Fler lumen betyder mer ljus,
        men för en lykta i ett mörkt rum är det sällan maxläget du behöver.
      </p>
      <Products ids={["led-lykta"]} />

      <h2>Fotogen- och oljelampor: reserv, inte huvudljus</h2>
      <p>
        Myndigheten för civilt försvar nämner fotogenlampa med lampolja eller fotogen som ett alternativ i krisförrådet,
        och påminner om att ha bra ventilation. En sådan lampa fungerar utan batterier, men den har en öppen låga och
        blir varm. Använd den därför som reserv och följ tillverkarens bruksanvisning.
      </p>
      <ul>
        <li>Ställ lampan stadigt, på ett underlag som inte kan brinna och långt från gardiner och annat brännbart.</li>
        <li>Lämna den aldrig utan uppsikt och släck den innan ni somnar.</li>
        <li>Vädra regelbundet i rummet där lampan används.</li>
        <li>Fyll bara på när lampan är släckt och har svalnat.</li>
      </ul>
      <Callout title="Lampolja och barn" tone="brick">
        <p>
          Lampolja och fotogen orsakar varje år allvarliga olyckor med små barn, enligt Kemikalieinspektionen. Förvara
          flaskan så att barn inte ser eller kommer åt den, häll aldrig över oljan i muggar eller läskflaskor och lämna
          inte oljelampor obevakade när små barn är i närheten – inte ens när lampan är släckt. Har ett barn fått i sig
          lampolja: ring 112.
        </p>
      </Callout>
      <p>
        Lyktor och kök som drivs med gasol eller sprit och är gjorda för friluftsliv ska bara användas där tillverkaren
        anger att de får användas. Läs mer om riskerna med <Link href="/fakta/kolmonoxid">kolmonoxid</Link> och om{" "}
        <Link href="/fakta/gasol">gasol</Link> innan du använder något med låga inomhus.
      </p>

      <h2>Levande ljus som komplement</h2>
      <p>
        Stearinljus och värmeljus finns med på myndigheternas listor, och de ger ljus och lite värme. Men levande ljus är
        också en vanlig orsak till bostadsbränder. Ställ dem på ett underlag som inte kan fatta eld, håll avstånd till
        gardiner och lämna dem aldrig utan uppsikt. Fler råd finns i guiden om{" "}
        <Link href="/guider/stearinljus-vid-stromavbrott">stearinljus och värmeljus vid strömavbrott</Link>. Blir det
        kallt inne behövs annat än ljus: läs hur ni{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håller värmen vid strömavbrott</Link>.
      </p>

      <h2>Så mycket ljus behöver hushållet</h2>
      <ul>
        <li>En ficklampa eller pannlampa per person, plus en extra</li>
        <li>En batteridriven LED-lykta till rummet där ni samlas, gärna en till för badrummet</li>
        <li>Extra batterier till allt, av samma typ om det går</li>
        <li>Tändstickor eller tändare om ni har stearinljus eller fotogenlampa</li>
        <li>Fungerande brandvarnare – testa dem innan du behöver dem</li>
      </ul>
      <p>
        Bocka av det du har i <Link href="/checklista">checklistan för hemberedskap</Link>, och läs om hur du får laddning
        att räcka i guiden <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
        En <Link href="/fakta/vevradio">vevradio</Link> har ofta en inbyggd lampa som fungerar som extra reserv.
      </p>
      <Products ids={["vevradio"]} />

      <Faq
        items={[
          {
            q: "Är ficklampa eller lykta bäst vid strömavbrott?",
            a: "Båda behövs. Ficklampan eller pannlampan tar du med dig när du rör dig i huset, och lyktan ger ljus i rummet där ni är. Myndigheten för civilt försvar rekommenderar ficklampa och pannlampa med extra batterier.",
          },
          {
            q: "Får man använda fotogenlampa inomhus?",
            a: "Fotogen- och oljelampor finns med i Myndigheten för civilt försvars tips, med påminnelsen att ha bra ventilation. Följ tillverkarens anvisningar, ställ lampan stadigt och långt från brännbart, lämna den aldrig utan uppsikt och förvara lampoljan utom räckhåll för barn.",
          },
          {
            q: "Ska lyktan vara laddbar eller gå på batterier?",
            a: "Vanliga batterier fungerar så länge du har ett förråd. En laddbar lykta kan laddas från powerbank eller kraftstation men slutar lysa när de är tomma. Många väljer en blandning, eller en lykta som går på samma batterier som ficklamporna.",
          },
        ]}
      />
    </>
  );
}
