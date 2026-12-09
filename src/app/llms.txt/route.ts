import { GUIDES } from "@/lib/guides";
import { TERMS, alphabetical } from "@/lib/fakta";
import { SITE_URL } from "@/lib/site";

// Sammanfattning av sajten för AI-tjänster. Byggs från datan, så nya guider och faktaord kommer med automatiskt.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Beredskapshyllan",
    "",
    "> Svenska guider om hemberedskap: vatten, mat, värme, kommunikation, pengar, ström och hygien – så att ett hushåll klarar minst en vecka utan samhällets hjälp. Bygger på råd från Myndigheten för civilt försvar och Riksbanken.",
    "",
    "## Guider",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guider/${g.slug}): ${g.description}`),
    "",
    "## Verktyg",
    "",
    `- [Min beredskap](${SITE_URL}/min-beredskap): fyll i vad hushållet har och få en prioriterad lista över vad som saknas.`,
    `- [Checklista för hemberedskap](${SITE_URL}/checklista): interaktiv checklista i sju ämnen.`,
    `- [Beredskapskalkylator](${SITE_URL}/kalkylator): räknar ut vatten, mat, kontanter och utrustning för hushållet.`,
    "",
    "## Faktabas",
    "",
    ...alphabetical(TERMS).map((t) => `- [${t.term}](${SITE_URL}/fakta/${t.slug}): ${t.short}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
