import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";

export const sources = [
  { name: "Socialstyrelsen: Nu tas nästa steg för att införa civilplikt (2026-06-02)", url: "https://www.socialstyrelsen.se/om-socialstyrelsen/pressrum/press/nu-tas-nasta-steg-for-att-infora-civilplikt/" },
  { name: "Socialstyrelsen: Så kan civilplikt stärka vårdens bemanning i krig", url: "https://www.socialstyrelsen.se/om-socialstyrelsen/pressrum/press/socialstyrelsen-sa-kan-civilplikt--starka-vardens-bemanning-i-krig/" },
  { name: "Regeringen: Uppdrag till Socialstyrelsen om civilplikt inom hälso- och sjukvården (S2026/00699)", url: "https://www.regeringen.se/contentassets/5cad90b5b88d487d8b3a7fdf8e202900/uppdrag-till-socialstyrelsen-att-fortsatta-arbetet-med-de-forberedande-atgarder-som-behovs-for-att-infora-civilplikt-inom-halso--och-sjukvarden-samt-tandvarden.pdf" },
  { name: "Myndigheten för civilt försvar: Om civilplikt", url: "https://www.mcf.se/sv/amnesomraden/beredskap-for-kris-och-krig/beredskap-for-aktorer/civilplikt/om-civilplikt/" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Är du utbildad sjuksköterska, läkare eller undersköterska men arbetar utanför vården kan du i framtiden
        bli inskriven med civilplikt och kallas till repetitionsutbildning – men det har inte börjat än.</strong> Enligt
        Socialstyrelsens plan ska identifiering, utredning och krigsplacering av dessa grupper påbörjas 2028. Arbetar du
        redan i vården är det i stället din arbetsgivare som planerar din roll vid höjd beredskap.
      </p>

      <h2>Kan en sjuksköterska bli inkallad till civilplikt?</h2>
      <p>
        Hälso- och sjukvården är ett av de områden där civilplikt utreds just nu. Regeringen gav i april 2026
        Socialstyrelsen i uppdrag att fortsätta förberedelserna, med slutredovisning senast den 31 januari 2027. I juni
        2026 meddelade Socialstyrelsen att planeringen gäller fem befattningar. Tre av dem riktar sig till dig som redan
        har vårdutbildning men arbetar i en annan bransch – du som ibland kallas "sjuksyster" men i dag kanske jobbar med
        något helt annat.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Befattning</th>
              <th>Väg in</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sjuksköterska</td>
              <td>Utredning av redan utbildade, sedan repetitionsutbildning</td>
            </tr>
            <tr>
              <td>Läkare</td>
              <td>Utredning av redan utbildade, sedan repetitionsutbildning</td>
            </tr>
            <tr>
              <td>Undersköterska</td>
              <td>Utredning av redan utbildade, sedan repetitionsutbildning</td>
            </tr>
            <tr>
              <td>Sjukvårdare</td>
              <td>Mönstring och lång grundutbildning</td>
            </tr>
            <tr>
              <td>Prehospital sjukvårdare</td>
              <td>Mönstring och lång grundutbildning</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>När börjar civilplikten i vården?</h2>
      <p>Socialstyrelsens tidsplan från juni 2026:</p>
      <ul>
        <li><strong>2028:</strong> identifiering, utredning och krigsplacering påbörjas för undersköterskor,
          sjuksköterskor och läkare.</li>
        <li><strong>Våren 2028:</strong> mönstring påbörjas för sjukvårdare och prehospitala sjukvårdare.</li>
        <li><strong>Hösten 2029:</strong> den första långa grundutbildningen startar.</li>
        <li><strong>2032:</strong> 10 800 personer ska vara krigsplacerade med civilplikt i vården, varav omkring 7 500
          unga som utbildats efter mönstring.</li>
      </ul>
      <Callout title="Planer, inte beslut om dig" tone="straw">
        <p>
          Detta är Socialstyrelsens planering inom ett pågående regeringsuppdrag. Detaljer som utbildningens längd och
          ersättning är inte bestämda än och kan ändras. Ingen sjuksköterska har i dag kallats in med civilplikt inom
          vården.
        </p>
      </Callout>

      <h2>Hur kommer det att gå till?</h2>
      <p>
        Civilplikt för personer som redan har kompetensen kallas civilplikt efter annan utredning än mönstring. Enligt
        Myndigheten för civilt försvar skrivs man då in och krigsplaceras, och får antingen en grundutbildning på högst 60
        dagar före krigsplaceringen eller en repetitionsutbildning efteråt. För vården planerar Socialstyrelsen att de
        redan utbildade ska repetitionsutbildas. Inskrivning och krigsplacering beslutas av Plikt- och prövningsverket.
      </p>
      <p>
        Så har det fungerat för elektriker, där civilplikten redan är i gång: myndigheten hämtar uppgifter från andra
        myndigheter, skickar brev och den som skrivs in är skyldig att inställa sig. Läs om det i guiden{" "}
        <Link href="/guider/civilplikt-for-elektriker">civilplikt för elektriker</Link>.
      </p>

      <h2>Jag jobbar redan i vården – berörs jag?</h2>
      <p>
        Civilplikten ska enligt Socialstyrelsen vara ett komplement. Regioner och kommuner har huvudansvaret för
        bemanningen även vid höjd beredskap. Du kan bara ha en{" "}
        <Link href="/fakta/krigsplacering">krigsplacering</Link>, och den som är krigsplacerad genom sin anställning blir
        inte civilpliktig. Vet du inte om du är krigsplacerad, fråga din chef eller arbetsgivare.
      </p>

      <h2>Även tandvården utreds</h2>
      <p>
        Socialstyrelsen förbereder också civilplikt inom tandvården. Utgångspunkten är att den kan bli aktuell för
        tandläkare, tandsköterskor, tandtekniker och tandhygienister.
      </p>
      <p>
        Mer om plikten i allmänhet finns i guiden om{" "}
        <Link href="/guider/civilplikt-och-krigsplacering">civilplikt och krigsplacering</Link>. Om du kan bli inkallad
        är det extra viktigt att hemmet klarar sig utan dig – se{" "}
        <Link href="/guider/hemberedskap-for-en-vecka">hemberedskap för en vecka</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Kan sjuksköterskor bli inkallade till civilplikt?",
            a: "På sikt, ja. Socialstyrelsen planerar att från 2028 identifiera, utreda och krigsplacera sjuksköterskor, läkare och undersköterskor som arbetar utanför vården. I dag har ingen kallats in med civilplikt inom vården.",
          },
          {
            q: "Berörs jag om jag redan arbetar på sjukhus?",
            a: "Planeringen riktar sig till vårdutbildade som arbetar utanför vården. Regioner och kommuner ansvarar för sin egen bemanning vid höjd beredskap, och den som är krigsplacerad genom sin anställning kan inte ha en till krigsplacering.",
          },
          {
            q: "Vem bestämmer om civilplikt i vården?",
            a: "Regeringen beslutar om civilplikten ska användas inom ett område. Socialstyrelsen förbereder systemet för vården, och Plikt- och prövningsverket fattar beslut om inskrivning och krigsplacering.",
          },
        ]}
      />
    </>
  );
}
