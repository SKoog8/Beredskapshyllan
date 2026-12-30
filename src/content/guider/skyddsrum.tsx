import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Skyddsrum", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/bra-att-veta-om-skyddsrum/" },
  { name: "Myndigheten för civilt försvar: Skyddsrumskarta", url: "https://www.mcf.se/sv/verktyg--tjanster/skyddsrumskarta/" },
  { name: "Myndigheten för civilt försvar: Om krisen eller kriget kommer", url: "https://www.mcf.se/sv/rad-till-privatpersoner/broschyren-om-krisen-eller-kriget-kommer/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett skyddsrum är ett förstärkt utrymme som ska skydda människor mot vapenverkan i krig</strong>, till
        exempel tryckvågor, splitter, brand och radioaktivt nedfall. Sverige har omkring 64 000 skyddsrum med plats för
        ungefär 7 miljoner människor. Här är det du behöver veta: var de finns, när de används och vad du tar med dig.
      </p>

      <h2>Var finns skyddsrummen?</h2>
      <p>
        De flesta skyddsrum ligger i källare i flerbostadshus, skolor, kontor och industrier. I fredstid används de ofta
        som förråd, cykelrum eller garage. De känns igen på en skylt vid ingången med texten SKYDDSRUM.
      </p>
      <p>
        Myndigheten för civilt försvar har en karta på sin webbplats där du kan söka efter skyddsrum nära där du bor och
        arbetar. Leta upp de närmaste redan nu och skriv ner adresserna i er krisplan.
      </p>

      <h2>Vem får gå dit?</h2>
      <p>
        Skyddsrummen är till för alla. Du har rätt att gå till det skyddsrum som ligger närmast där du befinner dig när
        larmet går – du behöver inte bo i huset. Det finns inga platser som är reserverade för vissa personer.
      </p>

      <h2>När används skyddsrummen?</h2>
      <p>
        Skyddsrum är till för krig. De iordningställs när regeringen beslutar om{" "}
        <Link href="/fakta/hojd-beredskap">höjd beredskap</Link>, och fastighetsägaren ansvarar då för att skyddsrummet
        kan användas inom 48 timmar. Vid flyglarm ska du skynda dig till närmaste skyddsrum eller annat skydd. Hör du
        signalen för <Link href="/fakta/vma">viktigt meddelande till allmänheten</Link> i fredstid ska du däremot gå
        inomhus och lyssna på P4 – det är inte samma sak.
      </p>

      <Callout title="Finns inget skyddsrum i närheten?" tone="brick">
        <p>
          Sök skydd i en källare, ett garage under jord, en tunnelbanestation eller i mitten av ett hus av betong eller
          tegel, bort från fönster. Ligger du ute i det fria: sök skydd i ett dike eller en grop.
        </p>
      </Callout>

      <h2>Vad tar man med sig till skyddsrummet?</h2>
      <ul>
        <li>Vatten och mat för ett dygn eller mer</li>
        <li>Mediciner och glasögon</li>
        <li>Varma kläder och en filt eller sovsäck</li>
        <li>Ficklampa och batteriradio</li>
        <li>Id-handling och kontanter</li>
        <li>Något att göra – särskilt för barn</li>
      </ul>
      <p>
        <Link href="/guider/krisvaska-packlista">Krisväskan</Link> innehåller det mesta. Husdjur får i regel inte följa
        med in i skyddsrum, så planera för dem i förväg.
      </p>
      <Products ids={["ficklampa", "batteriradio"]} />

      <Faq
        items={[
          {
            q: "Hur hittar man närmaste skyddsrum?",
            a: "Myndigheten för civilt försvar har en karta över skyddsrum på sin webbplats. Skyddsrummen är också märkta med en skylt vid ingången.",
          },
          {
            q: "Får vem som helst gå till ett skyddsrum?",
            a: "Ja. Du har rätt att gå till det närmaste skyddsrummet där du befinner dig, oavsett om du bor i huset eller inte.",
          },
          {
            q: "Hur många skyddsrum finns det i Sverige?",
            a: "Omkring 64 000, med plats för ungefär 7 miljoner människor.",
          },
        ]}
      />
    </>
  );
}
