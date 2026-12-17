import Link from "next/link";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";

export const sources = [
  { name: "Myndigheten för civilt försvar: Tillgång till kommunikation i kris", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/tillgang-till-kommunikation-i-kris/" },
  { name: "Krisinformation.se: Om internet och telefoni går ner", url: "https://www.krisinformation.se/din-beredskap/kommunikation/om-internet-och-telefoni-gar-ner/" },
  { name: "Krisinformation.se: 2G- och 3G-näten stängs ned", url: "https://www.krisinformation.se/aktuellt/aktuella-amnen/2g--och-3g-naten-stangs-ned/" },
  { name: "Myndigheten för civilt försvar: Om du behöver utrymma", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/om-du-behover-utrymma-eller-evakuera/" },
  { name: "Apple: Använd strömsparläget för att spara batteritiden på din iPhone eller iPad", url: "https://support.apple.com/sv-se/101604" },
  { name: "Google: Få ut så mycket som möjligt av Android-enhetens batteri", url: "https://support.google.com/android/answer/7664692?hl=sv" },
  { name: "Google: Ladda ned områden och navigera offline i Google Maps", url: "https://support.google.com/maps/answer/6291838?hl=sv" },
  { name: "Apple: Hämta offlinekartor på iPhone", url: "https://support.apple.com/sv-se/guide/iphone/iphcfb5f5bc6/ios" },
  { name: "1177: Ring 1177 – få sjukvårdsrådgivning dygnet runt", url: "https://www.1177.se/om-1177/nar-du-ringer-1177/ring-1177--fa-sjukvardsradgivning-dygnet-runt/" },
  { name: "SOS Alarm 112 i App Store", url: "https://apps.apple.com/se/app/sos-alarm-112/id1458725539" },
];

export default function Content() {
  return (
    <>
      <p>
        <strong>Att förbereda mobilen för en kris betyder att du kan hålla den laddad längre, hitta rätt utan
        mobilnät och nå 112 och dina anhöriga även när något har slutat fungera.</strong> Mobilen är för de flesta
        den viktigaste kanalen till omvärlden. Men den behöver ström, och mobilnätet kan få störningar vid långa
        strömavbrott eller oväder. Det mesta i den här guiden kan du ordna en kväll hemma, innan något händer.
      </p>

      <h2>Spara batteri när strömmen är borta</h2>
      <p>
        iPhone och många Android-telefoner har ett läge som gör att batteriet räcker längre. Slå på det direkt när strömmen går,
        inte först när batteriet är nästan slut.
      </p>
      <ul>
        <li>
          <strong>iPhone:</strong> Strömsparläge slås på under Inställningar &gt; Batteri eller via batterisymbolen i
          Kontrollcenter. Enligt Apple sänks då bland annat skärmens ljusstyrka, och hämtning av e-post, automatiska
          nedladdningar och appaktivitet i bakgrunden stängs av.
        </li>
        <li>
          <strong>Android:</strong> Många telefoner har ett batterisparläge under Inställningar &gt; Batteri. Exakt
          var det finns och vad det heter kan skilja sig mellan tillverkare.
        </li>
      </ul>
      <p>Google ger också några allmänna råd som gäller de flesta telefoner:</p>
      <ul>
        <li>Sänk skärmens ljusstyrka och låt skärmen släckas snabbare.</li>
        <li>Stäng av Bluetooth och platstjänster när du inte behöver dem.</li>
        <li>Använd flygplansläge när du inte behöver mobilnätet.</li>
        <li>Undvik video, spel, kameran och lång navigering, som drar mycket ström.</li>
      </ul>
      <p>
        Med flygplansläge kan du varken ringa, ta emot samtal eller få sms. Stäng av det med jämna mellanrum för att
        se om någon har sökt dig – till exempel vid tider ni har kommit överens om i familjen.
      </p>

      <h2>Ladda i förväg och ha reservström</h2>
      <p>
        Myndigheten för civilt försvar rekommenderar att du laddar dina elprylar i förväg om du vet att det blir oväder,
        och att du har en laddad <Link href="/fakta/powerbank">powerbank</Link> till mobilen och en mobilladdare som
        fungerar i bilen. Om du laddar i bilen med motorn igång ska bilen stå utomhus, aldrig i ett garage, eftersom
        avgaserna innehåller <Link href="/fakta/kolmonoxid">kolmonoxid</Link>. En powerbank tappar laddning
        sakta när den ligger oanvänd, så ladda den några gånger per år. Läs mer i guiden om{" "}
        <Link href="/guider/stromavbrott-ljus-och-laddning">ljus och laddning vid strömavbrott</Link>.
      </p>
      <Products ids={["powerbank", "solcellsladdare"]} />
      <p>
        Vid längre störningar kan kommunen öppna <Link href="/fakta/trygghetspunkt">trygghetspunkter</Link>, där du
        bland annat kan få information och ladda mobilen. Ta reda på i förväg om din kommun har sådana och var de
        finns.
      </p>

      <h2>Kartor som fungerar utan nät</h2>
      <p>
        Om mobilnätet ligger nere fungerar inte vanliga kartappar som hämtar kartan medan du använder dem. Ladda därför
        ner kartor över din kommun och de platser du kan behöva ta dig till, till exempel en släkting eller ert
        mötesställe i <Link href="/guider/krisplan-for-familjen">familjens krisplan</Link>.
      </p>
      <ul>
        <li>
          <strong>Google Maps:</strong> Sök upp en plats, välj Ladda ned offlinekarta eller gå till Offlinekartor i
          profilmenyn. Kartorna måste uppdateras innan de slutar gälla. Enligt Google fungerar navigering offline bara
          om hela rutten ligger inom kartan, och vägbeskrivningar för kollektivtrafik, cykel och promenad fungerar inte
          offline.
        </li>
        <li>
          <strong>Kartor på iPhone:</strong> Tryck på din profilbild bredvid sökfältet, välj Offlinekartor och markera
          området. Kartorna uppdateras automatiskt som standard och tar lagringsutrymme.
        </li>
      </ul>
      <p>
        En papperskarta och en kompass behöver inget batteri alls. Myndigheten för civilt försvar har med karta och
        kompass i sin lista över saker att ta med om du måste{" "}
        <Link href="/fakta/utrymning">utrymma</Link>.
      </p>

      <h2>Nödnummer och viktiga nummer</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nummer</th>
              <th>När du ringer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>112</td>
              <td>Vid fara för liv, hälsa, egendom eller miljö</td>
            </tr>
            <tr>
              <td>113 13</td>
              <td>För att få eller lämna information om allvarliga olyckor och kriser</td>
            </tr>
            <tr>
              <td>1177</td>
              <td>Sjukvårdsrådgivning när det inte är akut</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Skriv ner viktiga telefonnummer på papper och lägg lappen i krislådan, som Myndigheten för civilt försvar
        rekommenderar. Dit hör anhöriga, grannar, förskola och skola, hemtjänst, elbolag och försäkringsbolag. Kan du
        inte numren utantill hjälper inte kontaktlistan i en mobil som är urladdad. Läs mer om{" "}
        <Link href="/fakta/113-13">113 13</Link> i faktabasen.
      </p>
      <p>
        SOS Alarms app SOS Alarm 112 kan skicka din position automatiskt när du ringer 112 via appen. Den visar också
        VMA och var närmaste hjärtstartare finns. Appen Krisinformation ger nyheter från de län du väljer. Varningar kan
        också komma direkt i mobilen via <Link href="/guider/se-alert">SE-Alert</Link>, utan app.
      </p>

      <h2>Om du inte kan ringa 112</h2>
      <p>
        Om din operatör saknar täckning eller har avbrott där du är kan samtalet till 112 kopplas via en annan
        operatörs nät. Det kallas nödroaming. Kommer samtalet ändå inte fram ger krisinformation.se de här råden:
      </p>
      <ol>
        <li>Stäng av och starta om telefonen.</li>
        <li>Ta ut SIM-kortet och slå 112 på nytt.</li>
        <li>Fråga om du kan låna någon annans mobil – andra operatörers nät kan fungera.</li>
        <li>
          Ta dig till närmaste brandstation. Om alla nät är nere kan kommunen erbjuda möjlighet att ringa larmsamtal på
          utpekade platser, ofta brandstationer.
        </li>
      </ol>
      <Callout title="Ha olika operatörer i familjen" tone="straw">
        <p>
          Krisinformation.se föreslår att familjen har abonnemang hos olika operatörer. Bor du ensam kan du ha ett
          kontantkort från en annan operatör att använda vid störningar. Vid höjd beredskap kan operatörerna dessutom
          aktivera nationell roaming, så att du manuellt kan byta till ett annat nät. Post- och telestyrelsen informerar
          om hur det fungerar.
        </p>
      </Callout>
      <p>
        Efter att 2G- och 3G-näten har stängts ned kan vissa äldre mobiler inte ringa 112. Enligt krisinformation.se
        ska operatören ha kontaktat dig om din telefon berörs. Ring aldrig 112 för att testa mobilen. Är du osäker,
        följ instruktionerna hos din operatör. Har du en anhörig med äldre telefon kan du hjälpa till att kontrollera
        den.
      </p>

      <h2>Komplettera med radio</h2>
      <p>
        Mobilen ska inte vara din enda informationskälla. Sveriges Radio P4 är beredskapskanal och fortsätter att sända
        vid kris och krig, och en radio som går på batteri, solceller eller vev fungerar oberoende av mobilnätet. Läs
        mer i guiden om <Link href="/guider/kommunikation-i-kris">kommunikation i kris</Link>.
      </p>

      <Faq
        items={[
          {
            q: "Hur får jag mobilbatteriet att räcka längre vid strömavbrott?",
            a: "Slå på strömsparläget eller batterisparläget direkt, sänk ljusstyrkan och stäng av Bluetooth och platstjänster. Använd flygplansläge mellan gångerna du behöver nätet, och ladda från en powerbank eller i bilen – med motorn igång bara utomhus.",
          },
          {
            q: "Fungerar Google Maps utan internet?",
            a: "Ja, om du har laddat ner en offlinekarta i förväg. Enligt Google fungerar navigering bara om hela rutten ligger inom kartan, och kollektivtrafik, cykel och promenad fungerar inte offline. Kartor på iPhone har också offlinekartor.",
          },
          {
            q: "Vad gör jag om jag inte kommer fram på 112?",
            a: "Starta om telefonen, ta ut SIM-kortet och ring igen, eller låna någon annans mobil. Fungerar inget kan du ta dig till närmaste brandstation, där det ofta går att larma.",
          },
        ]}
      />
    </>
  );
}
