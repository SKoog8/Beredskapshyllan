import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Beredskap för dina husdjur", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/beredskap-for-dina-husdjur/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Som djurägare ansvarar du för att djuret mår bra även i en kris.</strong> Hundar, katter, kaniner och
        fåglar behöver mat, vatten, värme och mediciner precis som resten av familjen – och djurbutiken kan vara stängd.
        Lägg till djuren i hemberedskapen, så slipper du välja mellan ditt eget och djurets vatten.
      </p>

      <h2>Mat och vatten för minst en vecka</h2>
      <ul>
        <li>Torrfoder håller länge och tar liten plats. Köp en extra säck och använd den som ett rullande lager.</li>
        <li>Burkmat är bra om djuret är vant vid det – byt inte foder mitt i en kris om du kan undvika det.</li>
        <li>Vatten: en hund dricker ofta en halv till en och en halv liter per dygn beroende på storlek, mer om den äter
          torrfoder eller rör sig mycket. Räkna med djurens vatten när du lagrar.</li>
        <li>Kattsand räcker längre än man tror – men ha en extra säck. Den fungerar också i en{" "}
          <Link href="/guider/toalett-utan-vatten">nödtoalett</Link> för människor.</li>
      </ul>

      <h2>Mediciner och papper</h2>
      <p>
        Får djuret medicin, ha så att det räcker en månad, precis som för människor. Ha vaccinationsintyg, försäkrings-
        och chipnummer och veterinärens telefonnummer på papper. Ett foto på djuret underlättar om det skulle springa
        bort.
      </p>

      <h2>Värme och trygghet</h2>
      <p>
        Små djur som kaniner, marsvin och fåglar är känsliga för kyla och drag. Flytta buren till det rum där familjen
        samlas om huset blir kallt, men inte nära levande ljus eller en värmare. Hundar och katter vill ofta vara nära
        sin familj – en filt med hemmets lukt hjälper.
      </p>
      <p>
        Djur kan bli oroliga av höga ljud, mörker och stressade människor. Håll rutinerna så normala som möjligt: mat,
        promenader och lek på vanliga tider.
      </p>

      <Callout title="Om ni måste lämna hemmet" tone="straw">
        <p>
          Packa koppel, sele, transportbur, mat och skålar i <Link href="/guider/krisvaska-packlista">krisväskan</Link>.
          Ta reda på i förväg vilka vänner, släktingar eller pensionat som kan ta emot djuret. Lämna aldrig ett djur
          ensamt hemma om ni utrymmer.
        </p>
      </Callout>
      <Products ids={["transportbur", "vattendunk"]} />

      <h2>Har du lantbruksdjur eller häst?</h2>
      <p>
        Djur i stall och lagård kräver mycket mer planering: vatten i stora mängder, el till vattenkoppar, mjölkning och
        ventilation. Länsstyrelsen och branschorganisationerna har särskilda råd. Börja med att räkna ut hur mycket
        vatten djuren behöver per dygn och hur du ordnar det utan el.
      </p>

      <Faq
        items={[
          {
            q: "Hur mycket mat ska man ha till husdjuren i en kris?",
            a: "Minst en veckas foder, gärna mer. Torrfoder håller länge och kan användas som ett rullande lager. Mediciner till djuret bör räcka en månad.",
          },
          {
            q: "Får husdjur ta jodtabletter?",
            a: "Nej. Enligt Strålsäkerhetsmyndigheten ska djur inte äta jodtabletter.",
          },
        ]}
      />
    </>
  );
}
