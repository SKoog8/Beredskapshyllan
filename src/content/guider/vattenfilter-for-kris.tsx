import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till vatten i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/vatten/tillgang-till-vatten-i-kris/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ett vattenfilter gör vatten från en sjö, en bäck eller en brunn säkrare att dricka genom att filtrera
        bort bakterier och parasiter.</strong> Det är ett bra komplement till lagrat vatten om du bor nära vatten. Men
        filter är inte magiska: de flesta tar inte bort virus eller kemikalier. Här är skillnaderna.
      </p>

      <h2>Tre sätt att rena vatten</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Metod</th>
              <th>Tar bort</th>
              <th>Tar inte bort</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Koka</td>
              <td>Bakterier, virus och parasiter</td>
              <td>Kemikalier, smuts. Kräver bränsle.</td>
            </tr>
            <tr>
              <td>Mekaniskt filter</td>
              <td>Bakterier och parasiter, ofta partiklar</td>
              <td>Oftast inte virus. Inte kemikalier.</td>
            </tr>
            <tr>
              <td>Reningstabletter</td>
              <td>De flesta bakterier och virus</td>
              <td>Smuts och kemikalier. Vissa parasiter kräver lång verkningstid.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Det säkraste är att kombinera: filtrera först så att vattnet blir klart, och koka eller använd tabletter
        därefter. Följ alltid tillverkarens anvisningar.
      </p>

      <h2>Typer av filter</h2>
      <ul>
        <li><strong>Sugrör:</strong> du dricker direkt genom filtret. Billigt och lätt, men opraktiskt för en familj.</li>
        <li><strong>Klämflaska eller påse:</strong> fyll påsen och pressa vattnet genom filtret. Bra till en eller två
          personer.</li>
        <li><strong>Gravitationsfilter:</strong> häng upp en säck så rinner vattnet genom filtret av sig självt. Bäst när
          ni är flera.</li>
        <li><strong>Pumpfilter:</strong> snabbt och kraftfullt, men dyrare och har fler delar som kan gå sönder.</li>
      </ul>

      <h2>Det här ska du titta efter</h2>
      <ul>
        <li>Vad filtret faktiskt tar bort – står det bakterier och parasiter, eller även virus?</li>
        <li>Kapacitet: hur många liter klarar filtret innan det ska bytas?</li>
        <li>Om filtret går att backspola, så att det inte sätts igen.</li>
        <li>Att filtret inte får frysa när det är blött – frost kan förstöra vissa filter utan att det syns.</li>
      </ul>
      <Products ids={["vattenfilter", "vattenreningstabletter"]} />

      <Callout title="Vatten som inte går att rena hemma" tone="brick">
        <p>
          Vatten som kan vara förorenat av olja, bränsle, gödsel eller industriutsläpp blir inte säkert av filter eller
          kokning. Ta vatten från ett så rent ställe som möjligt och följ kommunens anvisningar om en{" "}
          <Link href="/fakta/kokningsrekommendation">kokningsrekommendation</Link> eller ett utsläpp.
        </p>
      </Callout>

      <p>
        Filtret ersätter inte vatten på flaska. Läs mer i guiden{" "}
        <Link href="/guider/hur-mycket-vatten-behover-man">hur mycket vatten behöver man i en kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Tar vattenfilter bort virus?",
            a: "De flesta portabla filter tar bort bakterier och parasiter men inte virus. Kontrollera vad ditt filter klarar, och koka vattnet eller använd reningstabletter om du är osäker.",
          },
          {
            q: "Kan man dricka sjövatten om man filtrerar det?",
            a: "Ett filter gör sjövatten säkrare genom att ta bort bakterier och parasiter. Kombinera gärna med kokning eller reningstabletter, och ta inte vatten som kan vara förorenat av kemikalier.",
          },
        ]}
      />
    </>
  );
}
