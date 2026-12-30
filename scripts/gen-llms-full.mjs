// Skriver public/llms-full.txt: hela texten i alla guider som enkel markdown, för AI-tjänster som vill läsa
// och citera innehållet. Körs automatiskt efter varje bygge (postbuild) och läser de förrenderade
// guidesidorna i .next. Misslyckas den stoppas inte bygget, men filen blir då inte uppdaterad.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const SITE_URL = "https://www.beredskapshyllan.se";

try {
  const llms = readFileSync(".next/server/app/llms.txt.body", "utf8");
  const intro = llms.split("\n## ")[0].replace(/\nHela texten i alla guider:.*\n/, "\n");
  const guideLines = [...llms.matchAll(/^- \[([^\]]+)\]\(([^)]+\/guider\/([^)]+))\) \(uppdaterad ([^)]+)\): (.*)$/gm)];

  const decode = (s) =>
    s.replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

  // Guidens HTML som enkel markdown: rubriker, listor, tabeller, fetstil och länkar.
  const toText = (html) =>
    decode(
      html
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<script[\s\S]*?<\/script>/g, "")
        .replace(/<style[\s\S]*?<\/style>/g, "")
        .replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, "")
        .replace(/<summary[^>]*>([\s\S]*?)<\/summary>/g, "\n### $1\n")
        .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, "\n## $1\n")
        .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, "\n### $1\n")
        .replace(/<li[^>]*>/g, "\n- ")
        .replace(/<\/t[dh]>\s*<t[dh][^>]*>/g, " | ")
        .replace(/<tr[^>]*>\s*<t[dh][^>]*>/g, "\n| ")
        .replace(/<\/t[dh]>\s*<\/tr>/g, " |")
        .replace(/<a [^>]*href="(\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/g, `[$2](${SITE_URL}$1)`)
        .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)")
        .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, "**$2**")
        .replace(/<\/(p|div|ul|ol|table|section|details)>/g, "\n\n")
        .replace(/<[^>]+>/g, ""),
    )
      .replace(/[ \t]+/g, " ")
      .replace(/\n /g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  const parts = [intro.trimEnd(), ""];
  let n = 0;
  for (const [, title, url, slug, updated, description] of guideLines) {
    const file = `.next/server/app/guider/${slug}.html`;
    if (!existsSync(file)) continue;
    const html = readFileSync(file, "utf8");
    const article = html.match(/<article class="article">([\s\S]*?)<\/article>/)?.[1];
    if (!article) continue;
    n++;
    parts.push("---", "", `# ${title}`, "", `URL: ${url}`, `Uppdaterad: ${updated}`, "", description, "", toText(article), "");
  }
  if (n === 0) throw new Error("hittade inga förrenderade guider");
  writeFileSync("public/llms-full.txt", parts.join("\n"));
  console.log(`llms-full.txt: ${n} guider`);
} catch (e) {
  console.warn("Kunde inte skapa llms-full.txt:", e?.message ?? e);
}
