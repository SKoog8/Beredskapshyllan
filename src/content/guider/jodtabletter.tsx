import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Strålsäkerhetsmyndigheten: Jodtabletter", url: "https://www.stralsakerhetsmyndigheten.se/omraden/krisberedskap-och-civilt-forsvar/beredskap-vid-olyckor/skyddsatgarder-vid-en-karnkraftsolycka/jodtabletter/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Jodtabletter skyddar sköldkörteln mot radioaktiv jod vid en kärnkraftsolycka</strong> – men de ska bara tas
        på uppmaning av länsstyrelsen, och de gör inte nytta för alla. Här är vad Strålsäkerhetsmyndigheten säger om
        vem som behöver dem och när.
      </p>

      <h2>Hur fungerar jodtabletter?</h2>
      <p>
        Vid en kärnkraftsolycka kan radioaktiv jod släppas ut. Sköldkörteln tar upp jod från luften vi andas och maten vi
        äter. Jodtabletter mättar sköldkörteln med vanlig, icke-radioaktiv jod, så att den inte tar upp den radioaktiva.
        Tabletterna skyddar bara sköldkörteln – inte resten av kroppen mot strålning.
      </p>

      <h2>Vem behöver dem?</h2>
      <p>
        Enligt Strålsäkerhetsmyndigheten kan det bli aktuellt för <strong>gravida, ammande och personer upp till 40
        år</strong> att ta jodtabletter. För barn och foster är det extra viktigt, eftersom deras sköldkörtel är känsligare.
        För den som är över 40 år gör tabletterna ingen nytta, enligt myndigheten. Djur ska inte äta jodtabletter.
      </p>

      <Callout title="Ta dem bara när länsstyrelsen säger det" tone="brick">
        <p>
          Tar du jodtabletter för tidigt eller för sent minskar effekten eller uteblir. Ta dem därför bara på uppmaning
          av länsstyrelsen, och följ doseringen på förpackningen – den beror på ålder.
        </p>
      </Callout>

      <h2>Hur får man jodtabletter?</h2>
      <p>
        Länsstyrelsen ansvarar för att dela ut jodtabletter till hushållen i beredskapszonerna runt kärnkraftverken, och
        skickar ut nya när de behöver förnyas. Bor du där och har tappat bort dina tabletter, kontakta länsstyrelsen.
        Kring övriga kärntekniska anläggningar finns ingen planering för jodtabletter, eftersom ett utsläpp av radioaktiv
        jod där inte bedöms kunna motivera det.
      </p>

      <h2>Det viktigaste skyddet vid ett utsläpp</h2>
      <p>
        Vid en kärnkraftsolycka är det första rådet oftast att <strong>gå inomhus, stänga fönster, dörrar och ventilation
        och lyssna på Sveriges Radio P4</strong>. Det är samma råd som när du hör signalen för{" "}
        <Link href="/fakta/vma">viktigt meddelande till allmänheten</Link>. Myndigheterna kan också uppmana till utrymning.
        Läs mer om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Vem ska ta jodtabletter?",
            a: "Enligt Strålsäkerhetsmyndigheten kan det bli aktuellt för gravida, ammande och personer upp till 40 år, och bara på uppmaning av länsstyrelsen. För personer över 40 år gör tabletterna ingen nytta.",
          },
          {
            q: "Var får man tag på jodtabletter?",
            a: "Länsstyrelsen delar ut jodtabletter till hushåll i beredskapszonerna runt kärnkraftverken. Har du tappat bort dina kontaktar du länsstyrelsen.",
          },
          {
            q: "Skyddar jodtabletter mot all strålning?",
            a: "Nej. De skyddar bara sköldkörteln mot radioaktiv jod. Att gå inomhus och följa myndigheternas råd är det viktigaste skyddet.",
          },
        ]}
      />
    </>
  );
}
