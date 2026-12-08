// Faktabasen: ett uppslagsverk med ord och begrepp inom hemberedskap. Varje ord får en egen sida
// under /fakta/<slug>, vilket ger många små sidor som svarar på "vad är ...?"-sökningar.
//
// Lägg till ett ord: kopiera ett block, välj ett ämne och skriv en kort definition (en mening)
// och en längre text. Länka gärna till en guide med `guides` och till andra ord med `related`.

export interface Term {
  slug: string;
  term: string;
  /** En mening som svarar på "vad är ...?" – visas i listor och i sökresultaten */
  short: string;
  /** Längre förklaring, ett stycke per rad */
  body: string[];
  topic: string;
  guides?: string[];
  related?: string[];
  /** Källa för påståenden som kan ändras, t.ex. myndighetsrekommendationer */
  source?: { name: string; url: string };
}

export const TERMS: Term[] = [
  {
    slug: "hemberedskap",
    term: "Hemberedskap",
    short: "Att kunna klara sig själv hemma utan samhällets hjälp i minst en vecka.",
    body: [
      "Hemberedskap betyder att hushållet har det som behövs för att klara sig i minst sju dagar om el, vatten, värme, betalningar eller varuleveranser slutar fungera. Det handlar om vatten, mat, värme, ljus, information och mediciner – och om en plan för hur ni ska göra.",
      "Myndigheten för civilt försvar rekommenderar att alla har hemberedskap. Ju fler som klarar sig själva, desto mer kan samhällets resurser läggas på dem som behöver hjälp mest.",
    ],
    topic: "grunderna",
    guides: ["hemberedskap-for-en-vecka"],
    related: ["rullande-lager", "myndigheten-for-civilt-forsvar", "totalforsvar"],
    source: { name: "Myndigheten för civilt försvar", url: "https://www.mcf.se/sv/rad-till-privatpersoner/hemberedskap---preppa-for-en-vecka/" },
  },
  {
    slug: "prepping",
    term: "Prepping",
    short: "Att förbereda sig och sitt hushåll för kriser, från strömavbrott till krig.",
    body: [
      "Ordet kommer från engelskans \"prepare\", förbereda. En prepper har förråd och kunskaper för att klara sig när samhällets funktioner inte fungerar. I Sverige används ordet ofta synonymt med hemberedskap, även om vissa preppare förbereder sig för betydligt längre tid än en vecka.",
      "Myndigheten för civilt försvar använder själv uttrycket \"preppa för en vecka\" för att beskriva den grundnivå som alla hushåll bör ha.",
    ],
    topic: "grunderna",
    guides: ["hemberedskap-for-en-vecka"],
    related: ["hemberedskap", "rullande-lager"],
  },
  {
    slug: "rullande-lager",
    term: "Rullande lager",
    short: "Ett förråd där du äter det äldsta först och fyller på med nytt, så att inget blir gammalt.",
    body: [
      "I stället för att ha en separat krislåda som står orörd i åratal använder du förrådet i vardagen. Nya varor ställs längst in, de äldsta tas först. Principen kallas också först in, först ut.",
      "Fördelen är att maten alltid är färsk, att du bara köper sådant familjen faktiskt äter och att förrådet inte kostar mer än vanlig mat.",
    ],
    topic: "mat",
    guides: ["krismat-for-en-vecka"],
    related: ["krismat", "hemberedskap"],
  },
  {
    slug: "krismat",
    term: "Krismat",
    short: "Mat som håller länge i rumstemperatur och kan ätas kall eller lagas med lite vatten och värme.",
    body: [
      "Bra krismat är energirik, tål rumstemperatur, kräver lite eller inget vatten och går att äta utan att lagas. Exempel är knäckebröd, konserver, nötter, müsli, torkad frukt, buljong, pulvermos och färdigrätter i påse.",
      "Räkna med ungefär 2 000–2 500 kilokalorier per vuxen och dygn. Undvik att bara lita på pasta och ris – de kräver både mycket vatten och lång koktid.",
    ],
    topic: "mat",
    guides: ["krismat-for-en-vecka"],
    related: ["rullande-lager", "stormkok", "frystorkad-mat"],
  },
  {
    slug: "frystorkad-mat",
    term: "Frystorkad mat",
    short: "Mat som torkats i frysvakuum så att den håller i flera år och blir lätt.",
    body: [
      "Frystorkad mat, ofta kallad friluftsmat eller expeditionsmat, tillagas genom att man häller kokande vatten direkt i påsen. Den väger lite och har lång hållbarhet, ofta flera år.",
      "Nackdelen i en kris är att den kräver varmt vatten – och därmed både vatten och bränsle. Den är också dyrare per måltid än konserver. Se den som ett komplement till vanlig mat i förrådet.",
    ],
    topic: "mat",
    guides: ["krismat-for-en-vecka"],
    related: ["krismat", "stormkok"],
  },
  {
    slug: "vattendunk",
    term: "Vattendunk",
    short: "En tät behållare för att förvara eller hämta dricksvatten, ofta 5–20 liter.",
    body: [
      "En vattendunk behövs både för att lagra vatten hemma och för att hämta vatten från en nödvattentank om kommunen ställer ut sådana. Välj en dunk avsedd för livsmedel, gärna med tappkran.",
      "Hopfällbara dunkar tar liten plats när de inte används, men stela dunkar är tåligare och lättare att hålla rena. Tänk på att 10 liter vatten väger 10 kilo – flera mindre dunkar kan vara lättare att bära än en stor.",
    ],
    topic: "vatten",
    guides: ["hur-mycket-vatten-behover-man"],
    related: ["nodvatten", "vattenreningstablett"],
  },
  {
    slug: "nodvatten",
    term: "Nödvatten",
    short: "Dricksvatten som kommunen delar ut när vattenledningsnätet inte fungerar.",
    body: [
      "Om dricksvattnet i kranen inte går att använda ansvarar kommunen för att ordna nödvatten, ofta genom tankar eller tankbilar som ställs ut på bestämda platser. Du behöver själv ha något att bära hem vattnet i.",
      "Var tänker din kommun ställa ut nödvatten? Information ges via kommunens webbplats, lokalradion och krisinformation.se.",
    ],
    topic: "vatten",
    guides: ["hur-mycket-vatten-behover-man"],
    related: ["vattendunk", "kokningsrekommendation", "trygghetspunkt"],
  },
  {
    slug: "kokningsrekommendation",
    term: "Kokningsrekommendation",
    short: "Ett besked från kommunen om att kranvattnet måste kokas innan du dricker det.",
    body: [
      "Kommunen går ut med en kokningsrekommendation när det finns risk att dricksvattnet innehåller bakterier, virus eller parasiter, till exempel efter en ledningsläcka eller översvämning.",
      "Följ alltid kommunens anvisningar om hur länge vattnet ska koka och vad det ska användas till. Det gäller ofta även vatten till tandborstning och till att skölja grönsaker.",
    ],
    topic: "vatten",
    guides: ["hur-mycket-vatten-behover-man"],
    related: ["nodvatten", "vattenreningstablett"],
  },
  {
    slug: "vattenreningstablett",
    term: "Vattenreningstablett",
    short: "Tabletter som desinficerar vatten från till exempel en sjö eller brunn.",
    body: [
      "Reningstabletter, ofta med klor eller klordioxid, dödar de flesta bakterier och virus i vatten. De tar inte bort smuts, kemikalier eller gifter, så vattnet bör vara så klart som möjligt först – sila det gärna genom en tygbit.",
      "Följ alltid förpackningens doseringsanvisning och väntetid. Tabletter är ett komplement till lagrat vatten, inte en ersättning.",
    ],
    topic: "vatten",
    guides: ["hur-mycket-vatten-behover-man"],
    related: ["vattenfilter", "kokningsrekommendation"],
  },
  {
    slug: "vattenfilter",
    term: "Vattenfilter",
    short: "Ett filter som silar bort bakterier och parasiter ur vatten från naturen.",
    body: [
      "Portabla vattenfilter för friluftsliv tar bort bakterier och parasiter mekaniskt. Många filter tar inte bort virus eller kemikalier – kontrollera vad just ditt filter klarar.",
      "Ett filter är ett bra komplement om du har tillgång till en sjö, å eller brunn i närheten. Kombinera gärna med kokning eller reningstabletter för att vara säker.",
    ],
    topic: "vatten",
    guides: ["hur-mycket-vatten-behover-man"],
    related: ["vattenreningstablett", "nodvatten"],
  },
  {
    slug: "stormkok",
    term: "Stormkök",
    short: "Ett vindskyddat friluftskök som drivs med sprit eller gas.",
    body: [
      "Ett stormkök gör det möjligt att koka vatten och laga mat när spisen inte fungerar. De vanligaste drivs med T-röd (rödsprit) eller gas.",
      "Använd det utomhus eller i ett mycket välventilerat utrymme, aldrig nära brännbart material, och lämna det aldrig obevakat. Glöm inte bränsle – räkna med att koka vatten flera gånger om dagen.",
    ],
    topic: "mat",
    guides: ["krismat-for-en-vecka", "hall-varmen-vid-stromavbrott"],
    related: ["kolmonoxid", "krismat"],
  },
  {
    slug: "kolmonoxid",
    term: "Kolmonoxid",
    short: "En luktfri, färglös och giftig gas som bildas när något brinner med för lite syre.",
    body: [
      "Kolmonoxid bildas vid ofullständig förbränning, till exempel från grillar, gasolvärmare, stormkök, elverk och kaminer med dåligt drag. Gasen går inte att känna och kan vara dödlig.",
      "Använd aldrig grill, elverk eller kök som är gjorda för utomhusbruk inomhus. En kolmonoxidvarnare är billig och varnar innan halterna blir farliga. Symtom är huvudvärk, yrsel, illamående och trötthet.",
    ],
    topic: "varme",
    guides: ["hall-varmen-vid-stromavbrott"],
    related: ["stormkok", "elverk"],
  },
  {
    slug: "vevradio",
    term: "Vevradio",
    short: "En radio som laddas genom att du vevar på en handtag, ofta kombinerad med solcell och ficklampa.",
    body: [
      "En vevradio fungerar även när batterierna är slut och strömmen är borta. Många modeller har också en solcell, en ficklampa och ett USB-uttag för att ladda mobilen en liten bit.",
      "Kontrollera att radion tar emot FM – det är där Sveriges Radio P4 sänder viktig information i en kris. En vanlig batteriradio med extra batterier fungerar också utmärkt.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris"],
    related: ["p4-beredskapskanal", "vma", "powerbank"],
  },
  {
    slug: "p4-beredskapskanal",
    term: "P4 som beredskapskanal",
    short: "Sveriges Radio P4 är den kanal som sänder viktiga meddelanden till allmänheten i en kris.",
    body: [
      "Sveriges Radio har ett särskilt beredskapsansvar och P4 är den kanal där VMA och information från myndigheter sänds. P4 har lokala kanaler över hela landet, så du får även information om det som händer där du bor.",
      "Ta reda på vilken frekvens P4 har där du bor och skriv upp den på radion eller på er krisplan.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris"],
    related: ["vma", "vevradio"],
  },
  {
    slug: "vma",
    term: "VMA – Viktigt meddelande till allmänheten",
    short: "Ett varningssystem som används när det finns fara för liv, hälsa, egendom eller miljö.",
    body: [
      "VMA sänds i radio och tv och skickas som sms och mobilmeddelanden till mobiler i det drabbade området. Det kan till exempel gälla en stor brand med giftig rök, ett gasutsläpp eller ett hot mot dricksvattnet.",
      "I vissa områden ljuder också utomhussignalen Hesa Fredrik. Då ska du gå inomhus, stänga dörrar, fönster och ventilation och lyssna på Sveriges Radio P4.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris"],
    related: ["hesa-fredrik", "p4-beredskapskanal", "113-13"],
    source: { name: "Krisinformation.se", url: "https://www.krisinformation.se/" },
  },
  {
    slug: "hesa-fredrik",
    term: "Hesa Fredrik",
    short: "Smeknamnet på det svenska utomhusvarningssystemet med tyfoner.",
    body: [
      "Hesa Fredrik testas klockan 15.00 den första helgfria måndagen i mars, juni, september och december. Hör du signalen vid någon annan tidpunkt är det på riktigt.",
      "Signalen för VMA är 7 sekunders ljud följt av 14 sekunders tystnad, upprepat i minst 2 minuter. Signalen för faran över är en sammanhängande signal på 30 sekunder. I krig används också signaler för flyglarm och beredskapslarm.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris"],
    related: ["vma", "p4-beredskapskanal"],
  },
  {
    slug: "113-13",
    term: "113 13",
    short: "Sveriges nationella informationsnummer vid olyckor och kriser.",
    body: [
      "Hit ringer du för att få eller lämna information om en allvarlig händelse, när det inte är bråttom. Vid fara för liv, hälsa eller egendom ringer du alltid 112.",
      "Spara numret i telefonen och skriv upp det på papper i krisplanen, eftersom mobilen kan vara urladdad.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris"],
    related: ["vma", "trygghetspunkt"],
  },
  {
    slug: "trygghetspunkt",
    term: "Trygghetspunkt",
    short: "En plats i kommunen där du kan få information och hjälp när andra kanaler inte fungerar.",
    body: [
      "Många kommuner har förberett trygghetspunkter, ofta i skolor, bibliotek eller idrottshallar, som öppnas vid en större kris. Där kan du få information, larma om nödläge och ibland få värme eller vatten.",
      "Ta reda på var de närmaste trygghetspunkterna finns innan något händer – informationen finns på din kommuns webbplats.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris", "hemberedskap-for-en-vecka"],
    related: ["113-13", "nodvatten"],
  },
  {
    slug: "betalningsberedskap",
    term: "Betalningsberedskap",
    short: "Att kunna betala även när ett eller flera betalsätt slutar fungera.",
    body: [
      "Riksbanken rekommenderar att hushåll har flera olika betalsätt: kort från olika kortnätverk, en betaltjänst i mobilen som Swish, fysiska kort och pinkoder lätt tillgängliga och cirka 1 000 kronor i kontanter per vuxen i blandade valörer.",
      "Riksbanken uppmanar också till att använda kontanter regelbundet i vardagen, så att kontanthanteringen hålls i gång och fungerar i en kris.",
    ],
    topic: "pengar",
    guides: ["kontanter-hemma"],
    related: ["hemberedskap"],
    source: {
      name: "Riksbanken",
      url: "https://www.riksbank.se/sv/betalningar--kontanter/betalningsberedskap/rekommendationer-till-allmanheten/",
    },
  },
  {
    slug: "powerbank",
    term: "Powerbank",
    short: "Ett laddningsbart batteri för att ladda mobilen och andra USB-prylar utan el.",
    body: [
      "Kapaciteten anges i milliampertimmar (mAh). En powerbank på 20 000 mAh räcker ofta till tre–fyra fulla laddningar av en vanlig mobil, beroende på telefonens batteri och förluster vid laddningen.",
      "Ladda powerbanken regelbundet – de flesta tappar laddning sakta när de ligger oanvända. Kombinera gärna med en solcellsladdare för längre avbrott.",
    ],
    topic: "el-och-ljus",
    guides: ["stromavbrott-ljus-och-laddning"],
    related: ["solcellsladdare", "vevradio"],
  },
  {
    slug: "solcellsladdare",
    term: "Solcellsladdare",
    short: "En vikbar solpanel som laddar mobil och powerbank via USB.",
    body: [
      "En solcellsladdare gör att du kan fylla på powerbanken även under ett långt strömavbrott. Effekten anges i watt – ju fler watt, desto snabbare laddning i fullt solljus.",
      "På vintern i Sverige ger solpanelen betydligt mindre än på sommaren, särskilt i norr. Se den som ett komplement till förladdade powerbanks.",
    ],
    topic: "el-och-ljus",
    guides: ["stromavbrott-ljus-och-laddning"],
    related: ["powerbank", "portabel-kraftstation"],
  },
  {
    slug: "portabel-kraftstation",
    term: "Portabel kraftstation",
    short: "Ett stort uppladdningsbart batteri med vanliga eluttag, USB och ofta solcellsingång.",
    body: [
      "En portabel kraftstation är som en mycket stor powerbank med 230-voltsuttag. Den kan driva lampor, en router, en laptop eller en liten kyl en tid, och kan laddas med solpaneler.",
      "Den är tyst och avgasfri och kan därför användas inomhus, till skillnad från ett bensindrivet elverk. Kapaciteten anges i wattimmar (Wh).",
    ],
    topic: "el-och-ljus",
    guides: ["stromavbrott-ljus-och-laddning"],
    related: ["elverk", "solcellsladdare", "powerbank"],
  },
  {
    slug: "elverk",
    term: "Elverk",
    short: "En generator som gör el med hjälp av en bensin- eller dieselmotor.",
    body: [
      "Ett elverk ger el så länge du har bränsle. Det måste alltid stå utomhus, en bit från fönster och ventiler, eftersom avgaserna innehåller kolmonoxid.",
      "Koppla aldrig in ett elverk i husets elcentral på egen hand. Det kräver en omkopplare som installeras av en behörig elinstallatör – annars kan ström matas ut på elnätet och skada de som reparerar det.",
    ],
    topic: "el-och-ljus",
    guides: ["stromavbrott-ljus-och-laddning"],
    related: ["portabel-kraftstation", "kolmonoxid"],
  },
  {
    slug: "nodtoalett",
    term: "Nödtoalett",
    short: "En tillfällig toalett, till exempel en hink med soppåse, när det inte går att spola.",
    body: [
      "Om vattnet försvinner går det inte att spola, och att spola med hinkvatten slösar på dricksvattnet. En enkel nödtoalett görs av en hink eller själva toalettstolen med en kraftig soppåse, där du strör i kattsand, torvströ eller sågspån efter varje besök.",
      "Knyt ihop påsarna och förvara dem svalt och avskilt tills kommunen meddelar hur avfallet ska hanteras.",
    ],
    topic: "hygien-och-halsa",
    guides: ["toalett-utan-vatten"],
    related: ["hemberedskap"],
  },
  {
    slug: "totalforsvar",
    term: "Totalförsvar",
    short: "Den verksamhet som behövs för att förbereda Sverige för krig – både militärt och civilt försvar.",
    body: [
      "Totalförsvaret består av det militära försvaret och det civila försvaret. Det civila försvaret omfattar hela samhället: myndigheter, kommuner, regioner, företag, frivilliga organisationer och enskilda människor.",
      "Alla som bor i Sverige och är mellan 16 och 70 år omfattas av totalförsvarsplikt och kan behöva bidra om Sverige hamnar i krig.",
    ],
    topic: "grunderna",
    related: ["civilt-forsvar", "hojd-beredskap", "hemberedskap"],
  },
  {
    slug: "civilt-forsvar",
    term: "Civilt försvar",
    short: "Den del av totalförsvaret som skyddar befolkningen och håller samhället i gång i krig.",
    body: [
      "Det civila försvaret ska skydda civilbefolkningen, se till att de viktigaste samhällsfunktionerna fungerar och stödja Försvarsmakten. Din egen hemberedskap är en del av det civila försvaret.",
    ],
    topic: "grunderna",
    related: ["totalforsvar", "myndigheten-for-civilt-forsvar"],
  },
  {
    slug: "hojd-beredskap",
    term: "Höjd beredskap",
    short: "Ett läge som regeringen kan besluta om när Sverige är i krig eller krigsfara.",
    body: [
      "Höjd beredskap är antingen skärpt beredskap eller högsta beredskap. Om Sverige är i krig gäller automatiskt högsta beredskap. Vid höjd beredskap gäller särskilda lagar, och totalförsvarsplikten kan aktiveras.",
    ],
    topic: "grunderna",
    related: ["totalforsvar", "civilt-forsvar"],
  },
  {
    slug: "myndigheten-for-civilt-forsvar",
    term: "Myndigheten för civilt försvar (MCF)",
    short: "Den myndighet som samordnar Sveriges civila försvar och ger råd om hemberedskap.",
    body: [
      "Myndigheten för civilt försvar ersatte Myndigheten för samhällsskydd och beredskap (MSB) den 1 januari 2026. Myndigheten ger bland annat ut broschyren Om krisen eller kriget kommer och råd om hemberedskap på mcf.se.",
    ],
    topic: "grunderna",
    related: ["om-krisen-eller-kriget-kommer", "civilt-forsvar"],
    source: { name: "mcf.se", url: "https://www.mcf.se/" },
  },
  {
    slug: "om-krisen-eller-kriget-kommer",
    term: "Om krisen eller kriget kommer",
    short: "Broschyren som skickats till alla svenska hushåll med råd om beredskap, kris och krig.",
    body: [
      "Broschyren skickades ut första gången 2018 och i en uppdaterad version i november 2024. Den beskriver hur du förbereder dig, vad varningssignalerna betyder, hur du hittar skyddsrum och hur du känner igen falsk information.",
      "Den finns att läsa och ladda ner på flera språk hos Myndigheten för civilt försvar.",
    ],
    topic: "grunderna",
    guides: ["hemberedskap-for-en-vecka"],
    related: ["myndigheten-for-civilt-forsvar", "skyddsrum"],
  },
  {
    slug: "skyddsrum",
    term: "Skyddsrum",
    short: "Ett förstärkt utrymme som ska skydda befolkningen mot vapenverkan i krig.",
    body: [
      "Sverige har omkring 64 000 skyddsrum med plats för ungefär 7 miljoner människor. De finns ofta i källare i flerbostadshus, skolor och kontor och används till annat i fredstid. Fastighetsägaren ansvarar för att skyddsrummet kan iordningställas inom 48 timmar.",
      "Du har rätt att gå till närmaste skyddsrum, oavsett var du bor. Myndigheten för civilt försvar har en karta där du kan se var skyddsrummen finns.",
    ],
    topic: "grunderna",
    related: ["om-krisen-eller-kriget-kommer", "hesa-fredrik"],
  },
];

export const term = (slug: string) => TERMS.find((t) => t.slug === slug);
export const termsIn = (topicSlug: string) => TERMS.filter((t) => t.topic === topicSlug);
export const termsForGuide = (guideSlug: string) => TERMS.filter((t) => t.guides?.includes(guideSlug));
export const alphabetical = (list: Term[]) => [...list].sort((a, b) => a.term.localeCompare(b.term, "sv"));
