import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Myndigheten för psykologiskt försvar", url: "https://www.mpf.se/" },
  { name: "Krisinformation.se", url: "https://www.krisinformation.se/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Källkritik i kris betyder att kontrollera vem som står bakom en uppgift innan du tror på den eller
        sprider den vidare.</strong> I kriser sprids rykten snabbt, och främmande makter kan medvetet sprida falsk
        information för att skapa oro. Att kunna skilja sant från falskt är en del av hemberedskapen – och av Sveriges
        psykologiska försvar.
      </p>

      <h2>Varför sprids falsk information i kriser?</h2>
      <ul>
        <li><strong>Missförstånd:</strong> någon hör något halvt och berättar vidare.</li>
        <li><strong>Rädsla:</strong> när vi är oroliga delar vi varningar "för säkerhets skull".</li>
        <li><strong>Påverkan:</strong> andra länder eller grupper kan sprida desinformation för att skapa splittring,
          misstro mot myndigheter eller panik.</li>
      </ul>
      <p>
        I Sverige arbetar Myndigheten för psykologiskt försvar med att upptäcka och motverka sådan påverkan.
      </p>

      <h2>Fem frågor att ställa</h2>
      <ol>
        <li><strong>Vem säger det?</strong> Är det en myndighet, en etablerad nyhetsredaktion eller ett okänt konto?</li>
        <li><strong>Hur vet de det?</strong> Finns det en källa, eller är det "en kompis till en kompis"?</li>
        <li><strong>Säger andra samma sak?</strong> Kontrollera med Sveriges Radio, krisinformation.se eller kommunen.</li>
        <li><strong>När publicerades det?</strong> Gamla bilder och nyheter sprids ofta som om de vore nya.</li>
        <li><strong>Vill det väcka starka känslor?</strong> Ilska och rädsla är vanliga verktyg i påverkan.</li>
      </ol>

      <Callout title="Lita på myndigheternas kanaler" tone="straw">
        <p>
          I en kris är Sveriges Radio P4, krisinformation.se, <Link href="/fakta/113-13">113 13</Link> och din kommun de
          säkraste källorna. Om Sverige blir angripet är all information om att motståndet ska upphöra falsk – det står
          i broschyren <Link href="/guider/om-krisen-eller-kriget-kommer">Om krisen eller kriget kommer</Link>.
        </p>
      </Callout>

      <h2>Dela inte vidare i onödan</h2>
      <p>
        Det mest effektiva du kan göra är att låta bli att sprida uppgifter du inte vet är sanna – även om avsikten är god.
        Ett vidarebefordrat meddelande om att "vattnet är förgiftat" eller att "affärerna stänger i morgon" kan orsaka
        verklig skada.
      </p>

      <h2>Prata med barn och äldre</h2>
      <p>
        Barn och unga möter mycket information i sociala medier, och äldre kan vara ovana vid hur bilder och texter kan
        förfalskas. Prata om hur man kontrollerar källor – det är en färdighet som fungerar även i vardagen. Mer om
        information i kris finns i guiden <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>. Röster
        och filmer kan också förfalskas, läs om{" "}
        <Link href="/guider/ai-bedragerier-klonad-rost">AI-bedrägerier med klonad röst</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Var får man pålitlig information i en kris?",
            a: "Från Sveriges Radio P4, krisinformation.se, det nationella informationsnumret 113 13 och din kommuns webbplats.",
          },
          {
            q: "Hur känner man igen desinformation?",
            a: "Kontrollera vem som är avsändare, om det finns en källa, om etablerade medier och myndigheter säger samma sak, när det publicerades och om det verkar vilja väcka starka känslor.",
          },
        ]}
      />
    </>
  );
}
