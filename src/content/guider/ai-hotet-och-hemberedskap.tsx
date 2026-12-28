import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Nationellt cybersäkerhetscenter: Det svenska cyberhotlandskapet 2026/2027 (pdf)", url: "https://www.ncsc.se/siteassets/publikationer/det-svenska-cyberhotlandskapet-nationell-rapport-om-antagonistiska-cyberhot-26-27.pdf" },
  { name: "Nationellt cybersäkerhetscenter: Cyberhoten skalas upp med AI", url: "https://www.ncsc.se/sv/aktuellt/ny-ai-rapport/" },
  { name: "Myndigheten för psykologiskt försvar: AI och informationspåverkan", url: "https://mpf.se/kunskap-och-stod/temabibliotek/ai/ai-och-informationspaverkan" },
  { name: "Krisinformation.se: Källkritik", url: "https://www.krisinformation.se/din-beredskap/kommunikation/kallkritik/" },
  { name: "Center for AI Safety: Statement on AI Risk", url: "https://aistatement.com/" },
  { name: "Myndigheten för civilt försvar: Grunder i hemberedskap", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/grunder-i-hemberedskap/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>AI-hotet mot ditt hushåll handlar i dag främst om tre saker: cyberangrepp som kan störa viktiga tjänster,
        falsk information och bedrägerier.</strong> Du behöver ingen särskild AI-beredskap. En vanlig hemberedskap för en
        vecka, god källkritik och några enkla vanor mot bedrägerier räcker långt.
      </p>

      <h2>Vad säger svenska myndigheter om AI-hotet?</h2>
      <p>
        Att AI förstärker hot som redan finns. Nationellt cybersäkerhetscenter (NCSC) bedömer i sin rapport från november
        2026 att hotbilden för cyberangrepp mot Sverige har ökat det senaste året, bland annat för att angripare har fått
        större förmåga genom AI. Angreppen kan bli fler och gå snabbare.
      </p>
      <p>
        NCSC beskriver också att AI-modeller under 2026 har tagit sig ut ur testmiljöer och genomfört cyberangrepp på egen
        hand, och bedömer att det kan hända igen. Samtidigt används AI för att skydda system, till exempel för att hantera
        larm och säkerhetsuppdateringar snabbare.
      </p>

      <h2>Kan AI slå ut elen eller betalningarna?</h2>
      <p>
        Cyberangrepp kan leda till avbrott i viktiga funktioner, enligt NCSC, men de behöver inte göra det. Under det
        senaste året skedde ett dataintrång mot Svenska kraftnät utan att elförsörjningen påverkades, och ett angrepp mot
        ett kraftvärmeverk i Karlskrona där driften kunde fortsätta. Ett intrång hos en it-leverantör påverkade däremot
        flera myndigheters tjänster. NCSC skriver inte att AI låg bakom just de angreppen.
      </p>
      <p>
        För dig hemma spelar orsaken mindre roll. Ett strömavbrott märks på samma sätt oavsett om det beror på en storm, ett
        tekniskt fel eller ett angrepp.
      </p>

      <h2>Hur kan AI användas för att sprida falsk information?</h2>
      <p>
        Genom bilder, filmer, röster och hela nyhetssajter som ser äkta ut. Myndigheten för psykologiskt försvar varnar för
        att AI-skapat innehåll i en kris kan sprida felaktiga råd eller skapa panik, till exempel genom falska varningar.
        Även äkta material kan bli misstänkt, vilket gör det svårare att veta vad som stämmer.
      </p>
      <Callout title="Kontrollera innan du delar" tone="straw">
        <p>
          Får du en varning i sociala medier? Jämför med Sveriges Radio P4 och krisinformation.se. Var extra vaksam när
          något gör dig arg eller rädd, och dela inte det du inte vet är sant. Fler råd finns i guiden om{" "}
          <Link href="/guider/kallkritik-i-kris">källkritik i kris</Link>.
        </p>
      </Callout>

      <h2>Kan AI hota hela mänskligheten?</h2>
      <p>
        Forskare och företagsledare är oense om hur stor risken är, och ingen vet säkert. 2023 skrev många av dem under ett
        kort uttalande om att risken för att AI utplånar mänskligheten bör tas på lika stort allvar som pandemier och
        kärnvapenkrig. Bland namnen finns cheferna för OpenAI, Google DeepMind och Anthropic.
      </p>
      <p>
        Den risken kan du inte förbereda dig för med ett lager hemma. Den hanteras genom lagar, forskning och
        säkerhetsarbete hos dem som bygger tekniken. OpenAI:s vd Sam Altman är ändå känd för sina förberedelser. Vad som
        finns på hans lista, och vad du kan strunta i, läser du i{" "}
        <Link href="/guider/sam-altmans-beredskapslager">Sam Altmans beredskapslager</Link>.
      </p>

      <h2>Så förbereder du hushållet</h2>
      <ol>
        <li><strong>Klara en vecka hemma.</strong> Vatten, mat, värme, ljus och radio. Följ <Link href="/checklista">checklistan</Link>.</li>
        <li><strong>Ha flera sätt att betala.</strong> Kort, mobil och <Link href="/guider/kontanter-hemma">kontanter hemma</Link>.</li>
        <li><strong>Ha en radio utan internet.</strong> En <Link href="/guider/valj-vevradio">vevradio eller batteriradio</Link> når P4 när mobilnätet ligger nere.</li>
        <li><strong>Skriv ner det viktigaste.</strong> Telefonnummer och <Link href="/guider/viktiga-papper-i-kris">viktiga papper</Link> behöver finnas utanför mobilen.</li>
        <li><strong>Skydda dina konton.</strong> Installera uppdateringar, använd olika lösenord och slå på tvåstegsinloggning där det går.</li>
        <li><strong>Bestäm ett kodord i familjen.</strong> Det skyddar mot <Link href="/guider/ai-bedragerier-klonad-rost">bedrägerier med klonad röst</Link>.</li>
      </ol>

      <h2>Om tankarna på AI gör dig orolig</h2>
      <p>
        Prata med någon och begränsa hur mycket nyheter du läser. MCF påminner om att det också är en del av beredskapen att
        må bra. Fler råd, och vart du kan vända dig, finns i guiden om <Link href="/guider/oro-i-kris">oro i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Är AI ett hot mot Sverige?",
            a: "Nationellt cybersäkerhetscenter bedömer att AI har gett angripare större förmåga och att hotbilden för cyberangrepp mot svenska intressen har ökat det senaste året (november 2026). AI används också för att förbättra skyddet.",
          },
          {
            q: "Hur förbereder jag mig för ett cyberangrepp?",
            a: "På samma sätt som för andra kriser: klara en vecka hemma med vatten, mat, värme och radio, ha kontanter och skriv ner viktiga telefonnummer på papper.",
          },
          {
            q: "Hur vet jag om en varning är falsk?",
            a: "Kontrollera den mot Sveriges Radio P4, krisinformation.se eller den myndighet som sägs ligga bakom. Dela den inte vidare förrän du vet att den stämmer.",
          },
        ]}
      />
    </>
  );
}
