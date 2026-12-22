import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Svenska kraftnät: Civilplikt", url: "https://www.svk.se/sakerhet-och-beredskap/totalforsvar/civilplikt/" },
  { name: "Svenska kraftnät: Har du fått brev om civilplikt?", url: "https://www.svk.se/sakerhet-och-beredskap/totalforsvar/civilplikt/har-du-fatt-brev-om-civilplikt/" },
  { name: "Svenska kraftnät: Information om kort grundutbildning", url: "https://www.svk.se/sakerhet-och-beredskap/totalforsvar/civilplikt/information-om-kort-grundutbildning/" },
  { name: "Svenska kraftnät: Ansök om att bli civilpliktig inom elförsörjningen", url: "https://www.svk.se/sakerhet-och-beredskap/totalforsvar/civilplikt/ansok-om-att-bli-civilpliktig-inom-elforsorjningen/" },
  { name: "Myndigheten för civilt försvar: Om civilplikt", url: "https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/beredskap-for-aktorer/civilplikt/om-civilplikt/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Ja – har du utbildning inom el kan du bli inkallad till en obligatorisk utbildning med civilplikt, även om
        du aldrig har sökt.</strong> Svenska kraftnät letar sedan 2025 upp personer med elkompetens som inte arbetar inom
        elförsörjningen, och målet är att utbilda och krigsplacera 1 000 civilpliktiga till och med 2028. Utbildningen
        är 25 dagar, och den som uteblir kan straffas.
      </p>

      <h2>Varför kallas elektriker in?</h2>
      <p>
        Regeringen aktiverade civilplikten inom elförsörjningen i januari 2024. I krig behövs många fler som kan
        reparera skadade elledningar och stationer än elnätsbolagen har anställda. Civilplikten ska därför tillföra
        personer från <em>andra</em> branscher, som installationselektriker, till reparationsberedskapen. Det är en del
        av den <Link href="/fakta/totalforsvarsplikt">totalförsvarsplikt</Link> som gäller alla som bor i Sverige mellan
        16 och 70 år.
      </p>

      <h2>Vem kan bli civilpliktig inom elförsörjningen?</h2>
      <p>Enligt Svenska kraftnät ska du:</p>
      <ul>
        <li>ha en svensk utbildning och grundkompetens inom el</li>
        <li>vara svensk medborgare eller stadigvarande bosatt i Sverige</li>
        <li>vara mellan 18 och 60 år</li>
        <li>inte arbeta inom elförsörjningen (elproduktion eller elnät)</li>
        <li>inte redan vara krigsplacerad – du kan bara ha en krigsplacering.</li>
      </ul>
      <p>
        Svenska kraftnät skriver "grundkompetens inom el", inte att du måste vara auktoriserad. Även personer med
        kompetens inom vattenkraft kan bli aktuella.
      </p>

      <h2>Jag har fått ett brev om civilplikt – vad gör jag?</h2>
      <p>
        Svenska kraftnät hämtar personuppgifter från andra myndigheter för att hitta personer med elkompetens. Det
        första brevet är bara information om att dina uppgifter behandlas – <strong>du behöver inte göra något</strong>.
        Är du aktuell kommer ett andra brev med en begäran om uppgifter, till exempel om anställning och hälsa. Då är du
        skyldig att svara, uppgifterna lämnas under straffansvar och du kan få betala vite om du inte svarar. Breven
        skickas i omgångar, så det är normalt att en kollega får brev före dig.
      </p>

      <h2>Så går det till steg för steg</h2>
      <ol>
        <li><strong>Utredning</strong> av Svenska kraftnät, så kallad annan utredning än mönstring.</li>
        <li><strong>Inskrivningsbeslut</strong> från Plikt- och prövningsverket med befattning och utbildningens längd.</li>
        <li><strong>Kallelse</strong> ungefär sex månader före utbildningen, och praktisk information cirka 60 dagar före.</li>
        <li><strong>Kort grundutbildning</strong> på 25 tjänstgöringsdagar.</li>
        <li><strong>Krigsplacering</strong> hos Svenska kraftnät, med samlingsplats hos ett elnätsbolag nära din
          folkbokföringsadress.</li>
        <li><strong>Repetitionsutbildning</strong> ungefär var tredje år.</li>
      </ol>

      <h2>Hur ser utbildningen ut?</h2>
      <p>
        De 25 dagarna delas upp i två block om tio dagar, med ett uppehåll på fem dagar då du kan resa hem. Grupperna är
        högst 16 deltagare. Alla läser arbetsmiljö, totalförsvar, hjärt-lungräddning, akuta skador och elnätskunskap.
        Sedan beror innehållet på befattningen:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Befattning</th>
              <th>Uppgift i krig</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kabelmontör</td>
              <td>Förlägga, skarva och ansluta kabel på lokalnätsnivå</td>
            </tr>
            <tr>
              <td>Luftledningsmontör</td>
              <td>Enklare felsökning, reparationer och komponentbyten i luftledningar</td>
            </tr>
            <tr>
              <td>Fibertekniker</td>
              <td>Enklare felsökning och skarvning av optofiber i kraftledningsnätet</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Utbildningar för stationstekniker och vattenkrafttekniker ska tas fram längre fram.</p>

      <h2>Ersättning, jobbet och semestern</h2>
      <p>
        Under utbildningen får du dagpenning från Försäkringskassan: 90 procent av inkomsten, högst 1 460 kronor per dag
        under 2026 och lägst 130 kronor. Har du eget företag kan du söka näringsbidrag på upp till 49 000 kronor i
        månaden. Plikt- och prövningsverket betalar resan till och från utbildningen.
      </p>
      <Callout title="Civilplikt är inte frivillig" tone="brick">
        <p>
          Du måste inställa dig till utbildning, övning och tjänstgöring. Uteblir du kan du dömas till böter eller
          fängelse i högst ett år. Du kan inte räkna med ledighet, men i begränsade fall kan du få frånvaro beviljad
          eller uppskov med utbildningen.
        </p>
      </Callout>

      <h2>Kan man anmäla sig frivilligt?</h2>
      <p>
        Ja. På Svenska kraftnäts webbplats svarar du först på tio frågor om dina förutsättningar. Uppfyller du kraven får
        du skriva ut och skicka in en ansökan per post – och den går inte att ångra. Att bli utredd betyder inte
        automatiskt att du blir krigsplacerad.
      </p>
      <p>
        Läs mer om hur plikten fungerar i guiden om{" "}
        <Link href="/guider/civilplikt-och-krigsplacering">civilplikt och krigsplacering</Link>. Arbetar du i vården finns
        en egen guide om <Link href="/guider/civilplikt-for-sjukskoterskor">civilplikt för sjuksköterskor och läkare</Link>.
        Och kom ihåg att familjen behöver klara sig hemma om du kallas in – se{" "}
        <Link href="/guider/krisplan-for-familjen">krisplan för familjen</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Kan elektriker bli inkallade till civilplikt?",
            a: "Ja. Svenska kraftnät utreder personer med grundkompetens inom el som är 18–60 år och inte arbetar inom elförsörjningen. Den som skrivs in kallas till en kort grundutbildning på 25 dagar och krigsplaceras sedan.",
          },
          {
            q: "Måste man gå civilpliktsutbildningen?",
            a: "Ja. Civilplikt är en del av totalförsvarsplikten och inte frivillig. Den som uteblir kan dömas till böter eller fängelse i högst ett år. I begränsade fall går det att få uppskov.",
          },
          {
            q: "Vad får man betalt under civilpliktsutbildningen?",
            a: "Dagpenning från Försäkringskassan på 90 procent av inkomsten, högst 1 460 kronor per dag under 2026. Den som har eget företag kan få näringsbidrag.",
          },
        ]}
      />
    </>
  );
}
