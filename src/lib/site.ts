// Sätt NEXT_PUBLIC_SITE_URL till https://beredskapshyllan.se i Vercel innan sajten publiceras –
// den används i canonical-länkar, sitemap och strukturerad data.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Beredskapshyllan";
export const OWNER_NAME = process.env.NEXT_PUBLIC_OWNER_NAME ?? "";

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });
