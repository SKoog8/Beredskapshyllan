// Logiken bakom /min-beredskap: besökaren fyller i hushållet och vad som finns hemma, och får tillbaka vad som
// saknas, i prioritetsordning. Riktmärkena är desamma som i kalkylatorn: 3–5 liter vatten per person och dygn
// (MCF och kommunerna), 1 000 kr i kontanter per vuxen (Riksbanken) och mediciner för en månad (MCF).
// Allt räknas i webbläsaren – inget skickas någonstans.

export type Bostad = "villa" | "lagenhet" | "fritidshus";

export interface Hushall {
  vuxna: number;
  barn: number;
  smabarn: number;
  djur: number;
  dagar: number;
  bostad: Bostad;
  eldstad: boolean;
  brunn: boolean;
  medicin: boolean;
  elberoende: boolean;
}

export interface Forrad {
  vattenLiter: number;
  dunkarLiter: number;
  rening: boolean;
  matDagar: number;
  kok: boolean;
  oppnare: boolean;
  sovsackar: number;
  klader: boolean;
  ved: boolean;
  covarnare: boolean;
  brandvarnare: boolean;
  radio: boolean;
  telefonlista: boolean;
  motesplats: boolean;
  lampor: number;
  batterier: boolean;
  powerbanks: number;
  reservkraft: boolean;
  kontanter: number;
  tvaKort: boolean;
  papper: boolean;
  medicinDagar: number;
  hemapotek: boolean;
  toapasar: number;
  hygien: boolean;
  blojorDagar: number;
  djurmatDagar: number;
  krisvaska: boolean;
}

export interface Svar {
  hushall: Hushall;
  forrad: Forrad;
}

export const START: Svar = {
  hushall: { vuxna: 2, barn: 0, smabarn: 0, djur: 0, dagar: 7, bostad: "villa", eldstad: false, brunn: false, medicin: false, elberoende: false },
  forrad: {
    vattenLiter: 0, dunkarLiter: 0, rening: false, matDagar: 0, kok: false, oppnare: false, sovsackar: 0, klader: false,
    ved: false, covarnare: false, brandvarnare: false, radio: false, telefonlista: false, motesplats: false, lampor: 0,
    batterier: false, powerbanks: 0, reservkraft: false, kontanter: 0, tvaKort: false, papper: false, medicinDagar: 0,
    hemapotek: false, toapasar: 0, hygien: false, blojorDagar: 0, djurmatDagar: 0, krisvaska: false,
  },
};

export type Status = "klar" | "delvis" | "saknas";
/** 1 = gör först, 2 = viktigt, 3 = bra att ha */
export type Prioritet = 1 | 2 | 3;

export interface Behov {
  id: string;
  /** Ämnets slug i src/lib/topics.ts */
  amne: string;
  titel: string;
  status: Status;
  prioritet: Prioritet;
  /** Vad som behövs, t.ex. "42–70 liter" */
  mal?: string;
  /** Vad som fattas, t.ex. "minst 22 liter till" */
  saknas?: string;
  rad: string;
  href?: string;
  /** Produkt-id i data/products.json */
  produkt?: string;
}

export const AMNEN: { slug: string; namn: string }[] = [
  { slug: "vatten", namn: "Vatten" },
  { slug: "mat", namn: "Mat" },
  { slug: "varme", namn: "Värme" },
  { slug: "kommunikation", namn: "Kommunikation" },
  { slug: "el-och-ljus", namn: "Ström och ljus" },
  { slug: "pengar", namn: "Pengar" },
  { slug: "hygien-och-halsa", namn: "Hygien och hälsa" },
];

const fmt = (n: number) => Math.round(n).toLocaleString("sv-SE");
const antal = (har: number, behov: number): Status => (har >= behov ? "klar" : har > 0 ? "delvis" : "saknas");
const ja = (b: boolean): Status => (b ? "klar" : "saknas");

export function analysera({ hushall: h, forrad: f }: Svar): Behov[] {
  const personer = h.vuxna + h.barn + h.smabarn;
  const d = h.dagar;
  const ut: Behov[] = [];

  // Vatten
  const vattenMin = personer * 3 * d;
  const vattenBra = personer * 5 * d;
  ut.push({
    id: "vatten",
    amne: "vatten",
    titel: "Dricksvatten",
    status: antal(f.vattenLiter, vattenMin),
    prioritet: 1,
    mal: `${fmt(vattenMin)}–${fmt(vattenBra)} liter`,
    saknas: f.vattenLiter < vattenMin ? `minst ${fmt(vattenMin - f.vattenLiter)} liter till` : undefined,
    rad: h.brunn
      ? "Med egen brunn försvinner vattnet när strömmen går, eftersom pumpen behöver el. Ha vatten lagrat eller reservkraft till pumpen."
      : "3 liter per person och dygn räcker till dryck och mat, 5 liter om ni också vill tvätta er.",
    href: h.brunn ? "/guider/egen-brunn-vid-stromavbrott" : "/guider/hur-mycket-vatten-behover-man",
    produkt: "vattendunk",
  });
  ut.push({
    id: "dunkar",
    amne: "vatten",
    titel: "Tomma dunkar för nödvatten",
    status: antal(f.dunkarLiter, 20),
    prioritet: 2,
    mal: "minst 20 liter",
    rad: "Vid störningar i vattennätet delar kommunen ut nödvatten – ni måste ha något att bära hem det i. Flera mindre dunkar är lättare att bära än en stor.",
    href: "/guider/valj-vattendunk",
    produkt: "vattendunk",
  });
  ut.push({
    id: "rening",
    amne: "vatten",
    titel: "Sätt att rena vatten",
    status: ja(f.rening),
    prioritet: 3,
    rad: "Reningstabletter eller filter, om ni skulle behöva vatten från sjö eller bäck.",
    href: "/guider/vattenfilter-for-kris",
    produkt: "vattenreningstabletter",
  });

  // Mat
  ut.push({
    id: "mat",
    amne: "mat",
    titel: "Mat som räcker hela tiden",
    status: antal(f.matDagar, d),
    prioritet: 1,
    mal: `${d} dagar`,
    saknas: f.matDagar < d ? `mat för ${d - f.matDagar} dagar till` : undefined,
    rad: "Välj mat ni redan äter och som tål rumstemperatur. En del bör gå att äta utan att lagas.",
    href: "/guider/krismeny-for-en-vecka",
  });
  ut.push({
    id: "kok",
    amne: "mat",
    titel: "Kunna laga mat utan el",
    status: ja(f.kok),
    prioritet: 2,
    rad: "Stormkök eller gaskök med bränsle. Används med god ventilation – aldrig i ett stängt rum.",
    href: "/guider/laga-mat-utan-el",
    produkt: "stormkok",
  });
  ut.push({
    id: "oppnare",
    amne: "mat",
    titel: "Manuell konservöppnare och tändstickor",
    status: ja(f.oppnare),
    prioritet: 3,
    rad: "Lätt att glömma – och konserverna är värdelösa utan.",
    href: "/guider/krismat-utan-tillagning",
    produkt: "konservoppnare",
  });

  // Värme
  ut.push({
    id: "sovsackar",
    amne: "varme",
    titel: "Sovsäck eller varmt täcke per person",
    status: antal(f.sovsackar, personer),
    prioritet: h.eldstad ? 2 : 1,
    mal: `${personer} st`,
    saknas: f.sovsackar < personer ? `${personer - f.sovsackar} st till` : undefined,
    rad: h.eldstad
      ? "Även med eldstad blir sovrummen kalla. En varm sovsäck per person är den enklaste värmen."
      : "Utan eldstad blir huset kallt när strömmen går på vintern. En varm sovsäck per person är den viktigaste värmekällan.",
    href: "/guider/valj-sovsack-for-beredskap",
    produkt: "sovsack",
  });
  ut.push({
    id: "klader",
    amne: "varme",
    titel: "Varma kläder i lager",
    status: ja(f.klader),
    prioritet: 2,
    rad: "Underställ, mössa, vantar och raggsockor till alla – även inomhus.",
    href: "/guider/hall-varmen-vid-stromavbrott",
  });
  if (h.eldstad)
    ut.push({
      id: "ved",
      amne: "varme",
      titel: "Torr ved för hela perioden",
      status: ja(f.ved),
      prioritet: 2,
      rad: "En eldstad hjälper bara om veden är torr och räcker. Låt sotaren se över eldstaden regelbundet.",
      href: "/guider/braskamin-som-reservvarme",
    });
  ut.push({
    id: "covarnare",
    amne: "varme",
    titel: "Kolmonoxidvarnare",
    status: ja(f.covarnare),
    prioritet: f.kok || h.eldstad || f.reservkraft ? 1 : 3,
    rad: "Viktig om ni eldar, lagar mat med stormkök eller använder gasol – kolmonoxid går inte att känna lukten av.",
    href: "/fakta/kolmonoxid",
    produkt: "kolmonoxidvarnare",
  });
  ut.push({
    id: "brandvarnare",
    amne: "varme",
    titel: "Brandvarnare med fungerande batterier",
    status: ja(f.brandvarnare),
    prioritet: 1,
    rad: "Levande ljus och eld ökar brandrisken vid strömavbrott. Testa brandvarnarna.",
    produkt: "brandvarnare",
  });

  // Kommunikation
  ut.push({
    id: "radio",
    amne: "kommunikation",
    titel: "Radio som fungerar utan el",
    status: ja(f.radio),
    prioritet: 1,
    rad: "Sveriges Radio P4 sänder information från myndigheterna i en kris. Välj en radio med batteri, vev eller solcell.",
    href: "/guider/valj-vevradio",
    produkt: "vevradio",
  });
  ut.push({
    id: "telefonlista",
    amne: "kommunikation",
    titel: "Viktiga telefonnummer på papper",
    status: ja(f.telefonlista),
    prioritet: 2,
    rad: "Familj, grannar, vårdcentral och 113 13. Mobilen kan vara urladdad.",
    href: "/guider/kommunikation-i-kris",
  });
  ut.push({
    id: "motesplats",
    amne: "kommunikation",
    titel: "Bestämd mötesplats för familjen",
    status: ja(f.motesplats),
    prioritet: 2,
    rad: "Var ses ni om mobilnätet inte fungerar? Bestäm det nu.",
    href: "/guider/kommunikation-i-kris",
  });

  // Ström och ljus
  const lampBehov = Math.max(1, h.vuxna + h.barn);
  ut.push({
    id: "lampor",
    amne: "el-och-ljus",
    titel: "Pannlampa eller ficklampa per person",
    status: antal(f.lampor, lampBehov),
    prioritet: 1,
    mal: `${lampBehov} st`,
    saknas: f.lampor < lampBehov ? `${lampBehov - f.lampor} st till` : undefined,
    rad: "Pannlampor gör händerna fria och är säkrare än levande ljus.",
    href: "/guider/valj-pannlampa",
    produkt: "pannlampa",
  });
  ut.push({
    id: "batterier",
    amne: "el-och-ljus",
    titel: "Extra batterier",
    status: ja(f.batterier),
    prioritet: 2,
    rad: "Till lampor och radio – kontrollera att storlekarna stämmer.",
    href: "/guider/stromavbrott-ljus-och-laddning",
  });
  const pbBehov = Math.max(1, h.vuxna);
  ut.push({
    id: "powerbanks",
    amne: "el-och-ljus",
    titel: "Laddade powerbanks",
    status: antal(f.powerbanks, pbBehov),
    prioritet: 2,
    mal: `${pbBehov} st`,
    saknas: f.powerbanks < pbBehov ? `${pbBehov - f.powerbanks} st till` : undefined,
    rad: "Minst en per vuxen, så att mobilerna går att ladda i flera dagar.",
    href: "/fakta/powerbank",
    produkt: "powerbank",
  });
  const behoverKraft = h.elberoende || h.brunn;
  ut.push({
    id: "reservkraft",
    amne: "el-och-ljus",
    titel: "Reservkraft",
    status: ja(f.reservkraft),
    prioritet: h.elberoende ? 1 : h.brunn ? 2 : 3,
    rad: h.elberoende
      ? "Någon i hushållet behöver el för hjälpmedel eller medicin. Ha reservkraft och prata med vården om vad som gäller vid långa strömavbrott."
      : h.brunn
        ? "En portabel kraftstation eller ett elverk kan driva brunnspumpen en stund – kontrollera pumpens effekt först."
        : "En portabel kraftstation laddar mobiler, lampor och radio i många dagar. Bra att ha, men inte det första ni ska skaffa.",
    href: behoverKraft && h.bostad !== "lagenhet" ? "/guider/elverk-for-villan" : "/guider/valj-portabel-kraftstation",
    produkt: "kraftstation",
  });

  // Pengar
  const kontantBehov = h.vuxna * 1000;
  ut.push({
    id: "kontanter",
    amne: "pengar",
    titel: "Kontanter i blandade valörer",
    status: antal(f.kontanter, kontantBehov),
    prioritet: 2,
    mal: `ca ${fmt(kontantBehov)} kr`,
    saknas: f.kontanter < kontantBehov ? `ca ${fmt(kontantBehov - f.kontanter)} kr till` : undefined,
    rad: "Riksbanken rekommenderar cirka 1 000 kr per vuxen, i olika valörer. Kontrollera att sedlarna är giltiga.",
    href: "/guider/kontanter-hemma",
  });
  ut.push({
    id: "tvaKort",
    amne: "pengar",
    titel: "Kort från två olika kortnätverk",
    status: ja(f.tvaKort),
    prioritet: 3,
    rad: "Till exempel ett Visa- och ett Mastercard, om det ena nätverket får problem.",
    href: "/guider/ekonomisk-beredskap",
  });
  ut.push({
    id: "papper",
    amne: "pengar",
    titel: "Viktiga uppgifter på papper",
    status: ja(f.papper),
    prioritet: 3,
    rad: "Kontonummer, försäkringar och kopior av id-handlingar på ett ställe.",
    href: "/guider/ekonomisk-beredskap",
  });

  // Hygien och hälsa
  if (h.medicin)
    ut.push({
      id: "medicin",
      amne: "hygien-och-halsa",
      titel: "Egna mediciner för en månad",
      status: antal(f.medicinDagar, 30),
      prioritet: 1,
      mal: "30 dagar",
      saknas: f.medicinDagar < 30 ? `${30 - f.medicinDagar} dagar till` : undefined,
      rad: "Myndigheten för civilt försvar rekommenderar att receptbelagda mediciner räcker en månad. Prata med din läkare eller apoteket om hur du förnyar i tid.",
      href: "/guider/hemapotek-och-mediciner",
    });
  ut.push({
    id: "hemapotek",
    amne: "hygien-och-halsa",
    titel: "Hemapotek",
    status: ja(f.hemapotek),
    prioritet: 2,
    rad: "Förband, plåster, febernedsättande, termometer och det ni brukar använda.",
    href: "/guider/hemapotek-och-mediciner",
    produkt: "forsta-hjalpen",
  });
  const pasBehov = personer * d;
  ut.push({
    id: "toapasar",
    amne: "hygien-och-halsa",
    titel: "Nödtoalett",
    status: antal(f.toapasar, pasBehov),
    prioritet: h.bostad === "lagenhet" || h.brunn ? 1 : 2,
    mal: `ca ${fmt(pasBehov)} påsar`,
    saknas: f.toapasar < pasBehov ? `ca ${fmt(pasBehov - f.toapasar)} påsar till` : undefined,
    rad:
      h.bostad === "lagenhet"
        ? "Fungerar inte avloppet ska ni inte spola – i flerfamiljshus kan det svämma över hos grannarna. Ha hink, påsar och kattsand eller torvströ."
        : "Hink, kraftiga påsar och kattsand eller torvströ. Räknat på ungefär en påse per person och dygn.",
    href: "/guider/toalett-utan-vatten",
    produkt: "torrdass-pasar",
  });
  ut.push({
    id: "hygien",
    amne: "hygien-och-halsa",
    titel: "Handsprit, våtservetter och toalettpapper",
    status: ja(f.hygien),
    prioritet: 2,
    rad: "Sparar vatten och minskar risken för magsjuka.",
    href: "/guider/toalett-utan-vatten",
  });
  if (h.smabarn > 0)
    ut.push({
      id: "blojor",
      amne: "hygien-och-halsa",
      titel: "Blöjor och barnmat",
      status: antal(f.blojorDagar, d),
      prioritet: 1,
      mal: `${d} dagar`,
      saknas: f.blojorDagar < d ? `${d - f.blojorDagar} dagar till` : undefined,
      rad: "Även ersättning eller barnmat som går att göra utan kokande vatten.",
      href: "/guider/hemberedskap-for-barnfamiljer",
    });
  if (h.djur > 0)
    ut.push({
      id: "djurmat",
      amne: "grunderna",
      titel: "Mat och vatten till husdjuren",
      status: antal(f.djurmatDagar, d),
      prioritet: 2,
      mal: `${d} dagar`,
      saknas: f.djurmatDagar < d ? `${d - f.djurmatDagar} dagar till` : undefined,
      rad: "Glöm inte djurens vatten och eventuella mediciner.",
      href: "/guider/beredskap-for-husdjur",
    });
  ut.push({
    id: "krisvaska",
    amne: "grunderna",
    titel: "Packad krisväska",
    status: ja(f.krisvaska),
    prioritet: 3,
    rad: "Om ni måste lämna hemmet snabbt: mediciner, papper, kontanter, laddare och varma kläder.",
    href: "/guider/krisvaska-packlista",
  });

  return ut;
}

const VIKT: Record<Prioritet, number> = { 1: 3, 2: 2, 3: 1 };
const POANG: Record<Status, number> = { klar: 1, delvis: 0.5, saknas: 0 };

/** Andel i procent, viktad efter prioritet */
export function poang(behov: Behov[]): number {
  const max = behov.reduce((s, b) => s + VIKT[b.prioritet], 0);
  const har = behov.reduce((s, b) => s + VIKT[b.prioritet] * POANG[b.status], 0);
  return max ? Math.round((har / max) * 100) : 0;
}

/** Det som saknas, viktigast först */
export function attGora(behov: Behov[]): Behov[] {
  return behov
    .filter((b) => b.status !== "klar")
    .sort((a, b) => a.prioritet - b.prioritet || POANG[a.status] - POANG[b.status]);
}

export function omdome(p: number): string {
  if (p >= 90) return "Mycket god beredskap";
  if (p >= 70) return "God beredskap – några luckor kvar";
  if (p >= 40) return "Halvvägs – börja med det viktigaste nedan";
  return "Det finns mycket att göra – men börja enkelt";
}
