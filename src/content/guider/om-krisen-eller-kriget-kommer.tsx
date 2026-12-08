import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Myndigheten för civilt försvar: Om krisen eller kriget kommer", url: "https://www.mcf.se/sv/rad-till-privatpersoner/broschyren-om-krisen-eller-kriget-kommer/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Om krisen eller kriget kommer är broschyren som skickats till alla hushåll i Sverige</strong> för att
        berätta hur man förbereder sig för kris och krig. Den kom första gången 2018 och i en uppdaterad version i
        november 2024. Här sammanfattar vi de viktigaste delarna och länkar till våra fördjupningar.
      </p>

      <h2>Varför fick alla broschyren?</h2>
      <p>
        Säkerhetsläget i vår del av världen har försämrats, och Sverige är medlem i Nato sedan 2024. Broschyren ska ge
        alla en gemensam grund: vad man kan göra själv, vad samhället gör och hur var och en är en del av Sveriges
        försvar. Den finns att läsa och ladda ner på flera språk hos Myndigheten för civilt försvar.
      </p>

      <h2>De viktigaste budskapen</h2>
      <h3>1. Hemberedskap – klara dig en vecka</h3>
      <p>
        Alla hushåll uppmanas att kunna klara sig själva i minst en vecka: vatten, mat, värme och information. Det är
        grunden i allt annat. Läs vår guide om{" "}
        <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link>.
      </p>
      <h3>2. Varningssignalerna</h3>
      <p>
        Broschyren förklarar signalerna från utomhusvarningssystemet <Link href="/fakta/hesa-fredrik">Hesa Fredrik</Link>:
        viktigt meddelande till allmänheten, faran över och – vid höjd beredskap – flyglarm och beredskapslarm. Läs mer i
        guiden om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>
      <h3>3. Skyddsrum och skydd</h3>
      <p>
        Den beskriver var du hittar skyddsrum och hur du skyddar dig vid flyglarm eller om det inte finns något skyddsrum
        nära. Se guiden om <Link href="/guider/skyddsrum">skyddsrum</Link>.
      </p>
      <h3>4. Totalförsvaret och din roll</h3>
      <p>
        Alla som bor i Sverige och är mellan 16 och 70 år omfattas av totalförsvarsplikt. Det betyder att du kan behöva
        bidra om Sverige hamnar i krig – inte bara som soldat, utan till exempel inom vård, transporter eller frivilliga
        organisationer. Läs mer om <Link href="/fakta/totalforsvar">totalförsvaret</Link>.
      </p>
      <h3>5. Om Sverige angrips</h3>
      <p>
        Broschyren slår fast att Sverige aldrig kommer att ge upp om landet blir angripet, och att all information om att
        motståndet ska upphöra är falsk.
      </p>
      <h3>6. Falsk information och påverkan</h3>
      <p>
        Främmande makter kan försöka sprida rykten och desinformation för att skapa oro och splittring. Broschyren ger råd
        om hur man granskar information kritiskt. Se guiden om{" "}
        <Link href="/guider/kallkritik-i-kris">källkritik i kris</Link>.
      </p>

      <Callout title="Har du tappat bort broschyren?" tone="straw">
        <p>
          Den finns att läsa digitalt hos Myndigheten för civilt försvar, och den kan beställas i tryck. Spara den
          gärna tillsammans med er krisplan.
        </p>
      </Callout>

      <Faq
        items={[
          {
            q: "När skickades Om krisen eller kriget kommer ut?",
            a: "Första gången 2018 och i en uppdaterad version i november 2024.",
          },
          {
            q: "Vad står det i broschyren Om krisen eller kriget kommer?",
            a: "Den handlar om hemberedskap för en vecka, varningssignaler, skyddsrum, totalförsvaret och totalförsvarsplikten, vad som gäller om Sverige angrips och hur man känner igen falsk information.",
          },
        ]}
      />
    </>
  );
}
