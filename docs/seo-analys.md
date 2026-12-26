# SEO-analys varannan vecka – rutin

Körs den 1:a och 15:e varje månad. Målet: att beredskapshyllan.se rankar högt på "hemberedskap" och andra
stora sökningar om beredskap i hemmet. **Ändra hellre för lite än för mycket** – inga stora omskrivningar,
inga nya produkter eller affiliatelänkar, inga påhittade fakta.

## 1. Utgå från senaste main

```
git fetch origin main && git checkout main && git pull origin main
npm install
```

## 2. Kolla sökresultaten

Sök på Google (Firecrawl-sökning, sv/Sverige) efter sökorden nedan och notera var
`www.beredskapshyllan.se` hamnar bland de 20 första, och vilken sida som rankar. Jämför med den senaste
rapporten i `docs/seo-rapporter/`.

Huvudord: hemberedskap, hemberedskap lista, hemberedskap checklista, krislåda, krislåda vad ska finnas,
vad ska man ha hemma vid kris, krismat lista, krismat för en vecka, hur mycket vatten per person kris,
kontanter hemma kris, strömavbrott vad göra, vevradio, krisväska, beredskapsveckan.

Saknas Firecrawl i sessionen: använd WebSearch i stället och skriv i rapporten att placeringarna är
ungefärliga.

Lägg gärna till två–tre sökord som är aktuella just nu (säsong, nyheter, storm, Beredskapsveckan).

## 3. Kolla sajten

- `node scripts/check-seo.mjs` – rätta fel och varningar som går att rätta säkert.
- Startsidan, `/checklista`, `/guider/hemberedskap-for-en-vecka` och `/guider/krislada` live: titel,
  beskrivning, H1, att sidan svarar 200.
- Hitta guider som saknar länk till eller från närliggande guider, och sökord som saknar en egen sida.
- Lighthouse på startsidan om möjligt (`npx lighthouse https://www.beredskapshyllan.se --only-categories=performance,seo,accessibility --chrome-flags="--headless --no-sandbox"` med Chromium från `/opt/pw-browsers/chromium`).

## 4. Gör säkra förbättringar

Exempel på det som får göras direkt:

- bättre `title`/`seoTitle`/`description` för en sida som rankar på plats 5–20
- en mellanrubrik eller FAQ-fråga som matchar ett sökord, med svar från källor som redan står i guiden
- interna länkar med beskrivande länktext
- rätta trasiga länkar och fel från check-seo
- lägg till sökord som saknar en sida som nya punkter **överst** under "Nya idéer" i `docs/guide-ideer.md`,
  så att den dagliga rutinen skriver dem

**Mellan 15 augusti och vecka 38:** uppdatera dessutom de största guiderna inför Beredskapsveckan (vecka 39):
kontrollera siffror och källor mot mcf.se, uppdatera `updated` i `src/lib/guides.ts`.

Gör inga nya guider här (det sköter den dagliga rutinen) och ändra inte design eller produkter.

## 5. Rapport

Skriv `docs/seo-rapporter/ÅÅÅÅ-MM-DD.md`: placeringar per sökord (och förändring mot förra gången), vad du
ändrade och förslag som kräver Martin (t.ex. länkar från andra sajter, Search Console).

## 6. Kontrollera och publicera

```
node scripts/check-seo.mjs && npx tsc --noEmit && npm run build
git add -A
git commit -m "SEO-analys <datum>"
git push origin main
```

Om pushen misslyckas: `git pull --rebase origin main`, bygg igen och pusha.

## 7. Sammanfatta

Kort sammanfattning på svenska till Martin: de viktigaste placeringarna och förändringarna, vad som
ändrades och vad han själv kan göra.
