// Sajtens riktiga adress, med www – beredskapshyllan.se skickas vidare hit. Används i canonical-länkar,
// sitemap och strukturerad data. Ligger fast i koden så att en saknad miljövariabel aldrig kan göra att
// Google får localhost-adresser.
export const SITE_URL = "https://www.beredskapshyllan.se";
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
