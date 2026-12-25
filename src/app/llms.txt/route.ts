import { TERMS, alphabetical } from "@/lib/fakta";
import { SITE_URL } from "@/lib/site";
import { LLMS_INTRO, guideLine, guidesByTopic } from "@/lib/llms";

// Sammanfattning av sajten för AI-tjänster (llmstxt.org). Byggs från datan, så nya guider och faktaord kommer med
// automatiskt. Hela texten i guiderna finns i /llms-full.txt.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    ...LLMS_INTRO,
    `Hela texten i alla guider: ${SITE_URL}/llms-full.txt`,
    "",
    ...guidesByTopic().flatMap(({ topic, guides }) => [`## ${topic.name}`, "", ...guides.map(guideLine), ""]),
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
