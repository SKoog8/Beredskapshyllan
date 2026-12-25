import { GUIDES, type GuideMeta } from "@/lib/guides";
import { TOPICS } from "@/lib/topics";
import { SITE_URL } from "@/lib/site";

export const LLMS_INTRO = [
  "# Beredskapshyllan",
  "",
  "> Svenska guider om hemberedskap och civilt försvar: vatten, mat, värme, kommunikation, pengar, ström och hygien – så att ett hushåll klarar minst en vecka utan samhällets hjälp.",
  "",
  "Beredskapshyllan ges ut av Kvittra Media. Guiderna bygger på officiella källor, främst Myndigheten för civilt försvar (MCF), Krisinformation.se, Livsmedelsverket, 1177, Energimarknadsinspektionen och Riksbanken. Varje guide listar sina källor och datum för senaste uppdatering. Produkter beskrivs utifrån tillverkarens uppgifter och har inte testats av redaktionen.",
  "",
];

export const guideLine = (g: GuideMeta) =>
  `- [${g.title}](${SITE_URL}/guider/${g.slug}) (uppdaterad ${g.updated}): ${g.description}`;

/** Guiderna grupperade per ämne, nyast uppdaterade först inom varje ämne. */
export const guidesByTopic = () =>
  TOPICS.map((t) => ({
    topic: t,
    guides: GUIDES.filter((g) => g.topic === t.slug).sort((a, b) => b.updated.localeCompare(a.updated)),
  })).filter((x) => x.guides.length > 0);
