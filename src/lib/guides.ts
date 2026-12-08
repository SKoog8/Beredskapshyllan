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
    seoTitle: "Hemberedskap – så klarar du en vecka",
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
    title: "Krismat för en vecka – lista, mängder och ett förråd som inte blir gammalt",
    seoTitle: "Krismat för en vecka – lista och mängder",
    description:
      "Vilken mat ska man ha hemma i en kris? En färdig lista med krismat som håller utan kyl, hur mycket som behövs och hur du roterar förrådet.",
    topic: "mat",
    published: "2026-12-08",
    updated: "2026-12-08",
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
    updated: "2026-12-08",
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
    title: "Toalett utan vatten: så gör du en nödtoalett hemma",
    seoTitle: "Toalett utan vatten – gör en nödtoalett",
    description:
      "När vattnet är borta går det inte att spola. Så gör du en enkel nödtoalett med hink och soppåsar, och så sköter du hygienen utan rinnande vatten.",
    topic: "hygien-och-halsa",
    published: "2026-12-08",
    updated: "2026-12-08",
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
];

export const guide = (slug: string) => GUIDES.find((g) => g.slug === slug);

export const guidesIn = (topicSlug: string) => GUIDES.filter((g) => g.topic === topicSlug);

export const newestFirst = (list: GuideMeta[]) =>
  [...list].sort((a, b) => b.published.localeCompare(a.published) || 0);

/** Fler guider att läsa: först samma ämne, sedan övriga i ämnesordning. */
export function relatedGuides(slug: string, count = 3): GuideMeta[] {
  const current = guide(slug);
  if (!current) return [];
  const order = TOPICS.map((t) => t.slug);
  const others = GUIDES.filter((g) => g.slug !== slug).sort(
    (a, b) =>
      Number(b.topic === current.topic) - Number(a.topic === current.topic) ||
      order.indexOf(a.topic) - order.indexOf(b.topic)
  );
  return others.slice(0, count);
}
