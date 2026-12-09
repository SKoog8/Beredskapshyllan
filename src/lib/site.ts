// Sätt NEXT_PUBLIC_SITE_URL till https://beredskapshyllan.se i Vercel innan sajten publiceras –
// den används i canonical-länkar, sitemap och strukturerad data.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Beredskapshyllan";
export const OWNER_NAME = process.env.NEXT_PUBLIC_OWNER_NAME ?? "";

// Bolaget som driver sajten. Samma @id som kvittramedia.se använder, så att Google ser att det är samma
// utgivare bakom alla sajterna.
export const COMPANY_NAME = "Kvittra Media";
export const COMPANY_URL = "https://www.kvittramedia.se";
export const COMPANY_ID = "https://www.kvittramedia.se/#organisation";
export const CONTACT_URL = "https://www.kvittramedia.se/kontakt";
/** E-postadress som visas på Om-sidan och i sidfoten. Lämna tom för att bara visa kontaktformuläret. */
export const CONTACT_EMAIL = "info@kvittramedia.se";

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });
