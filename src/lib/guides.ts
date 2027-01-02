import { TOPICS } from "./topics";

export interface GuideMeta {
  slug: string;
  title: string;
  /** Kortare titel för sökresultaten om title är för lång (max ca 50 tecken) */
  seoTitle?: string;
  /** Beskrivning för sökresultat och kort (100–160 tecken) */
  description: string;
  /** Ämnet guiden hör till (slug i src/lib/topics.ts) */
  topic: string;
  published: string;
  updated: string;
  minutes: number;
  /** Utvald på startsidan */
  featured?: boolean;
}

// Nya guider läggs till här och får en innehållsfil i src/content/guider/<slug>.tsx
// som registreras i src/content/guider/index.ts. Se STARTA.md.
export const GUIDES: GuideMeta[] = [
  {
    slug: "hemberedskap-for-en-vecka",
    title: "Hemberedskap: så klarar du dig en vecka utan samhällets hjälp",
    seoTitle: "Hemberedskap för en vecka – lista och råd",
    description:
      "Komplett genomgång av hemberedskap: vatten, mat, värme, kommunikation, pengar och mediciner för en vecka – i den ordning du bör skaffa dem.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 9,
    featured: true,
  },
  {
    slug: "hur-mycket-vatten-behover-man",
    title: "Hur mycket vatten behöver man i en kris? Så lagrar och renar du det",
    seoTitle: "Hur mycket vatten behöver man i en kris?",
    description:
      "Räkna med 3–5 liter per person och dygn. Så mycket vatten behöver familjen för en vecka, hur du förvarar det och hur du renar vatten själv.",
    topic: "vatten",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 7,
    featured: true,
  },
  {
    slug: "krismat-for-en-vecka",
    title: "Krismat – lista för en vecka, mängder och ett förråd som inte blir gammalt",
    seoTitle: "Krismat: lista för en vecka och mängder",
    description:
      "Krismat är vanlig mat som håller utan kyl. Här är listan på vad ni ska ha hemma, hur mycket som behövs per person och hur förrådet hålls färskt.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-15",
    minutes: 8,
    featured: true,
  },
  {
    slug: "hall-varmen-vid-stromavbrott",
    title: "Håll värmen vid strömavbrott på vintern – säkert",
    description:
      "Så håller du huset och familjen varma när strömmen går en kall vinterdag: välj ett rum, täta, klä dig rätt och undvik kolmonoxid och brand.",
    topic: "varme",
    published: "2026-12-08",
    updated: "2026-12-26",
    minutes: 7,
    featured: true,
  },
  {
    slug: "kommunikation-i-kris",
    title: "Kommunikation i kris: radio, VMA och Hesa Fredrik",
    description:
      "Så får du information när mobilnät och internet ligger nere. Om batteriradio och vevradio, P4, VMA och vad signalerna från Hesa Fredrik betyder.",
    topic: "kommunikation",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 7,
    featured: true,
  },
  {
    slug: "kontanter-hemma",
    title: "Hur mycket kontanter ska man ha hemma? Riksbankens råd",
    seoTitle: "Hur mycket kontanter ska man ha hemma?",
    description:
      "Riksbanken rekommenderar 1 000 kronor i kontanter per vuxen, kort från två kortnätverk och Swish. Så bygger du en betalningsberedskap som håller.",
    topic: "pengar",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
    featured: true,
  },
  {
    slug: "stromavbrott-ljus-och-laddning",
    title: "Strömavbrott: ljus, batterier och laddning som räcker en vecka",
    seoTitle: "Strömavbrott – ljus och laddning för en vecka",
    description:
      "Pannlampor, batterier, powerbanks, solcellsladdare och elverk: vad du behöver för ljus och laddning vid strömavbrott och hur mycket som räcker.",
    topic: "el-och-ljus",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 7,
  },
  {
    slug: "toalett-utan-vatten",
    title: "Toalett utan vatten: så gör du en nödtoalett när du inte kan spola",
    seoTitle: "Toalett utan vatten – så gör du en nödtoalett",
    description:
      "Kan du inte spola? Så gör du en nödtoalett med hink, påse och kattsand eller sågspån, vad du gör med avfallet och hur du håller hygienen utan vatten.",
    topic: "hygien-och-halsa",
    published: "2026-12-08",
    updated: "2026-12-15",
    minutes: 5,
  },
  {
    slug: "hemapotek-och-mediciner",
    title: "Hemapotek och mediciner för en kris",
    description:
      "Vad ska finnas i hemapoteket, och hur får du mediciner att räcka en månad? En checklista för första hjälpen och läkemedel i hemberedskapen.",
    topic: "hygien-och-halsa",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "krisvaska-packlista",
    title: "Krisväska: packlista om ni måste lämna hemmet",
    seoTitle: "Krisväska – packlista",
    description:
      "Så packar du en krisväska för hela familjen: mediciner, papper, kontanter, mat, kläder och laddare – allt som behövs om ni måste lämna hemmet snabbt.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "hemberedskap-i-lagenhet",
    title: "Hemberedskap i lägenhet – så får allt plats",
    description:
      "Hemberedskap i lägenhet: var förrådet får plats, vad som gäller för gasol, och hur du hanterar hiss, trapphus och vatten i höghus vid strömavbrott.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "hemberedskap-for-barnfamiljer",
    title: "Hemberedskap för barnfamiljer",
    description:
      "Det här behöver barnfamiljer extra i en kris: ersättning, blöjor, barnmediciner och värme – och så pratar du med barnen om beredskap utan att skrämma.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "beredskap-for-aldre-och-funktionsnedsattning",
    title: "Hemberedskap för äldre och personer med funktionsnedsättning",
    seoTitle: "Hemberedskap för äldre och funktionsnedsatta",
    description:
      "Hjälpmedel som behöver el, mediciner, hemtjänst och information: så planerar äldre och personer med funktionsnedsättning för en kris.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "beredskap-for-husdjur",
    title: "Beredskap för husdjur – hund, katt och smådjur",
    seoTitle: "Beredskap för husdjur – hund och katt",
    description:
      "Foder, vatten, mediciner och värme för husdjuren i en kris – och vad du packar om ni måste lämna hemmet med hund, katt eller smådjur.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "skyddsrum",
    title: "Skyddsrum: så hittar du närmaste och vad du tar med",
    seoTitle: "Skyddsrum – hitta närmaste och vad du tar med",
    description:
      "Var finns skyddsrummen, vem får gå dit och när används de? Allt om Sveriges 64 000 skyddsrum och vad du ska ta med dig.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "om-krisen-eller-kriget-kommer",
    title: "Om krisen eller kriget kommer – sammanfattning av broschyren",
    seoTitle: "Om krisen eller kriget kommer – sammanfattning",
    description:
      "De viktigaste budskapen i broschyren Om krisen eller kriget kommer: hemberedskap, varningssignaler, skyddsrum, totalförsvaret och falsk information.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "beredskap-i-fritidshuset",
    title: "Beredskap i fritidshuset – stugan som reservbostad",
    seoTitle: "Beredskap i fritidshuset",
    description:
      "Så gör du sommarstugan till en tillgång i en kris: värme utan el, vatten ur brunnen, ett förråd som tål frost och reglerna för gasol.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "beredskap-i-bilen-pa-vintern",
    title: "Beredskap i bilen på vintern",
    seoTitle: "Beredskap i bilen på vintern – packlista",
    description:
      "Packlista för bilen på vintern och vad du gör om du fastnar i snö och kyla – utan att riskera kolmonoxidförgiftning.",
    topic: "grunderna",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "valj-vattendunk",
    title: "Vattendunk för hemberedskap – så väljer du rätt",
    seoTitle: "Vattendunk för hemberedskap – så väljer du",
    description:
      "Stel, hopfällbar eller vattensäck? Så väljer du vattendunk till hemberedskapen, hur många liter som behövs och hur du sköter dunkarna.",
    topic: "vatten",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "vattenfilter-for-kris",
    title: "Vattenfilter och vattenrenare för sjövatten – så gör du vattnet drickbart",
    seoTitle: "Vattenfilter för sjövatten – så renar du det",
    description:
      "Kan man dricka sjövatten med vattenfilter? Så renar du vatten från sjö och bäck steg för steg, och vad filter, vattenrenare, kokning och tabletter tar bort.",
    topic: "vatten",
    published: "2026-12-08",
    updated: "2026-12-15",
    minutes: 5,
  },
  {
    slug: "egen-brunn-vid-stromavbrott",
    title: "Egen brunn vid strömavbrott – så får du vatten ändå",
    seoTitle: "Egen brunn vid strömavbrott",
    description:
      "Brunnspumpen behöver el. Så får du vatten ur borrad eller grävd brunn vid strömavbrott – med reservkraft, handpump eller lagrat vatten.",
    topic: "vatten",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "samla-regnvatten",
    title: "Samla regnvatten – gratis vatten till toalett och hygien",
    seoTitle: "Samla regnvatten för beredskap",
    description:
      "En regntunna sparar dricksvatten i en kris. Så mycket regnvatten kan du samla, vad det kan användas till och varför det inte ska drickas orenat.",
    topic: "vatten",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "krismat-utan-tillagning",
    title: "Krismat utan tillagning – 30 exempel",
    seoTitle: "Krismat utan tillagning – 30 exempel",
    description:
      "30 exempel på krismat som inte behöver lagas: knäckebröd, konserver, nötter och mer – mat som fungerar utan spis, vatten och kyl.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "frystorkad-mat",
    title: "Frystorkad mat som krismat – fördelar, nackdelar och vad du ska välja",
    seoTitle: "Frystorkad mat som krismat",
    description:
      "Är frystorkad mat bra krismat? För- och nackdelar, hur mycket vatten den kräver och vad du ska titta efter när du köper.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "hallbarhet-bast-fore",
    title: "Bäst före och hållbarhet – hur länge håller krismaten?",
    seoTitle: "Bäst före – hur länge håller krismaten?",
    description:
      "Skillnaden mellan bäst före och sista förbrukningsdag, hur länge konserver håller och när du ska kasta en burk – för ditt krisförråd.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "krismeny-for-en-vecka",
    title: "Krismeny för en vecka – med inköpslista",
    seoTitle: "Krismeny för en vecka med inköpslista",
    description:
      "En färdig krismeny för sju dagar med frukost, lunch och middag från skafferiet – och en inköpslista för att bygga förrådet.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
    featured: true,
  },
  {
    slug: "laga-mat-utan-el",
    title: "Laga mat utan el – stormkök, gaskök och vedspis",
    seoTitle: "Laga mat utan el vid strömavbrott",
    description:
      "Så lagar du mat vid strömavbrott med stormkök, gaskök eller vedspis – säkert, utan kolmonoxid och med så lite bränsle som möjligt.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "odla-sjalv-for-beredskap",
    title: "Odla själv för beredskap – grödor som ger mest",
    seoTitle: "Odla själv för beredskap",
    description:
      "Potatis, bönor, rotfrukter och grönkål: grödorna som ger mest mat för insatsen och hur du kommer igång med odling för beredskap.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "gasolvarmare-inomhus",
    title: "Gasolvärmare inomhus – regler och säkerhet",
    description:
      "Får man använda gasolvärmare inomhus? Säkerhetsfunktioner, kolmonoxidrisk och hur mycket gasol du får ha i villa och lägenhet.",
    topic: "varme",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "braskamin-som-reservvarme",
    title: "Braskamin som reservvärme vid strömavbrott",
    seoTitle: "Braskamin som reservvärme",
    description:
      "En braskamin är den bästa reservvärmen. Så installerar du rätt, sköter sotningen och ser till att ha torr ved för en vecka.",
    topic: "varme",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "valj-sovsack-for-beredskap",
    title: "Sovsäck för hemberedskap – så väljer du rätt",
    seoTitle: "Sovsäck för hemberedskap – så väljer du",
    description:
      "Komforttemperatur, dun eller syntet och liggunderlag: så väljer du en sovsäck som håller familjen varm när huset blir kallt.",
    topic: "varme",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "valj-vevradio",
    title: "Vevradio – så väljer du radio för hemberedskap",
    seoTitle: "Vevradio – så väljer du radio för krisen",
    description:
      "Vad ska man tänka på när man köper vevradio? FM för P4, vev, solcell och batteri – och när en vanlig batteriradio är ett bättre val.",
    topic: "kommunikation",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "pmr-och-jaktradio",
    title: "PMR446, jaktradio och 27 MHz – walkie-talkie utan mobilnät",
    seoTitle: "PMR446 och jaktradio – radio utan tillstånd",
    description:
      "Vad är PMR446? Så fungerar PMR-radio, jaktradio och 27 MHz utan tillstånd: frekvenser, effekt, verklig räckvidd och hur ni använder radion i en kris.",
    topic: "kommunikation",
    published: "2026-12-08",
    updated: "2026-12-15",
    minutes: 5,
  },
  {
    slug: "kallkritik-i-kris",
    title: "Källkritik i kris – så känner du igen falsk information",
    seoTitle: "Källkritik i kris – känn igen falsk information",
    description:
      "Fem frågor som avslöjar rykten och desinformation i en kris, och var du hittar pålitlig information från myndigheterna.",
    topic: "kommunikation",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "giltiga-sedlar-och-mynt",
    title: "Giltiga sedlar och mynt – och vad du gör med gamla pengar",
    seoTitle: "Vilka sedlar och mynt är giltiga i Sverige?",
    description:
      "Är din 500-lapp giltig? Se vilka sedlar och mynt som gäller, hur du löser in gamla sedlar före 30 juni 2027 och vad du gör med gamla mynt.",
    topic: "pengar",
    published: "2026-12-08",
    updated: "2026-12-15",
    minutes: 3,
  },
  {
    slug: "ekonomisk-beredskap",
    title: "Ekonomisk beredskap – buffert, försäkringar och viktiga papper",
    seoTitle: "Ekonomisk beredskap – buffert och papper",
    description:
      "Så stärker du hushållets ekonomiska beredskap: buffert, flera betalsätt, rätt försäkringar och viktiga papper samlade på ett ställe.",
    topic: "pengar",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "valj-portabel-kraftstation",
    title: "Portabel kraftstation – så räknar du ut vilken storlek du behöver",
    seoTitle: "Portabel kraftstation – välj rätt storlek",
    description:
      "Hur stor kraftstation behöver du vid strömavbrott? Räkna wattimmar, jämför batterityper och se vad den klarar – och inte klarar.",
    topic: "el-och-ljus",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
    featured: true,
  },
  {
    slug: "elverk-for-villan",
    title: "Elverk för villan – storlek, inkoppling och säkerhet",
    seoTitle: "Elverk för villan – storlek och säkerhet",
    description:
      "Hur stort elverk behöver villan, hur kopplas det in och var ska det stå? Allt om elverk som reservkraft vid strömavbrott.",
    topic: "el-och-ljus",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 5,
  },
  {
    slug: "valj-pannlampa",
    title: "Pannlampa för hemberedskap – så väljer du",
    seoTitle: "Pannlampa för hemberedskap – så väljer du",
    description:
      "Batterier eller laddbar, hur många lumen och varför rött ljus är bra: så väljer du pannlampa till hemberedskapen.",
    topic: "el-och-ljus",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 3,
  },
  {
    slug: "solceller-och-batteri-som-reservkraft",
    title: "Fungerar solceller vid strömavbrott? Så får du reservkraft",
    seoTitle: "Fungerar solceller vid strömavbrott?",
    description:
      "Vanliga solcellsanläggningar stängs av vid strömavbrott. Så får du reservkraft från solceller och batteri – och vad det räcker till på vintern.",
    topic: "el-och-ljus",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "forsta-hjalpen-kurs",
    title: "Första hjälpen och HLR – var du lär dig och varför",
    seoTitle: "Första hjälpen-utbildning och HLR-kurs",
    description:
      "Utbildning i första hjälpen och HLR för privatpersoner: vad du lär dig, var kurserna finns och hur ofta du ska repetera.",
    topic: "hygien-och-halsa",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "jodtabletter",
    title: "Jodtabletter – vem behöver dem och när ska de tas?",
    seoTitle: "Jodtabletter – vem och när?",
    description:
      "Jodtabletter skyddar sköldkörteln vid en kärnkraftsolycka. Vem som ska ta dem, när och hur du får dem – enligt Strålsäkerhetsmyndigheten.",
    topic: "hygien-och-halsa",
    published: "2026-12-08",
    updated: "2026-12-08",
    minutes: 4,
  },
  {
    slug: "ved-for-en-vecka",
    title: "Ved för en vecka – hur mycket behövs och hur förvarar du den?",
    seoTitle: "Ved för en vecka: mängd och förvaring",
    description:
      "Så räknar du ut hur mycket ved hushållet behöver för en vecka utan el, hur torr den ska vara och hur du förvarar och eldar säkert.",
    topic: "varme",
    published: "2026-12-10",
    updated: "2026-12-10",
    minutes: 5,
  },
  {
    slug: "hemberedskap-pa-budget",
    title: "Hemberedskap på budget – så kommer du igång utan att köpa dyrt",
    seoTitle: "Hemberedskap på budget",
    description:
      "Så bygger du hemberedskap med liten budget: börja med det du har, fyll PET-flaskor, handla lite extra mat och köp i rätt ordning.",
    topic: "grunderna",
    published: "2026-12-11",
    updated: "2026-12-11",
    minutes: 5,
  },
  {
    slug: "batterier-for-beredskap",
    title: "Batterier för beredskap – alkaliska, litium eller laddbara?",
    seoTitle: "Batterier för beredskap: vilka håller längst?",
    description:
      "Vilka batterier passar i krisförrådet? Så väljer du mellan alkaliska, litium och laddbara, räknar ut hur många du behöver och förvarar dem säkert.",
    topic: "el-och-ljus",
    published: "2026-12-12",
    updated: "2026-12-12",
    minutes: 5,
  },
  {
    slug: "viktiga-papper-i-kris",
    title: "Viktiga papper i kris – vad ska finnas i beredskapspärmen?",
    seoTitle: "Beredskapspärm: viktiga papper i en kris",
    description:
      "Telefonlista, bankuppgifter, försäkringsbrev och läkemedelslista på papper: så samlar du viktiga papper inför en kris när mobil och BankID inte fungerar.",
    topic: "grunderna",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 4,
  },
  {
    slug: "krisplan-for-familjen",
    title: "Krisplan för familjen – mötesplats, kontaktlista och mall",
    seoTitle: "Krisplan för familjen: mall och mötesplats",
    description:
      "Gör en krisplan för familjen på en kväll: mötesplats, kontaktlista på papper, vem som hämtar barnen och vart ni tar vägen. Med färdig mall att fylla i.",
    topic: "grunderna",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
  },
  {
    slug: "oversvamning-skydda-huset",
    title: "Översvämning: så skyddar du huset före, under och efter",
    seoTitle: "Översvämning – så skyddar du huset",
    description:
      "Så skyddar du huset mot översvämning och skyfall: golvbrunn, källare och avlopp, vad du gör när vattnet stiger och hur du tar hand om skadorna efteråt.",
    topic: "grunderna",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
  },
  {
    slug: "forbered-huset-for-storm",
    title: "Storm på väg? Så förbereder du huset, tomten och familjen",
    seoTitle: "Förbered dig för storm – checklista",
    description:
      "Checklista inför storm: det här gör du med huset och tomten, vad gul, orange och röd varning betyder och hur du håller dig säker när det blåser.",
    topic: "grunderna",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
  },
  {
    slug: "koka-vatten",
    title: "Hur länge ska man koka vatten för att det ska bli drickbart?",
    seoTitle: "Hur länge ska man koka vatten?",
    description:
      "Koka vattnet tills det bubblar kraftigt. Här är råden steg för steg, vad du får använda okokt vatten till och vad kokning inte tar bort.",
    topic: "vatten",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 4,
  },
  {
    slug: "se-alert",
    title: "SE-Alert: så får du varningslarm (VMA) direkt i mobilen",
    seoTitle: "SE-Alert – så får du VMA i mobilen",
    description:
      "SE-Alert skickar VMA direkt till mobilen utan app. Se vilka mobiler som fungerar, hur du kontrollerar inställningarna och vad du gör när larmet går.",
    topic: "kommunikation",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 4,
  },
  {
    slug: "stearinljus-vid-stromavbrott",
    title: "Stearinljus och värmeljus vid strömavbrott – så undviker du brand",
    seoTitle: "Stearinljus säkert vid strömavbrott",
    description:
      "Så använder du stearinljus och värmeljus säkert när strömmen går: placering, avstånd, hur många du behöver och varför värmeljus inte ska stå tätt.",
    topic: "el-och-ljus",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 4,
  },
  {
    slug: "forvara-bensin-hemma",
    title: "Förvara bensin, diesel och T-röd hemma – så mycket får du ha",
    seoTitle: "Hur mycket bensin får man förvara hemma?",
    description:
      "Så mycket bensin, diesel och T-röd får du förvara hemma utan tillstånd i villa och lägenhet, och så gör du det säkert. Regler och gränser i tabell.",
    topic: "el-och-ljus",
    published: "2026-12-14",
    updated: "2026-12-14",
    minutes: 5,
  },
  {
    slug: "varmebolja-och-torka",
    title: "Värmebölja och torka: så förbereder du dig och hemmet på sommaren",
    seoTitle: "Värmebölja och torka – så förbereder du dig",
    description:
      "Så klarar du värmebölja och torka: när SMHI varnar, hur du håller hemmet svalt, vilka som är i riskgrupp, hur du sparar vatten och vad eldningsförbud innebär.",
    topic: "grunderna",
    published: "2026-12-15",
    updated: "2026-12-15",
    minutes: 5,
  },
  {
    slug: "skogsbrand-nara-hemmet",
    title: "Skogsbrand nära hemmet: så förbereder du dig och utrymmer rätt",
    seoTitle: "Skogsbrand nära hemmet – så förbereder du dig",
    description:
      "Så skyddar du huset mot gräs- och skogsbrand, vad du gör när branden närmar sig, hur du utrymmer rätt och hur du skyddar dig mot röken.",
    topic: "grunderna",
    published: "2026-12-16",
    updated: "2026-12-16",
    minutes: 5,
  },
  {
    slug: "mobilen-i-kris",
    title: "Mobilen i kris: spara batteri, offlinekartor och nödnummer",
    seoTitle: "Mobilen i kris – batteri, kartor och 112",
    description:
      "Så förbereder du mobilen för en kris: spara batteri vid strömavbrott, ladda ner offlinekartor, skriv upp nödnummer och vad du gör om du inte når 112.",
    topic: "kommunikation",
    published: "2026-12-17",
    updated: "2026-12-17",
    minutes: 5,
  },
  {
    slug: "kommunen-i-kris",
    title: "Vad gör kommunen i en kris? Trygghetspunkter, nödvatten och information",
    seoTitle: "Vad gör kommunen i en kris?",
    description:
      "Kommunens ansvar i en kris: trygghetspunkter, nödvatten, information och krisstöd – och vad du själv behöver ordna innan något händer.",
    topic: "grunderna",
    published: "2026-12-18",
    updated: "2026-12-18",
    minutes: 5,
  },
  {
    slug: "ficklampa-eller-lykta",
    title: "Ficklampa eller lykta – vilket ljus är bäst vid strömavbrott?",
    seoTitle: "Ficklampa eller lykta vid strömavbrott?",
    description:
      "Ficklampa, pannlampa, LED-lykta eller fotogenlampa? Så väljer du ljus till hemberedskapen och använder öppen låga säkert vid strömavbrott.",
    topic: "el-och-ljus",
    published: "2026-12-21",
    updated: "2026-12-21",
    minutes: 5,
  },
  {
    slug: "beredskap-i-bostadsrattsforeningen",
    title: "Beredskap i bostadsrättsföreningen: gemensamt förråd, plan och ansvar",
    seoTitle: "Beredskap i bostadsrättsföreningen",
    description:
      "Vad ansvarar bostadsrättsföreningen för i en kris? Så gör ni en plan för huset, sköter skyddsrummet och väljer vad som är värt att dela på.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
  },
  {
    slug: "frysen-vid-stromavbrott",
    title: "Frysen vid strömavbrott: hur länge håller maten och vad ska slängas?",
    seoTitle: "Frysen vid strömavbrott – hur länge håller maten?",
    description:
      "Hur länge håller frysen vid strömavbrott? Livsmedelsverkets råd om halvtinad mat, vad som kan frysas om och hur du räddar maten i kylen.",
    topic: "mat",
    published: "2026-12-22",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "brandvarnare",
    title: "Brandvarnare: var ska den sitta och hur ofta ska du testa den?",
    seoTitle: "Brandvarnare – placering, test och batteri",
    description:
      "Var ska brandvarnaren sitta, hur ofta ska den testas och varför piper den? MCF:s råd om placering, batteri, rengöring och sms-påminnelse.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "brandslackare-och-brandfilt",
    title: "Brandsläckare och brandfilt hemma: vilken storlek och var?",
    seoTitle: "Brandsläckare och brandfilt – storlek och placering",
    description:
      "Vilken brandsläckare ska du ha hemma och hur stor ska brandfilten vara? MCF:s råd om 6 kg pulversläckare, brandfilt, placering och hur du släcker.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 4,
  },
  {
    slug: "snooveder-hemma",
    title: "Snöoväder: så klarar du dig hemma när vägarna är stängda",
    seoTitle: "Snöoväder – klara dig hemma när vägarna stängs",
    description:
      "Vad betyder SMHI:s varningar för snöfall, och hur klarar du dig hemma vid snöoväder? Om elavbrott, värme, frusna rör och när du ska stanna inne.",
    topic: "varme",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "civilplikt-och-krigsplacering",
    title: "Civilplikt och krigsplacering – hur vet du om du har en uppgift?",
    seoTitle: "Civilplikt och krigsplacering – har du en uppgift?",
    description:
      "Vad är civilplikt, och hur vet du om du är krigsplacerad? Om totalförsvarsplikt, krigsplaceringsorder, arbetsgivaren och allmän tjänsteplikt.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "frivilliga-forsvarsorganisationer",
    title: "Frivilliga försvarsorganisationer: alla 18 och hur du engagerar dig",
    seoTitle: "Frivilliga försvarsorganisationer – alla 18 listade",
    description:
      "Vilka är de 18 frivilliga försvarsorganisationerna och hur går du med? Om FFO, Frivilliga resursgruppen i kommunen och andra sätt att hjälpa till.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "utrymning-och-evakuering",
    title: "Utrymning och evakuering: vem bestämmer och vad tar du med?",
    seoTitle: "Utrymning och evakuering – vem bestämmer?",
    description:
      "Vad händer vid en utrymning eller evakuering? Vem som bestämmer, skillnaden mellan kort och lång utrymning och MCF:s checklista för vad du tar med.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "oro-i-kris",
    title: "Oro i kris: så hanterar du oron och pratar med barnen",
    seoTitle: "Oro i kris – hantera oron och prata med barn",
    description:
      "Känner du oro för kris och krig? Råd från 1177 och Krisinformation om nyheter, rutiner och samtal med barn, och stödlinjer att ringa.",
    topic: "hygien-och-halsa",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "viktiga-telefonnummer",
    title: "Viktiga telefonnummer i kris: 112, 113 13, 114 14 och 1177",
    seoTitle: "Viktiga telefonnummer i kris – 112, 113 13 och 1177",
    description:
      "När ringer du 112, 113 13, 114 14 eller 1177? Så väljer du rätt nummer i en kris, vad det kostar och vilka nummer du ska ha på papper hemma.",
    topic: "kommunikation",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "prepping-for-nyborjare",
    title: "Prepping för nybörjare: så börjar du preppa på rätt sätt",
    seoTitle: "Prepping för nybörjare – så börjar du preppa",
    description:
      "Vad är prepping och hur börjar man? En enkel start enligt MCF:s råd om att preppa för en vecka: vatten, mat, värme, ljus och vanliga misstag.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 4,
  },
  {
    slug: "civilplikt-for-elektriker",
    title: "Civilplikt för elektriker: kan du bli inkallad till utbildning?",
    seoTitle: "Civilplikt för elektriker – kan du bli inkallad?",
    description:
      "Kan elektriker kallas in till civilplikt? Svenska kraftnäts regler: vem som berörs, breven, 25 dagars utbildning, ersättning och vad som händer om du uteblir.",
    topic: "grunderna",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 4,
  },
  {
    slug: "civilplikt-for-sjukskoterskor",
    title: "Civilplikt för sjuksköterskor och läkare: vad gäller och när?",
    seoTitle: "Civilplikt för sjuksköterskor – vad gäller och när?",
    description:
      "Kan sjuksköterskor, läkare och undersköterskor kallas in med civilplikt? Socialstyrelsens plan och tidsplan från 2028, och vad som gäller om du jobbar i vården.",
    topic: "hygien-och-halsa",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 3,
  },
  {
    slug: "grannsamarbete-i-kris",
    title: "Grannsamarbete i kris: lär känna grannarna och planera tillsammans",
    seoTitle: "Grannsamarbete i kris – så planerar ni ihop",
    description:
      "Så kommer du i gång med grannsamarbete i kris: kontaktlista på papper, vem som kan vad, plan B utan el och vatten, och vad ni kan ha i ett gemensamt förråd.",
    topic: "grunderna",
    published: "2026-12-23",
    updated: "2026-12-23",
    minutes: 5,
  },
  {
    slug: "kolmonoxidvarnare",
    title: "Kolmonoxidvarnare: när behövs den och var ska den sitta?",
    seoTitle: "Kolmonoxidvarnare – var ska den sitta?",
    description:
      "När du behöver en kolmonoxidvarnare, var den ska sitta i rum med eldstad och i sovrum, hur ofta du testar den och vad du gör om den larmar.",
    topic: "varme",
    published: "2026-12-24",
    updated: "2026-12-24",
    minutes: 5,
  },
  {
    slug: "spisvakt",
    title: "Spisvakt och brandskydd för äldre: så fungerar det",
    seoTitle: "Spisvakt och brandskydd för äldre",
    description:
      "Så fungerar en spisvakt, när du kan söka bostadsanpassningsbidrag och vad du ska tänka på vid köp. Med checklista för brandskydd hos äldre.",
    topic: "grunderna",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 5,
  },
  {
    slug: "monstring-och-monstringsunderlaget",
    title: "Mönstringsunderlaget och mönstringen: vad händer när du fyller 18?",
    seoTitle: "Mönstringsunderlaget – vad händer när du fyller 18?",
    description:
      "Mönstringsunderlaget kommer i januari–februari till alla som fyller 18. Så svarar du, vem som slipper, hur mönstringen går till och vad du ska ha med dig.",
    topic: "grunderna",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "fyrverkerier-pa-nyar",
    title: "Fyrverkerier på nyår: regler och råd för att skjuta säkert",
    seoTitle: "Fyrverkerier på nyår – regler och säkerhetsråd",
    description:
      "Vilka regler gäller för fyrverkerier på nyår? MCF:s tio råd, åldersgränser, tillstånd för smällare och pinnraketer och vad du gör om pjäsen inte går av.",
    topic: "grunderna",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "elstodet-och-hoga-elpriser",
    title: "Elstödet 2026: vem får det, hur mycket och hur du sparar el",
    seoTitle: "Elstödet 2026 – vem får det och när betalas det ut?",
    description:
      "Elstödet betalas ut när elpriset överstiger 1,50 kr/kWh. Vem som får det, belopp för oktober och november, när det betalas ut och hur du sparar el i vinter.",
    topic: "pengar",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "vinterns-smittor-hemma",
    title: "Influensa och vinterkräksjuka hemma: vård, smitta och vad du ska ha hemma",
    seoTitle: "Influensa hemma – när söka vård och hur du minskar smittan",
    description:
      "Influensa och vinterkräksjuka sprids nu. 1177:s råd om vad du gör själv, när du ska söka vård, hur du minskar smittan hemma och vad du ska ha i hemapoteket.",
    topic: "hygien-och-halsa",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "avbrottsersattning-vid-stromavbrott",
    title: "Avbrottsersättning vid strömavbrott: så mycket får du och så kräver du den",
    seoTitle: "Avbrottsersättning vid strömavbrott – belopp 2026",
    description:
      "Var elen borta minst 12 timmar har du rätt till avbrottsersättning, minst 1 200 kr 2026. Så räknas beloppet, när det betalas ut och när du kan få skadestånd.",
    topic: "pengar",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 4,
  },
  {
    slug: "isvett-sakert-pa-isen",
    title: "Isvett: hur tjock ska isen vara och vad gör du om den brister?",
    seoTitle: "Isvett – hur tjock ska isen vara för att hålla?",
    description:
      "Kärnis ska vara minst 10 cm. Issäkerhetsrådets råd om isvett, utrustning, var isen är svag och vad du gör om du eller någon annan går igenom isen.",
    topic: "grunderna",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 4,
  },
  {
    slug: "frusna-vattenror",
    title: "Frusna vattenrör och vattenmätare: förebygg, tina och gör rätt vid läcka",
    seoTitle: "Frusna vattenrör och vattenmätare – så gör du",
    description:
      "Så förhindrar du att vattenrör och vattenmätare fryser sönder i kyla och vid strömavbrott, hur du tinar dem säkert och vad du gör om röret har spruckit.",
    topic: "vatten",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "nedkylning-hypotermi",
    title: "Nedkylning (hypotermi): tecken, första hjälpen och hur du förebygger",
    seoTitle: "Nedkylning (hypotermi) – tecken och första hjälpen",
    description:
      "Nedkylning betyder att kroppen är kallare än 35 grader. Så känner du igen lindrig, måttlig och svår hypotermi, vad du gör och när du ska ringa 112.",
    topic: "hygien-och-halsa",
    published: "2026-12-25",
    updated: "2026-12-25",
    minutes: 3,
  },
  {
    slug: "sa-lange-haller-huset-varmen",
    title: "Elavbrott på vintern: så länge håller huset värmen",
    description:
      "Hur snabbt blir huset kallt utan el? Energimyndighetens siffror för villor och lägenheter, när det är för kallt att bo kvar och vad du gör under tiden.",
    topic: "varme",
    published: "2026-12-26",
    updated: "2026-12-26",
    minutes: 5,
  },
  {
    slug: "krislada",
    title: "Krislåda: vad ska finnas i den? Hela listan enligt myndigheterna",
    seoTitle: "Krislåda – vad ska finnas i den? Checklista",
    description:
      "Vad ska finnas i en krislåda? Hela listan enligt MCF och krisinformation.se: vatten, mat, värme, radio, ljus, kontanter, mediciner och brandskydd.",
    topic: "grunderna",
    published: "2026-12-26",
    updated: "2026-12-26",
    minutes: 6,
    featured: true,
  },
  {
    slug: "brandskyddskontroll",
    title: "Brandskyddskontroll av skorsten, eldstad och braskamin – så ofta och så går det till",
    seoTitle: "Brandskyddskontroll av skorsten, eldstad och kamin",
    description:
      "Hur ofta ska eldstad och skorsten brandskyddskontrolleras? Se intervallen på 3 och 6 år, vad som kontrolleras och skillnaden mot sotning.",
    topic: "varme",
    published: "2026-12-27",
    updated: "2026-12-27",
    minutes: 5,
  },
  {
    slug: "stanga-sommarstugan",
    title: "Stänga ner sommarstugan inför vintern: vatten, el, mat och brandsäkerhet",
    seoTitle: "Stänga ner sommarstugan inför vintern – checklista",
    description:
      "Så stänger du sommarstugan för vintern: töm vattnet i rätt ordning, välj grundvärme eller kallt hus, håll möss ute och minska risken för brand.",
    topic: "grunderna",
    published: "2026-12-27",
    updated: "2026-12-27",
    minutes: 5,
  },
  {
    slug: "matforrad-vid-kris",
    title: "Matförråd vid kris – vad ska finnas i skafferiet?",
    description:
      "Livsmedelsverkets matförrådslista med mängder för en vuxen i en vecka, och hur du räknar om den till ditt hushåll och bygger upp förrådet steg för steg.",
    topic: "mat",
    published: "2026-12-28",
    updated: "2026-12-28",
    minutes: 4,
  },
  {
    slug: "varmepump-vid-stromavbrott",
    title: "Värmepump vid strömavbrott – det här händer",
    description:
      "Värmepumpen stannar vid strömavbrott. Så håller du värmen, startar den säkert när strömmen kommer tillbaka och förbereder huset i förväg.",
    topic: "varme",
    published: "2026-12-28",
    updated: "2026-12-28",
    minutes: 3,
  },
  {
    slug: "ai-hotet-och-hemberedskap",
    title: "AI-hotet och din hemberedskap – så förbereder du dig",
    description:
      "Cyberangrepp, falsk information och bedrägerier: vad svenska myndigheter säger om AI-hotet, och hur du förbereder hushållet utan att köpa något särskilt.",
    topic: "kommunikation",
    published: "2026-12-28",
    updated: "2026-12-28",
    minutes: 4,
  },
  {
    slug: "ai-bedragerier-klonad-rost",
    title: "AI-bedrägerier med klonad röst: så skyddar du familjen",
    seoTitle: "AI-bedrägerier: klonad röst och kodord",
    description:
      "Bedragare kan härma en anhörigs röst med AI. Så skyddar du familjen med kodord och motringning, och så gör du om du redan har blivit lurad.",
    topic: "kommunikation",
    published: "2026-12-28",
    updated: "2026-12-28",
    minutes: 4,
  },
  {
    slug: "sam-altmans-beredskapslager",
    title: "Sam Altmans beredskapslager: vad behövs i ett svenskt hem?",
    seoTitle: "Sam Altmans beredskapslager – vad behöver du?",
    description:
      "Guld, gasmasker och antibiotika: det här har OpenAI:s vd Sam Altman sagt att han har i sitt lager, och så ser det ut jämfört med svenska råd.",
    topic: "grunderna",
    published: "2026-12-28",
    updated: "2026-12-28",
    minutes: 4,
  },
  {
    slug: "72-timmar-eller-en-vecka",
    title: "72 timmar eller en vecka: hur lång hemberedskap gäller?",
    seoTitle: "72 timmar eller en vecka – vad gäller?",
    description:
      "I Sverige är rådet att klara sig i minst en vecka, inte 72 timmar. Så hänger siffrorna ihop, och så bygger du ut beredskapen från tre dygn till sju.",
    topic: "grunderna",
    published: "2026-12-29",
    updated: "2026-12-29",
    minutes: 4,
  },
  {
    slug: "beredskapslista",
    title: "Beredskapslista: det viktigaste på en sida att skriva ut",
    seoTitle: "Beredskapslista att skriva ut",
    description:
      "Beredskapslista att skriva ut: det viktigaste för en vecka hemma, nummer att ringa och rader för era egna uppgifter. Bygger på myndigheternas råd.",
    topic: "grunderna",
    published: "2026-12-30",
    updated: "2026-12-30",
    minutes: 4,
  },
  {
    slug: "langvarigt-stromavbrott",
    title: "Långvarigt strömavbrott: vad gör man timme för timme?",
    seoTitle: "Strömavbrott – vad gör man timme för timme?",
    description:
      "Vad gör man vid ett långt strömavbrott? Följ stegen från första kvarten till efter ett dygn: säkringar, vatten, radio, mat, värme och när ni bör flytta.",
    topic: "el-och-ljus",
    published: "2026-12-31",
    updated: "2026-12-31",
    minutes: 5,
  },
  {
    slug: "skotta-taket",
    title: "Skotta taket: när behövs det och hur gör du det säkert?",
    seoTitle: "Skotta taket: när behövs det och hur gör man?",
    description:
      "De flesta villatak klarar snön utan skottning. Läs när du behöver skotta taket, hur det görs säkert och vad som gäller för istappar och försäkring.",
    topic: "grunderna",
    published: "2027-01-01",
    updated: "2027-01-01",
    minutes: 5,
  },
  {
    slug: "betala-med-kort-offline",
    title: "Betala med kort offline: så fungerar det när internet ligger nere",
    seoTitle: "Betala med kort offline när internet ligger nere",
    description:
      "Med fysiskt kort och pinkod kan du ofta köpa mat, läkemedel och drivmedel även när internet ligger nere. Se vilka kort som fungerar och vilka gränser som finns.",
    topic: "pengar",
    published: "2027-01-02",
    updated: "2027-01-02",
    minutes: 5,
  },
];

export const guide = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const guidesIn = (topicSlug: string) => GUIDES.filter((g) => g.topic === topicSlug);

export const newestFirst = (list: GuideMeta[]) =>
  [...list].sort((a, b) => b.published.localeCompare(a.published) || 0);

/**
 * Fler guider att läsa: de som kommer närmast efter i samma ämne (och börjar om från början), sedan övriga
 * ämnen. Turordningen gör att alla guider i ett ämne får länkar, inte bara de tre första.
 */
export function relatedGuides(slug: string, count = 3): GuideMeta[] {
  const current = guide(slug);
  if (!current) return [];
  const same = guidesIn(current.topic);
  const at = same.findIndex((g) => g.slug === slug);
  const rotated = [...same.slice(at + 1), ...same.slice(0, at)];
  const order = TOPICS.map((t) => t.slug);
  const others = GUIDES.filter((g) => g.topic !== current.topic).sort(
    (a, b) => order.indexOf(a.topic) - order.indexOf(b.topic)
  );
  return [...rotated, ...others].slice(0, count);
}
