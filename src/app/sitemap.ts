import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { GUIDES, guidesIn } from "@/lib/guides";
import { TOPICS } from "@/lib/topics";
import { TERMS } from "@/lib/fakta";

// Senaste ändringsdatum för sidor som inte har ett eget datum i data. Uppdatera när sidan ändras.
const PAGE_UPDATED = {
  hem: "2026-12-08",
  fakta: "2026-12-08",
  checklista: "2026-12-08",
  kalkylator: "2026-12-08",
  minBeredskap: "2026-12-09",
  prylar: "2026-12-08",
  om: "2026-12-08",
  integritet: "2026-12-08",
};

const latest = (...dates: string[]) => dates.filter(Boolean).sort().at(-1)!;
const newestGuide = latest(...GUIDES.map((g) => g.updated));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: latest(PAGE_UPDATED.hem, newestGuide), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/guider`, lastModified: newestGuide, changeFrequency: "weekly", priority: 0.8 },
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/guider/${g.slug}`, lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${SITE_URL}/amnen`, lastModified: newestGuide, changeFrequency: "monthly", priority: 0.6 },
    ...TOPICS.map((t) => ({
      url: `${SITE_URL}/amnen/${t.slug}`,
      lastModified: latest(PAGE_UPDATED.fakta, ...guidesIn(t.slug).map((g) => g.updated)),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/fakta`, lastModified: PAGE_UPDATED.fakta, changeFrequency: "weekly", priority: 0.7 },
    ...TERMS.map((t) => ({ url: `${SITE_URL}/fakta/${t.slug}`, lastModified: PAGE_UPDATED.fakta, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: `${SITE_URL}/min-beredskap`, lastModified: PAGE_UPDATED.minBeredskap, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/checklista`, lastModified: PAGE_UPDATED.checklista, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/kalkylator`, lastModified: PAGE_UPDATED.kalkylator, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/prylar`, lastModified: PAGE_UPDATED.prylar, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/om`, lastModified: PAGE_UPDATED.om, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/integritet`, lastModified: PAGE_UPDATED.integritet, changeFrequency: "yearly", priority: 0.2 },
  ];
}
