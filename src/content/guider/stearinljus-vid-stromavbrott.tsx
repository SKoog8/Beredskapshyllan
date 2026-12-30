import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Brandsäkerhet vid kris och krig", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandsakerhet-i-hemmet/brandsakerhet-vid-kris-och-krig/" },
  { name: "Brandskyddsföreningen: Levande ljus och belysning", url: "https://www.brandskyddsforeningen.se/brandsakerhet-i-hemmet/levande-ljus-och-belysning/" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
  { name: "Krisinformation.se: Strömavbrott", url: "https://www.krisinformation.se/din-beredskap/rad-vid-kriser/stromavbrott/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Stearinljus och värmeljus fungerar som reservljus vid strömavbrott, men bara på ett underlag som inte kan
        brinna, långt från textilier och aldrig utan uppsikt.</strong> Levande ljus är en vanlig orsak till bostadsbränder.
        Använd därför lampor med batteri som huvudljus och ha ljusen som komplement.
      </p>

      <h2>Så använder du levande ljus säkert</h2>
      <p>
        Vid ett strömavbrott tänder man fler ljus än vanligt, på nya ställen och kanske i flera rum. Det är då det är lätt
        att glömma ett. Gör så här:
      </p>
      <ul>
        <li>Ställ ljusen stadigt i stakar som inte kan brinna, till exempel av keramik, sten eller metall.</li>
        <li>Håll avstånd till gardiner, filtar, papper och annat brännbart. Tänk extra på det om ni har hängt upp filtar
          för att hålla värmen.</li>
        <li>Dekorera bara med sådant som inte brinner: sand, sten, glas eller snäckor.</li>
        <li>Lämna aldrig ett rum med tända ljus. Utse en person som ansvarar för att släcka.</li>
        <li>Lämna aldrig barn ensamma med levande ljus, och håll husdjur borta.</li>
        <li>Somna inte med tända ljus. Byt till ficklampa innan ni lägger er.</li>
      </ul>

      <h2>Värmeljus: ställ dem inte tätt ihop</h2>
      <p>
        Brandskyddsföreningen avråder från att ställa många värmeljus tätt tillsammans på en bricka eller ett fat.
        Värmen från ljusen kan göra att de börjar brinna som en enda stor låga. Låt varje värmeljus stå i en egen hållare,
        med luft emellan.
      </p>

      <Callout title="Marschaller hör inte hemma inomhus" tone="brick">
        <p>
          Använd bara marschaller utomhus. Flytta dem aldrig när de brinner, och släck genom att kväva lågan med ett lock
          eller en plåt. Använd aldrig vatten eller snö – då kan innehållet slungas upp explosionsartat.
        </p>
      </Callout>

      <h2>Kan man värma ett rum med värmeljus?</h2>
      <p>
        Bara lite. Levande ljus ger enligt Myndigheten för civilt försvar ljus och även lite värme, men de ersätter inte
        en riktig värmekälla. Många ljus i ett litet rum ökar dessutom brandrisken och försämrar luften. Samla hellre
        alla i ett rum, täta springor och använd filtar och sovsäckar. Så gör ni steg för steg i guiden{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>.
      </p>

      <h2>Bättre huvudljus: pannlampa och lykta</h2>
      <p>
        En pannlampa per person och en batterilykta i köket räcker för det mesta. De går att bära, kan tändas av barn och
        börjar inte brinna om de välter. Läs mer om att{" "}
        <Link href="/guider/valj-pannlampa">välja pannlampa</Link> och om{" "}
        <Link href="/guider/batterier-for-beredskap">vilka batterier som passar i förrådet</Link>.
      </p>
      <Products ids={["pannlampa", "led-lykta", "led-ljus"]} />

      <h2>Hur många ljus behöver man hemma?</h2>
      <p>
        Brinntiden står på förpackningen, så räkna på den. Ett exempel: vill ni ha två ljus tända fyra timmar per kväll i
        sju dagar behöver ni 56 brinntimmar. Med ljus som brinner i sju timmar blir det åtta stycken. Har ni lampor med
        batterier räcker det gott med färre. Förvara ljusen svalt och lägg tändstickor eller en tändare bredvid, torrt
        och utom räckhåll för barn.
      </p>

      <h2>Har ni brandskyddet på plats?</h2>
      <p>
        Vid en större kris kan det ta längre tid att få hjälp av räddningstjänsten. Det här bör finnas hemma:
      </p>
      <ul>
        <li>minst en fungerande brandvarnare på varje våningsplan – kontrollera att den går på batteri eller har
          batteribackup</li>
        <li>minst en brandsläckare, och kunskap om hur den används</li>
        <li>en brandfilt som är lätt att nå.</li>
      </ul>
      <p>
        Börjar det brinna: rädda, varna, larma 112 och släck bara om du kan göra det utan att utsätta dig för fara.
      </p>

      <Faq
        items={[
          {
            q: "Är det farligt att använda stearinljus vid strömavbrott?",
            a: "Det går bra om ljusen står stadigt på ett underlag som inte kan brinna, långt från textilier, och alltid under uppsikt. Använd lampor med batteri som huvudljus, eftersom levande ljus är en vanlig orsak till bostadsbränder.",
          },
          {
            q: "Varför ska man inte ställa många värmeljus tätt ihop?",
            a: "Värmen från ljusen kan göra att de börjar brinna som en enda stor låga. Ställ varje värmeljus i en egen hållare med luft emellan.",
          },
          {
            q: "Kan man värma upp ett rum med värmeljus?",
            a: "Levande ljus ger bara lite värme och ersätter inte en riktig värmekälla. Samla alla i ett rum, täta springor och använd filtar och sovsäckar i stället.",
          },
        ]}
      />
    </>
  );
}
