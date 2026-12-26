import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till värme i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-varme-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En braskamin, kakelugn eller vedspis är den bästa reservvärmen som finns för en villa</strong> – den
        fungerar helt utan el och kan hålla åtminstone ett par rum varma i dagar. Men den måste vara rätt installerad,
        kontrollerad och ha torr ved. Så här gör du kaminen till en riktig del av beredskapen.
      </p>

      <h2>Vad klarar en kamin?</h2>
      <p>
        En vanlig braskamin värmer i första hand rummet den står i och delar av huset runt omkring. En kakelugn eller en
        värmelagrande kamin med täljsten håller värmen i många timmar efter att elden har slocknat. En vedspis ger dessutom
        möjlighet att laga mat. Stäng dörrar till rum ni inte behöver, så räcker värmen längre.
      </p>

      <h2>Installera rätt</h2>
      <ul>
        <li>Att installera en ny eldstad eller rökkanal kräver normalt en <strong>anmälan till kommunens
          byggnadsnämnd</strong> innan arbetet påbörjas.</li>
        <li>Anlita en certifierad installatör eller skorstensfejare.</li>
        <li>Nya kaminer ska uppfylla EU:s ekodesignkrav. Kontrollera också om din kommun har egna regler om eldning.</li>
        <li>Innan kaminen används första gången ska den besiktas.</li>
      </ul>

      <h2>Sotning och brandskyddskontroll</h2>
      <p>
        Kommunen ansvarar för att eldstäder sotas och brandskyddskontrolleras regelbundet. En kamin som sällan används
        kan ha fågelbon eller sot i skorstenen som orsakar brand. Elda regelbundet även i vanliga fall – då vet du att den
        fungerar och att skorstenen har drag. Hur ofta kontrollen ska göras står i guiden om{" "}
        <Link href="/guider/brandskyddskontroll">brandskyddskontroll</Link>.
      </p>

      <Callout title="Torr ved för en vecka" tone="straw">
        <p>
          Ved ska ha torkat i minst ett år och förvaras under tak. Blöt ved ger dålig värme, mycket sot och ökad risk för
          soteld. Räkna ut hur mycket ved ni eldar en kall dag och ha minst en veckas förbrukning inomhus eller i ett
          vedförråd nära huset. Glöm inte tändstickor och tändmaterial.
        </p>
      </Callout>

      <h2>Säkerhet vid eldning</h2>
      <ul>
        <li>Ha fungerande brandvarnare och en brandsläckare eller brandfilt nära kaminen.</li>
        <li>Sätt upp en kolmonoxidvarnare – dåligt drag kan släppa ut röken i rummet.</li>
        <li>Stäng inte spjället förrän all glöd har slocknat.</li>
        <li>Lämna aldrig en eld obevakad och lägg aldrig undan aska i brännbara kärl – den kan glöda i dagar.</li>
      </ul>
      <Products ids={["kolmonoxidvarnare"]} />

      <h2>Utan kamin?</h2>
      <p>
        Har du ingen eldstad gäller de vanliga råden: samla er i ett rum, täta och använd sovsäckar. Läs guiden{" "}
        <Link href="/guider/hall-varmen-vid-stromavbrott">håll värmen vid strömavbrott</Link>, och om alternativen i{" "}
        <Link href="/guider/gasolvarmare-inomhus">gasolvärmare inomhus</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Är braskamin bra vid strömavbrott?",
            a: "Ja. En korrekt installerad och sotad braskamin fungerar helt utan el och kan hålla delar av huset varma. Ha torr ved för minst en vecka.",
          },
          {
            q: "Behöver man anmäla en ny braskamin?",
            a: "Ja, att installera en ny eldstad eller rökkanal kräver normalt en anmälan till kommunens byggnadsnämnd innan arbetet påbörjas.",
          },
        ]}
      />
    </>
  );
}
