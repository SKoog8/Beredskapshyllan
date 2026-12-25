// Meddelar Bing, Yandex, Seznam med flera via IndexNow att sidor är nya eller ändrade.
// Kör efter att ändringen är live:
//   node scripts/indexnow.mjs --changed <från-commit> [<till-commit>]   sidor som ändrats mellan två commits
//   node scripts/indexnow.mjs --all                                      alla sidor i den publicerade sitemapen
//   node scripts/indexnow.mjs /guider/isvett-sakert-pa-isen ...          enstaka sidor
// Lägg till --dry-run för att bara visa adresserna. --wait väntar tills sidorna svarar 200 (efter en deploy).
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

const SITE = "https://www.beredskapshyllan.se";
const HOST = "www.beredskapshyllan.se";
const keyFile = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("Hittar ingen IndexNow-nyckel i public/");
const KEY = keyFile.slice(0, -4);

const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
const wait = args.includes("--wait");
const rest = args.filter((a) => !a.startsWith("--dry-run") && a !== "--wait");

// Vilka sidor påverkas när en fil ändras.
function urlsForFile(f) {
  let m;
  if ((m = f.match(/^src\/content\/guider\/(.+)\.tsx$/))) return [`/guider/${m[1]}`];
  return [];
}

function changedUrls(from, to = "HEAD") {
  const diff = (file) => execFileSync("git", ["diff", "--unified=0", from, to, "--", file], { encoding: "utf8" });
  const files = execFileSync("git", ["diff", "--name-only", from, to], { encoding: "utf8" }).split("\n").filter(Boolean);
  const urls = new Set(files.flatMap(urlsForFile));
  // Nya eller ändrade guider och faktaord i datafilerna: ta slug ur ändrade block.
  for (const [file, prefix] of [["src/lib/guides.ts", "/guider/"], ["src/lib/fakta.ts", "/fakta/"]]) {
    if (!files.includes(file)) continue;
    const text = diff(file);
    for (const m of text.matchAll(/^\+\s+slug: "([^"]+)"/gm)) urls.add(prefix + m[1]);
    if (prefix === "/fakta/" && /^[+-]/m.test(text)) urls.add("/fakta");
  }
  if ([...urls].some((u) => u.startsWith("/guider/"))) urls.add("/guider");
  urls.add("/");
  return [...urls].map((u) => SITE + (u === "/" ? "/" : u));
}

async function allUrls() {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

let urls;
if (rest[0] === "--changed") urls = changedUrls(rest[1], rest[2]);
else if (rest[0] === "--all") urls = await allUrls();
else urls = rest.map((u) => (u.startsWith("http") ? u : SITE + u));

urls = [...new Set(urls)].filter((u) => u.startsWith(SITE));
if (!urls.length) { console.log("Inga sidor att skicka."); process.exit(0); }
console.log(urls.join("\n"));
if (dry) process.exit(0);

if (wait) {
  // Vänta tills nya sidor är ute (Vercel bygger efter push). Högst ca 10 minuter.
  for (let i = 0; i < 40; i++) {
    const st = await Promise.all(urls.map((u) => fetch(u, { method: "HEAD" }).then((r) => r.status).catch(() => 0)));
    if (st.every((s) => s === 200)) break;
    await new Promise((r) => setTimeout(r, 15000));
  }
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow svarade ${res.status} för ${urls.length} adresser`);
if (res.status >= 400) process.exit(1);
