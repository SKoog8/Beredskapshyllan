// Bygger om src/content/guider/index.ts från filerna i mappen, så att en ny guide bara behöver
// sin innehållsfil och en rad i src/lib/guides.ts. Kör: node scripts/gen-content-index.mjs
import { readdirSync, writeFileSync } from "node:fs";

const dir = "src/content/guider";
const slugs = readdirSync(dir)
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => f.replace(/\.tsx$/, ""))
  .sort();
const id = (s) => "g_" + s.replace(/-/g, "_");
const out = `// Genereras av scripts/gen-content-index.mjs – ändra inte för hand.
import type { ComponentType } from "react";
import type { Source } from "@/components/ArticlePage";
${slugs.map((s) => `import * as ${id(s)} from "./${s}";`).join("\n")}

interface GuideContent {
  default: ComponentType;
  sources?: Source[];
}

export const CONTENT: Record<string, GuideContent> = {
${slugs.map((s) => `  "${s}": ${id(s)},`).join("\n")}
};
`;
writeFileSync(`${dir}/index.ts`, out);
console.log(`${slugs.length} guider i index.ts`);
