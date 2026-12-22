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
    guides: ["krisplan-for-familjen", "hemberedskap-for-en-vecka", "hemberedskap-pa-budget", "prepping-for-nyborjare"],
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
    guides: ["hemberedskap-for-en-vecka", "prepping-for-nyborjare"],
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
    guides: ["krismat-for-en-vecka", "hemberedskap-pa-budget"],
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
    guides: ["krismat-for-en-vecka", "krismat-utan-tillagning", "krismeny-for-en-vecka"],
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
    guides: ["krismat-for-en-vecka", "frystorkad-mat"],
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
    guides: ["hur-mycket-vatten-behover-man", "valj-vattendunk"],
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
    guides: ["hur-mycket-vatten-behover-man", "kommunen-i-kris"],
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
    guides: ["koka-vatten", "hur-mycket-vatten-behover-man"],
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
    guides: ["hur-mycket-vatten-behover-man", "vattenfilter-for-kris"],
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
    guides: ["krismat-for-en-vecka", "hall-varmen-vid-stromavbrott", "laga-mat-utan-el"],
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
    guides: ["hall-varmen-vid-stromavbrott", "gasolvarmare-inomhus", "braskamin-som-reservvarme", "ved-for-en-vecka", "brandvarnare"],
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
    guides: ["kommunikation-i-kris", "valj-vevradio"],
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
      "VMA sänds i radio och tv och skickas till mobiler i det drabbade området, sedan den 1 juli 2026 även med varningslarmet SE-Alert. Det kan till exempel gälla en stor brand med giftig rök, ett gasutsläpp eller ett hot mot dricksvattnet.",
      "I vissa områden ljuder också utomhussignalen Hesa Fredrik. Då ska du gå inomhus, stänga dörrar, fönster och ventilation och lyssna på Sveriges Radio P4.",
    ],
    topic: "kommunikation",
    guides: ["se-alert", "kommunikation-i-kris"],
    related: ["se-alert", "hesa-fredrik", "p4-beredskapskanal", "113-13"],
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
    guides: ["kommunikation-i-kris", "mobilen-i-kris", "viktiga-telefonnummer"],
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
    guides: ["kommunikation-i-kris", "hemberedskap-for-en-vecka", "kommunen-i-kris"],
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
    guides: ["kontanter-hemma", "giltiga-sedlar-och-mynt", "ekonomisk-beredskap", "viktiga-papper-i-kris"],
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
    guides: ["stromavbrott-ljus-och-laddning", "batterier-for-beredskap", "mobilen-i-kris"],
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
    guides: ["stromavbrott-ljus-och-laddning", "solceller-och-batteri-som-reservkraft"],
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
    guides: ["stromavbrott-ljus-och-laddning", "valj-portabel-kraftstation"],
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
    guides: ["stromavbrott-ljus-och-laddning", "elverk-for-villan"],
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
    guides: ["hemberedskap-for-en-vecka", "om-krisen-eller-kriget-kommer"],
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
    guides: ["skyddsrum", "beredskap-i-bostadsrattsforeningen"],
    related: ["om-krisen-eller-kriget-kommer", "hesa-fredrik"],
  },
  {
    slug: "krisvaska",
    term: "Krisväska",
    short: "En packad väska med det viktigaste om du snabbt måste lämna hemmet.",
    body: [
      "En krisväska (kallas ibland evakueringsväska eller go-bag) innehåller mediciner, id-handlingar, kontanter, laddare, varma kläder, vatten och lite mat – det du behöver de första dygnen om du måste lämna bostaden, till exempel vid brand, översvämning eller evakuering.",
      "Väskan ska stå lättillgänglig och gås igenom ett par gånger om året, så att mediciner och kläder fortfarande stämmer.",
    ],
    topic: "grunderna",
    guides: ["krisvaska-packlista"],
    related: ["hemberedskap"],
  },
  {
    slug: "beredskapslarm",
    term: "Beredskapslarm",
    short: "Varningssignal via Hesa Fredrik som betyder att Sverige har höjt till högsta beredskap.",
    body: [
      "Beredskapslarmet ljuder i utomhusvarningssystemet när regeringen beslutat om högsta beredskap. Den som är totalförsvarspliktig ska då inställa sig enligt sin krigsplacering.",
      "Lyssna på Sveriges Radio P4 och följ myndigheternas information när larmet ljuder.",
    ],
    topic: "kommunikation",
    guides: ["om-krisen-eller-kriget-kommer"],
    related: ["hesa-fredrik", "flyglarm", "hojd-beredskap", "totalforsvarsplikt"],
  },
  {
    slug: "flyglarm",
    term: "Flyglarm",
    short: "Varningssignal som betyder att flyganfall hotar – sök skydd direkt.",
    body: [
      "Flyglarm ljuder i utomhusvarningssystemet när det finns risk för flyganfall. Då ska du omedelbart söka skydd, helst i ett skyddsrum eller annat skyddat utrymme, och lyssna på radio för mer information.",
      "Signalen \"faran över\" betyder att hotet har upphört i området.",
    ],
    topic: "kommunikation",
    guides: ["skyddsrum", "om-krisen-eller-kriget-kommer"],
    related: ["hesa-fredrik", "beredskapslarm", "skyddsrum"],
  },
  {
    slug: "faran-over",
    term: "Faran över",
    short: "Signal i utomhusvarningssystemet – en lång obruten ton i 30 sekunder – som betyder att faran har upphört.",
    body: [
      "Faran över ljuder i utomhusvarningssystemet (Hesa Fredrik) efter ett viktigt meddelande till allmänheten eller ett flyglarm, när hotet i området har upphört. Signalen är en lång obruten ton i 30 sekunder.",
      "Du hör den också vid de vanliga testerna: utomhusvarningen testas klockan 15.00 den första helgfria måndagen i mars, juni, september och december, och klockan 15.05 kommer signalen faran över. Följ myndigheternas information i radio, till exempel Sveriges Radio P4, om vad som gäller efteråt.",
    ],
    topic: "kommunikation",
    guides: ["om-krisen-eller-kriget-kommer"],
    related: ["hesa-fredrik", "vma", "flyglarm"],
    source: { name: "Myndigheten för civilt försvar: Utomhusvarning – Hesa Fredrik", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/viktigt-meddelande-till-allmanheten-vma-och-andra-varningar/utomhusvarning--hesa-fredrik/" },
  },
  {
    slug: "hemvarnet",
    term: "Hemvärnet",
    short: "Den del av Försvarsmakten som består av lokalt förankrade, frivilliga soldater.",
    body: [
      "Hemvärnet ingår i Försvarsmakten och är organiserat i bataljoner runt om i landet. Soldaterna har ofta civila jobb och övar regelbundet. Uppgiften är bland annat att bevaka och skydda viktiga platser och stödja samhället vid kriser.",
      "Den som vill bidra till totalförsvaret kan söka till Hemvärnet via Försvarsmakten.",
    ],
    topic: "grunderna",
    guides: ["frivilliga-forsvarsorganisationer"],
    related: ["totalforsvar", "civilforsvarsforbundet"],
  },
  {
    slug: "civilforsvarsforbundet",
    term: "Civilförsvarsförbundet",
    short: "Ideell frivillig försvarsorganisation som utbildar allmänheten i hemberedskap och krisberedskap.",
    body: [
      "Civilförsvarsförbundet är en av Sveriges frivilliga försvarsorganisationer. Förbundet håller kurser och informationsträffar om bland annat hemberedskap och har lokala föreningar i många kommuner.",
      "Att engagera sig i en frivillig försvarsorganisation är ett sätt att både lära sig mer och göra nytta för andra i en kris.",
    ],
    topic: "grunderna",
    guides: ["hemberedskap-for-en-vecka", "frivilliga-forsvarsorganisationer"],
    related: ["hemberedskap", "civilt-forsvar", "hemvarnet"],
  },
  {
    slug: "totalforsvarsplikt",
    term: "Totalförsvarsplikt",
    short: "Plikten för alla som bor i Sverige och är 16–70 år att bidra till totalförsvaret.",
    body: [
      "Totalförsvarsplikten kan fullgöras som värnplikt, civilplikt eller allmän tjänsteplikt. Allmän tjänsteplikt aktiveras av regeringen och kan innebära att du fortsätter i ditt nuvarande arbete eller att Arbetsförmedlingen anvisar dig till annat arbete som är viktigt för totalförsvaret.",
      "Den som har fått en krigsplacering ska känna till den – det kan gälla både militär och civil verksamhet, till exempel genom arbetsgivaren.",
    ],
    topic: "grunderna",
    guides: ["om-krisen-eller-kriget-kommer", "civilplikt-och-krigsplacering", "civilplikt-for-elektriker", "civilplikt-for-sjukskoterskor"],
    related: ["totalforsvar", "hojd-beredskap", "beredskapslarm"],
  },
  {
    slug: "gasol",
    term: "Gasol",
    short: "Flytande gas (främst propan) i flaska, som används till kök, grill och värmare.",
    body: [
      "Gasol förvaras under tryck som vätska och blir gas när den släpps ut. Gasen är tyngre än luft och samlas därför nära golvet om något läcker – därför är källare en olämplig plats för gasolflaskor.",
      "Det finns gränser för hur mycket gasol som får förvaras i bostaden, och apparater ska användas med god ventilation. Läs mer i guiden om gasolvärmare.",
    ],
    topic: "varme",
    guides: ["gasolvarmare-inomhus", "laga-mat-utan-el"],
    related: ["kolmonoxid", "stormkok"],
  },
  {
    slug: "wattimme",
    term: "Wattimme (Wh) och mAh",
    short: "Wh anger hur mycket energi ett batteri rymmer; mAh anger laddning vid en viss spänning.",
    body: [
      "Wattimmar (Wh) är det bästa måttet för att jämföra batterier, eftersom det tar hänsyn till spänningen. Kapacitet i mAh går att räkna om: Wh = mAh × volt / 1000. En powerbank på 20 000 mAh med celler på 3,7 V rymmer alltså omkring 74 Wh.",
      "När du väljer kraftstation eller powerbank: räkna ut hur många wattimmar dina prylar drar per dygn och lägg till marginal för förluster.",
    ],
    topic: "el-och-ljus",
    guides: ["valj-portabel-kraftstation", "stromavbrott-ljus-och-laddning"],
    related: ["powerbank", "portabel-kraftstation", "lifepo4"],
  },
  {
    slug: "lifepo4",
    term: "LiFePO4",
    short: "Litiumjärnfosfat – en batterikemi som tål många laddcykler och är termiskt stabil.",
    body: [
      "LiFePO4-batterier används i många portabla kraftstationer och hemmabatterier. De tål betydligt fler laddcykler än vanliga litiumjonbatterier och anses som stabilare vid värme, men väger mer per wattimme.",
      "För beredskap är livslängden en fördel: batteriet håller många år även om du använder det i vardagen.",
    ],
    topic: "el-och-ljus",
    guides: ["valj-portabel-kraftstation", "solceller-och-batteri-som-reservkraft"],
    related: ["portabel-kraftstation", "wattimme"],
  },
  {
    slug: "kaliumjodid",
    term: "Kaliumjodid (jodtablett)",
    short: "Det verksamma ämnet i jodtabletter, som skyddar sköldkörteln mot radioaktivt jod.",
    body: [
      "Vid en kärnkraftsolycka kan radioaktivt jod spridas. Tar man kaliumjodid i rätt tid mättas sköldkörteln med vanligt jod och tar då inte upp det radioaktiva.",
      "Jodtabletter ska bara tas när myndigheterna uppmanar till det. De skyddar inte mot annan strålning.",
    ],
    topic: "hygien-och-halsa",
    guides: ["jodtabletter"],
  },
  {
    slug: "raddningsfilt",
    term: "Räddningsfilt",
    short: "Tunn, metalliserad plastfolie som reflekterar kroppsvärme och skyddar mot nedkylning.",
    body: [
      "En räddningsfilt väger nästan ingenting och tar minimal plats. Den används för att hålla en skadad eller nedkyld person varm och hör hemma i första hjälpen-väskan, krisväskan och bilen.",
      "Filten fungerar bäst under en filt eller jacka och mot vind; den ersätter inte varma kläder.",
    ],
    topic: "hygien-och-halsa",
    guides: ["krisvaska-packlista", "beredskap-i-bilen-pa-vintern"],
    related: ["krisvaska"],
  },
  {
    slug: "pmr-radio",
    term: "PMR-radio (PMR446)",
    short: "Licensfri kommunikationsradio för korta avstånd, som fungerar utan mobilnät.",
    body: [
      "PMR446 är frekvensbandet 446,0–446,2 MHz, som i Sverige får användas utan tillstånd av handhållna radioapparater med inbyggd antenn och en effekt på högst 500 mW e.r.p. Räckvidden är i praktiken ofta några hundra meter till ett par kilometer, beroende på terräng och bebyggelse.",
      "I en kris kan PMR-radio hålla ihop familjen eller grannskapet när mobilnätet ligger nere. Kom överens i förväg om kanal och tider.",
    ],
    topic: "kommunikation",
    guides: ["pmr-och-jaktradio"],
    related: ["vevradio"],
    source: { name: "PTSFS 2025:1 – föreskrifter om undantag från tillståndsplikt", url: "https://pts.se/contentassets/b05c8a7d01a64783aafc6a19e1b78590/ptsfs-2025-1-foreskrifter-om-undantag-fran-tillstandsplikt-for-anvandning-av-vissa-radiosandare.pdf" },
  },
  {
    slug: "bast-fore",
    term: "Bäst före",
    short: "Datum till vilket tillverkaren garanterar kvaliteten – maten är ofta bra även efteråt.",
    body: [
      "Bäst före-datum är en kvalitetsgaranti, inte en gräns för när maten blir farlig. Torra och konserverade varor håller ofta långt efter datumet om förpackningen är hel. Lita på syn, lukt och smak.",
      "Sista förbrukningsdag gäller däremot varor som snabbt kan bli hälsofarliga, till exempel viss köttfärs och färsk fisk, och ska följas.",
    ],
    topic: "mat",
    guides: ["hallbarhet-bast-fore"],
    related: ["rullande-lager", "krismat"],
  },
  {
    slug: "desinformation",
    term: "Desinformation",
    short: "Medvetet falsk eller vilseledande information som sprids för att skada.",
    body: [
      "I en kris eller ett krig kan desinformation användas för att skapa oro, splittring eller misstro mot myndigheter. Den kan spridas via sociala medier, falska webbsidor eller rykten.",
      "Kontrollera avsändaren, jämför med officiella källor som krisinformation.se och Sveriges Radio, och tänk efter innan du delar vidare.",
    ],
    topic: "kommunikation",
    guides: ["kallkritik-i-kris"],
    related: ["krisinformation-se"],
  },
  {
    slug: "krisinformation-se",
    term: "Krisinformation.se",
    short: "Myndigheternas gemensamma webbplats för information vid kriser och allvarliga händelser.",
    body: [
      "På krisinformation.se samlas information från myndigheter, regioner och kommuner när något allvarligt händer, till exempel stora strömavbrott, bränder eller störningar i dricksvattnet. Webbplatsen har också en app.",
      "Tillsammans med Sveriges Radio P4 är det en av de viktigaste källorna att följa i en kris.",
    ],
    topic: "kommunikation",
    guides: ["kommunikation-i-kris", "kallkritik-i-kris", "snooveder-hemma"],
    related: ["p4-beredskapskanal", "vma", "desinformation", "113-13"],
  },
  {
    slug: "beredskapsveckan",
    term: "Beredskapsveckan",
    short: "Årlig nationell kampanj som uppmanar hushåll att förbereda sig för kriser.",
    body: [
      "Under Beredskapsveckan, som brukar hållas på hösten, ordnar myndigheter, kommuner och frivilliga organisationer aktiviteter och information om hemberedskap.",
      "Veckan är ett bra tillfälle att gå igenom förrådet, testa ficklampor och radio och prata igenom krisplanen med familjen.",
    ],
    topic: "grunderna",
    guides: ["krisplan-for-familjen", "hemberedskap-for-en-vecka"],
    related: ["hemberedskap", "myndigheten-for-civilt-forsvar"],
  },
  {
    slug: "sotning",
    term: "Sotning",
    short: "Rengöring av eldstäder och rökkanaler för att minska risken för brand, som kommunen ansvarar för.",
    body: [
      "Enligt lagen om skydd mot olyckor ansvarar kommunen för att fasta eldstäder och tillhörande rökkanaler rengörs (sotas) och brandskyddskontrolleras. Kommunen får i vissa fall låta fastighetsägaren sota själv, om det kan ske på ett brandsäkert sätt.",
      "Sot och tjära i skorstenen kan börja brinna – så kallad soteld. Hur ofta din eldstad ska sotas beror på typ av eldstad och hur mycket du eldar; kontakta kommunens sotare om du är osäker. Har du en kamin som reservvärme är det klokt att se till att den är sotad och kontrollerad innan du behöver den.",
    ],
    topic: "varme",
    guides: ["braskamin-som-reservvarme", "ved-for-en-vecka"],
    related: ["kolmonoxid"],
    source: { name: "Lag (2003:778) om skydd mot olyckor", url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2003778-om-skydd-mot-olyckor_sfs-2003-778/" },
  },
  {
    slug: "se-alert",
    term: "SE-Alert",
    short: "Varningslarm som skickar VMA direkt till mobiler i ett drabbat område, utan app eller registrering.",
    body: [
      "SE-Alert togs i drift den 1 juli 2026 och bygger på tekniken cell broadcast, som når alla kompatibla mobiler i ett område på några sekunder. Mobilen ger ifrån sig en skarp signal i tio sekunder, vibrerar och visar ett meddelande.",
      "Systemet kompletterar radio, tv, sms och Hesa Fredrik. För att få larmet behöver mobilen vara uppdaterad, påslagen och ansluten till mobilnätet i det drabbade området.",
    ],
    topic: "kommunikation",
    guides: ["se-alert", "kommunikation-i-kris"],
    related: ["vma", "hesa-fredrik"],
    source: { name: "Myndigheten för civilt försvar", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/viktigt-meddelande-till-allmanheten-vma-och-andra-varningar/se-alert/" },
  },
  {
    slug: "t-rod",
    term: "T-röd (rödsprit)",
    short: "Denaturerad sprit som används som bränsle i spritkök.",
    body: [
      "T-röd är etanol som har gjorts odrickbar. Den är ett vanligt bränsle i stormkök och lätt att förvara, men räknas som mycket brandfarlig och brinner med en nästan osynlig låga.",
      "Fyll aldrig på en brännare som är tänd eller varm. I en lägenhet i ett flerbostadshus får du ha behållare som rymmer högst 5 liter brandfarlig vätska.",
    ],
    topic: "mat",
    guides: ["forvara-bensin-hemma", "laga-mat-utan-el"],
    related: ["stormkok", "flampunkt"],
    source: { name: "Myndigheten för civilt försvar", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/brandfarliga-vatskor-i-hem--och-fritidsmiljo/" },
  },
  {
    slug: "flampunkt",
    term: "Flampunkt",
    short: "Den lägsta temperatur där en vätska avger så mycket ånga att den kan antändas.",
    body: [
      "Ju lägre flampunkt, desto lättare börjar vätskan brinna. Bensin kan antändas vid vanliga temperaturer både inne och ute, medan diesel har betydligt högre flampunkt.",
      "Flampunkten avgör hur mycket du får ha hemma utan tillstånd: högst 100 liter för vätskor med flampunkt upp till 60 °C och högst 10 000 liter för vätskor med högre flampunkt.",
    ],
    topic: "el-och-ljus",
    guides: ["forvara-bensin-hemma"],
    related: ["t-rod", "elverk"],
    source: { name: "Myndigheten för civilt försvar", url: "https://www.mcf.se/sv/rad-till-privatpersoner/brandsakerhet/brandfarliga-gaser-och-vatskor-i-hem--och-fritidsmiljo/mangd-brandfarlig-vatska-och-gas-du-far-forvara-hemma/" },
  },
  {
    slug: "utrymning",
    term: "Utrymning",
    short: "Att människor flyttas från ett område eller en byggnad när det är fara för liv och hälsa.",
    body: [
      "Vid en olycka, till exempel en brand, beslutar räddningstjänsten om utrymning. Polisen kan också besluta om det vid ett allvarligt hot, och under höjd beredskap är det länsstyrelsen som beslutar.",
      "Fundera i förväg på vad du tar med och vart du kan åka. Stäng av gas, vatten och el, stäng fönstren och lås när du går, och följ myndigheternas anvisningar.",
    ],
    topic: "grunderna",
    guides: ["krisplan-for-familjen", "krisvaska-packlista", "oversvamning-skydda-huset", "skogsbrand-nara-hemmet", "utrymning-och-evakuering"],
    related: ["krisvaska", "vma"],
    source: { name: "Myndigheten för civilt försvar", url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/om-du-behover-utrymma-eller-evakuera/" },
  },
  {
    slug: "skyfall",
    term: "Skyfall",
    short: "Extremt kraftigt regn: minst 50 millimeter på en timme eller minst 1 millimeter på en minut.",
    body: [
      "Vid skyfall hinner marken och ledningarna inte ta hand om vattnet. Det samlas i lågpunkter och kan tryckas upp genom golvbrunnar, även långt från sjöar och vattendrag.",
      "Håll brunnar och stuprör rensade, och förvara värdefulla saker i källaren minst 50 centimeter över golvet.",
    ],
    topic: "grunderna",
    guides: ["oversvamning-skydda-huset", "forbered-huset-for-storm"],
    related: ["utrymning"],
    source: { name: "Myndigheten för civilt försvar", url: "https://www.mcf.se/siteassets/dokument/amnesomraden/skydd-mot-olyckor-och-farliga-amnen/naturolyckor-och-klimat/oversvamning/faktablad-oversvamning.pdf" },
  },
  {
    slug: "krigsplacering",
    term: "Krigsplacering",
    short: "Att du har en bestämd uppgift om Sverige hamnar i krig eller höjd beredskap.",
    body: [
      "Du kan vara krigsplacerad som värnpliktig, civilpliktig eller genom din anställning. Du kan bara ha en krigsplacering åt gången, och Plikt- och prövningsverket för register över vilka som är krigsplacerade.",
      "Den som är krigsplacerad som värnpliktig i ett krigsförband får en krigsplaceringsorder, där det bland annat står var du ska inställa dig. Är du osäker på om du är krigsplacerad genom jobbet kan du fråga din arbetsgivare.",
    ],
    topic: "grunderna",
    guides: ["om-krisen-eller-kriget-kommer", "civilplikt-och-krigsplacering", "civilplikt-for-elektriker", "civilplikt-for-sjukskoterskor"],
    related: ["totalforsvarsplikt", "hojd-beredskap", "beredskapslarm"],
    source: { name: "Plikt- och prövningsverket", url: "https://pliktverket.se/totalforsvarsplikt-och-krigsplaceringar/krigsplaceringar/militara-krigsplaceringar" },
  },
];

export const term = (slug: string) => TERMS.find((t) => t.slug === slug);
export const termsIn = (topicSlug: string) => TERMS.filter((t) => t.topic === topicSlug);
export const termsForGuide = (guideSlug: string) => TERMS.filter((t) => t.guides?.includes(guideSlug));
export const alphabetical = (list: Term[]) => [...list].sort((a, b) => a.term.localeCompare(b.term, "sv"));
