import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Krisinformation.se: Hemberedskap", url: "https://www.krisinformation.se/forbered-dig/hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Beredskap i bilen betyder att du klarar några timmar – eller en natt – om du blir stående i snö och
        kyla.</strong> Varje vinter fastnar bilister i köer efter snöoväder, ibland i många timmar. Med en liten låda i
        bagageutrymmet blir det obekvämt i stället för farligt.
      </p>

      <h2>Packa en vinterlåda i bilen</h2>
      <ul>
        <li>Filtar eller en sovsäck och en värmefilt</li>
        <li>Mössa, vantar, raggsockor och extra jacka</li>
        <li>Vatten och energirik mat: nötter, bars, choklad</li>
        <li>Ficklampa eller pannlampa med extra batterier</li>
        <li>Laddkabel och en laddad powerbank</li>
        <li>Snöborste, isskrapa och en snöskyffel</li>
        <li>Startkablar eller en laddad startbooster, och en bogserlina</li>
        <li>Varningstriangel och reflexväst</li>
        <li>Spolarvätska för minusgrader</li>
      </ul>
      <Products ids={["powerbank", "sovsack", "starthjalp", "snoskyffel-bil", "varningstriangel", "raddningsfilt"]} />

      <h2>Håll tanken halvfull</h2>
      <p>
        En tumregel är att aldrig låta tanken gå under halvfull på vintern. Då kan du köra motorn en stund för att få
        värme om du fastnar, och du slipper tanka i panik om något händer. Har du elbil: ladda den fullt innan längre
        resor i kyla och planera för att räckvidden blir kortare.
      </p>

      <h2>Om du fastnar</h2>
      <ol>
        <li>Stanna i bilen – det är lättare att hitta dig, och bilen skyddar mot vind.</li>
        <li>Ring 112 vid fara, och lyssna på lokalradion för trafikinformation.</li>
        <li>Kör motorn en kort stund i taget för värme. <strong>Se till att avgasröret är fritt från snö</strong>, annars
          kan avgaser med kolmonoxid tränga in i bilen. Öppna fönstret en glipa.</li>
        <li>Klä på dig, linda in dig i filtar och rör på armar och ben.</li>
        <li>Spara på mobilens batteri och sätt på varningsblinkers om sikten är dålig.</li>
      </ol>
      <Callout title="Kolmonoxid i bilen" tone="brick">
        <p>
          Ett igensnöat avgasrör är farligt. Kontrollera det regelbundet om du står still med motorn igång, och läs mer om{" "}
          <Link href="/fakta/kolmonoxid">kolmonoxid</Link>.
        </p>
      </Callout>

      <h2>Bilen som en del av hemberedskapen</h2>
      <p>
        Bilen kan vara en resurs även hemma: bilradion fungerar när strömmen är borta, och du kan ladda mobilen i den.
        Kör aldrig motorn i ett garage. Läs mer i guiden om{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vad ska man ha i bilen på vintern?",
            a: "Filt eller sovsäck, varma kläder, vatten och energirik mat, ficklampa, laddkabel och powerbank, snöborste, isskrapa, snöskyffel, startkablar, varningstriangel och reflexväst.",
          },
          {
            q: "Kan man sitta i bilen med motorn igång för att hålla värmen?",
            a: "En kort stund i taget, om avgasröret är fritt från snö och ett fönster är öppet på glänt. Ett igensnöat avgasrör kan leda till kolmonoxidförgiftning.",
          },
        ]}
      />
    </>
  );
}
