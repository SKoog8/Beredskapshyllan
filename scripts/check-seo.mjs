// Snabbkontroll av guider och faktaord innan publicering. Kör: node scripts/check-seo.mjs
// Läser källfilerna som text (ingen build behövs) och avslutar med felkod om något måste rättas.
import { readFileSync, readdirSync, existsSync } from "node:fs";

const errors = [];
const warn = [];
const read = (f) => readFileSync(f, "utf8");

const guidesSrc = read("src/lib/guides.ts");
const guideBlocks = guidesSrc.split(/\n  \{\n/).slice(1);
const guides = guideBlocks.map((b) => ({
  slug: b.match(/slug: "([^"]+)"/)?.[1],
  title: b.match(/\btitle: "([^"]+)"/)?.[1],
  seoTitle: b.match(/seoTitle: "([^"]+)"/)?.[1],
  description: b.match(/description:\s*"([^"]+)"/)?.[1],
  topic: b.match(/topic: "([^"]+)"/)?.[1],
}));
const termSlugs = [...read("src/lib/fakta.ts").matchAll(/\n    slug: "([^"]+)"/g)].map((m) => m[1]);
const topicSlugs = [...read("src/lib/topics.ts").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
const productIds = JSON.parse(read("data/products.json")).products.map((p) => p.id);
const guideSlugs = guides.map((g) => g.slug);
const files = readdirSync("src/content/guider").filter((f) => f.endsWith(".tsx")).map((f) => f.slice(0, -4));
const index = read("src/content/guider/index.ts");

const dupes = (arr) => arr.filter((x, i) => arr.indexOf(x) !== i);
for (const d of dupes(guideSlugs)) errors.push(`Guiden ${d} finns två gånger i guides.ts`);
for (const d of dupes(termSlugs)) errors.push(`Faktaordet ${d} finns två gånger i fakta.ts`);

for (const g of guides) {
  if (!g.slug || !g.title || !g.description) { errors.push(`Ofullständig guide i guides.ts: ${g.slug}`); continue; }
  if (!/^[a-z0-9-]+$/.test(g.slug)) errors.push(`${g.slug}: slug får bara ha a–z, 0–9 och bindestreck`);
  const len = g.description.length;
  if (len < 100 || len > 160) errors.push(`${g.slug}: description är ${len} tecken (ska vara 100–160)`);
  const shown = g.seoTitle ?? g.title;
  if (shown.length > 60) errors.push(`${g.slug}: titeln i sökresultat är ${shown.length} tecken – lägg till en kortare seoTitle`);
  if (!topicSlugs.includes(g.topic)) errors.push(`${g.slug}: okänt ämne "${g.topic}"`);
  if (!files.includes(g.slug)) errors.push(`${g.slug}: saknar src/content/guider/${g.slug}.tsx`);
  else {
    const c = read(`src/content/guider/${g.slug}.tsx`);
    if (!/export const sources/.test(c)) errors.push(`${g.slug}: saknar sources (källor)`);
    if (!/<Faq/.test(c)) warn.push(`${g.slug}: saknar <Faq>`);
    if (!/<strong>/.test(c.split("<h2")[0])) warn.push(`${g.slug}: första stycket saknar en definition i <strong>`);
    for (const m of c.matchAll(/href="\/guider\/([^"#]+)"/g)) if (!guideSlugs.includes(m[1])) errors.push(`${g.slug}: länk till okänd guide /guider/${m[1]}`);
    for (const m of c.matchAll(/href="\/fakta\/([^"#]+)"/g)) if (!termSlugs.includes(m[1])) errors.push(`${g.slug}: länk till okänt faktaord /fakta/${m[1]}`);
    for (const m of c.matchAll(/href="\/amnen\/([^"#]+)"/g)) if (!topicSlugs.includes(m[1])) errors.push(`${g.slug}: länk till okänt ämne /amnen/${m[1]}`);
    for (const m of c.matchAll(/ids=\{\[([^\]]*)\]\}/g))
      for (const id of [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]))
        if (!productIds.includes(id)) errors.push(`${g.slug}: produkten "${id}" finns inte i data/products.json`);
    if ((c.match(/href="\/(guider|fakta)\//g) ?? []).length < 2) warn.push(`${g.slug}: färre än två interna länkar`);
  }
}
for (const file of ["src/lib/fakta.ts", "src/lib/checklista.ts"])
  for (const m of read(file).matchAll(/products: \[(.*)\]/g))
    for (const [, id] of m[1].matchAll(file.includes("fakta") ? /"([^"]+)"/g : /id: "([^"]+)"/g))
      if (!productIds.includes(id)) errors.push(`${file}: produkten "${id}" finns inte i data/products.json`);
for (const f of files) {
  if (!guideSlugs.includes(f)) errors.push(`src/content/guider/${f}.tsx finns men inte i guides.ts`);
  if (!index.includes(`"${f}"`)) errors.push(`${f}: saknas i src/content/guider/index.ts – kör node scripts/gen-content-index.mjs`);
}

const fakta = read("src/lib/fakta.ts");
for (const m of fakta.matchAll(/\n    slug: "([^"]+)",\n    term: .*\n    short: .*\n    description: "([^"]+)"/g))
  if (m[2].length < 100 || m[2].length > 160) errors.push(`faktaordet ${m[1]}: description är ${m[2].length} tecken (ska vara 100–160)`);
for (const m of fakta.matchAll(/guides: \[([^\]]*)\]/g))
  for (const s of [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]))
    if (!guideSlugs.includes(s)) errors.push(`fakta.ts: guides pekar på okänd guide ${s}`);
for (const m of fakta.matchAll(/related: \[([^\]]*)\]/g))
  for (const s of [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]))
    if (!termSlugs.includes(s)) errors.push(`fakta.ts: related pekar på okänt ord ${s}`);
if (!existsSync("src/content/guider/index.ts")) errors.push("index.ts saknas");

for (const w of warn) console.log("Varning: " + w);
for (const e of errors) console.log("FEL: " + e);
console.log(`${guides.length} guider, ${termSlugs.length} faktaord, ${productIds.length} produkter – ${errors.length} fel, ${warn.length} varningar`);
process.exit(errors.length ? 1 : 0);
