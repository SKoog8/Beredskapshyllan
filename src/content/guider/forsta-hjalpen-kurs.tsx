import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Svenska rådet för hjärt-lungräddning (HLR-rådet)", url: "https://www.hlr.nu/" },
  
];

export default function Content() {
  return (
    <>
      <p>
        <strong>En kurs i första hjälpen och hjärt-lungräddning (HLR) är kanske den viktigaste delen av beredskapen som
        inte står på en hylla.</strong> I en kris kan ambulansen dröja länge, och det du gör de första minuterna kan rädda
        ett liv. Det gäller lika mycket en helt vanlig dag.
      </p>

      <h2>Vad lär man sig?</h2>
      <ul>
        <li>Hjärt-lungräddning på vuxna, och på barn i barn-HLR</li>
        <li>Hur man använder en hjärtstartare</li>
        <li>Att stoppa kraftiga blödningar</li>
        <li>Stabilt sidoläge och hur man bedömer medvetande och andning</li>
        <li>Luftvägsstopp – när någon sätter i halsen</li>
        <li>Brännskador, frakturer och nedkylning</li>
        <li>Hur man larmar 112 och vad man ska säga</li>
      </ul>

      <h2>Var kan man gå en kurs?</h2>
      <ul>
        <li><strong>HLR-rådet</strong> utbildar instruktörer, och många kursarrangörer följer deras riktlinjer. På
          hlr.nu finns information om HLR och kurser.</li>
        <li><strong>Röda Korset</strong> har kurser i första hjälpen och HLR över hela landet.</li>
        <li><strong>Civilförsvarsförbundet</strong> och andra frivilliga försvarsorganisationer har kurser i både
          första hjälpen och hemberedskap.</li>
        <li><strong>Studieförbund</strong> och många <strong>arbetsgivare</strong> ordnar kurser.</li>
      </ul>
      <Callout title="Barn-HLR för föräldrar" tone="moss">
        <p>
          HLR på spädbarn och små barn skiljer sig från HLR på vuxna. Har du barn eller barnbarn är en kurs i barn-HLR
          väl använd tid.
        </p>
      </Callout>

      <h2>Repetera</h2>
      <p>
        Kunskaperna bleknar. Repetera gärna HLR med jämna mellanrum, till exempel vartannat år, och titta på riktlinjerna
        när de uppdateras.
      </p>

      <h2>Ha rätt saker hemma</h2>
      <p>
        Kunskapen gör störst nytta tillsammans med ett väl utrustat hemapotek: tryckförband, kompresser, sax,
        engångshandskar och en värmefilt. Se checklistan i guiden{" "}
        <Link href="/guider/hemapotek-och-mediciner">hemapotek och mediciner</Link>.
      </p>
      <Products ids={["forsta-hjalpen"]} />

      <Faq
        items={[
          {
            q: "Var kan man gå en kurs i första hjälpen?",
            a: "Hos Röda Korset, Civilförsvarsförbundet och andra frivilliga organisationer, studieförbund och via många arbetsgivare. HLR-rådet har information om HLR och kurser på hlr.nu.",
          },
          {
            q: "Hur ofta ska man repetera HLR?",
            a: "Kunskaperna bleknar med tiden, så repetera gärna med jämna mellanrum, till exempel vartannat år.",
          },
        ]}
      />
    </>
  );
}
