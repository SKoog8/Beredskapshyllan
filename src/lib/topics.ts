// Sajtens ämnen ("pelare"). Varje guide hör till ett ämne och visas på ämnessidan /amnen/<slug>.
// Ämnessidorna är navet för SEO: de länkar till alla guider, faktaord och produkter inom ämnet.

export type Tone = "moss" | "straw" | "brick" | "fog";

export interface Topic {
  slug: string;
  name: string;
  /** Kort rad på kort och i menyer */
  short: string;
  /** Rubrik på ämnessidan */
  title: string;
  /** Beskrivning för sökresultaten (120–160 tecken) */
  description: string;
  intro: string;
  icon: IconKey;
  tone: Tone;
}

export type IconKey = "plan" | "vatten" | "mat" | "varme" | "radio" | "pengar" | "ljus" | "hygien";

export const TOPICS: Topic[] = [
  {
    slug: "grunderna",
    name: "Grunderna",
    short: "Planen för en vecka",
    title: "Grunderna i hemberedskap",
    description:
      "Så börjar du med hemberedskap: vad du behöver för att klara en vecka utan el, vatten och affärer, och hur du bygger upp förrådet steg för steg.",
    intro:
      "Hemberedskap betyder att du och din familj klarar er själva i minst en vecka om samhället slutar fungera som vanligt – vid en storm, ett långt strömavbrott eller i värsta fall krig. Börja här om du är ny.",
    icon: "plan",
    tone: "moss",
  },
  {
    slug: "vatten",
    name: "Vatten",
    short: "Dricka, laga mat, tvätta",
    title: "Vatten i kris",
    description:
      "Hur mycket vatten behöver du hemma, hur förvarar du det och hur renar du vatten om kranen slutar fungera? Allt om vatten i hemberedskapen.",
    intro:
      "Utan vatten klarar man sig bara några dygn, och vattnet i kranen är beroende av el. Här går vi igenom hur mycket du behöver, hur du lagrar det och hur du gör vatten drickbart.",
    icon: "vatten",
    tone: "fog",
  },
  {
    slug: "mat",
    name: "Mat",
    short: "Ett förråd som håller",
    title: "Mat för krisen",
    description:
      "Krismat för en vecka: vilken mat som håller utan kyl, hur mycket som behövs per person och hur du bygger ett rullande förråd som inte blir gammalt.",
    intro:
      "Ett bra matförråd består av vanlig mat som du redan äter, som tål rumstemperatur och går att äta kall eller laga med lite vatten. Här är listor, mängder och tips.",
    icon: "mat",
    tone: "straw",
  },
  {
    slug: "varme",
    name: "Värme",
    short: "När elementen kallnar",
    title: "Värme vid strömavbrott",
    description:
      "Så håller du värmen hemma när strömmen går på vintern – utan att riskera kolmonoxidförgiftning eller brand. Råd om filtar, kaminer och gasolvärmare.",
    intro:
      "De flesta hus i Sverige värms med el eller behöver el för att pumpar och fläktar ska gå. På vintern blir det kallt inom ett dygn. Så förbereder du dig säkert.",
    icon: "varme",
    tone: "brick",
  },
  {
    slug: "kommunikation",
    name: "Kommunikation",
    short: "Radio, larm och information",
    title: "Kommunikation och information i kris",
    description:
      "Så får du information när mobilnätet och internet ligger nere: batteriradio och vevradio, VMA, Hesa Fredrik och var myndigheterna når ut i en kris.",
    intro:
      "I en kris behöver du veta vad som händer och vad du ska göra. Mobilnätet kan sluta fungera, men radion fungerar nästan alltid. Här är vad du behöver.",
    icon: "radio",
    tone: "fog",
  },
  {
    slug: "pengar",
    name: "Pengar",
    short: "Kontanter och betalsätt",
    title: "Pengar och betalningar i kris",
    description:
      "Kontanter hemma, kort från olika nätverk och Swish: så ser du till att kunna betala för mat, medicin och bränsle när betalsystemen krånglar.",
    intro:
      "När el eller datanät ligger nere kan kortbetalningar sluta fungera. Riksbanken och Myndigheten för civilt försvar rekommenderar att du kan betala på flera sätt.",
    icon: "pengar",
    tone: "straw",
  },
  {
    slug: "el-och-ljus",
    name: "Ström och ljus",
    short: "Lampor, batterier, laddning",
    title: "Ström, ljus och laddning",
    description:
      "Vad du behöver när strömmen går: pannlampor, batterier, powerbanks, solcellsladdare och elverk – och hur du använder dem säkert.",
    intro:
      "Ett längre strömavbrott slår ut belysning, laddning, värme och ofta vatten. Med rätt saker hemma blir det betydligt lättare att ta sig igenom.",
    icon: "ljus",
    tone: "moss",
  },
  {
    slug: "hygien-och-halsa",
    name: "Hygien och hälsa",
    short: "Toalett, medicin, första hjälpen",
    title: "Hygien, toalett och hälsa i kris",
    description:
      "Toalett utan vatten, handhygien, hemapotek och mediciner för en månad: så håller ni er friska när vatten och vård inte fungerar som vanligt.",
    intro:
      "När vattnet slutar komma ur kranen kan du inte spola. God hygien förhindrar att sjukdomar sprids, och mediciner måste räcka tills vården fungerar igen.",
    icon: "hygien",
    tone: "brick",
  },
];

export const topic = (slug: string) => TOPICS.find((t) => t.slug === slug);

export const TONE: Record<Tone, string> = {
  moss: "bg-moss",
  straw: "bg-straw",
  brick: "bg-brick",
  fog: "bg-fog",
};
