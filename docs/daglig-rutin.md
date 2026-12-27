# Daglig guide – rutin

En ny guide publiceras på beredskapshyllan.se varje morgon. Följ stegen i ordning. **Publicera hellre
ingenting än en guide med fel fakta** – det här är råd som folk kan komma att följa i en verklig kris.

## 1. Utgå från senaste main

```
git fetch origin main && git checkout main && git pull origin main
npm install
```

All publicering sker direkt på `main` – det är den grenen Vercel publicerar.

## 2. Välj ämne

**Mellan 15 augusti och söndagen i vecka 38:** ta först den första obockade punkten under "Inför
Beredskapsveckan" i `docs/guide-ideer.md`. Är de klara, eller är det en annan tid på året: ta den första
punkten under "Guider" i `docs/guide-ideer.md` som inte är avbockad. Kontrollera i
`src/lib/guides.ts` att ämnet inte redan täcks av en befintlig guide. Gör det det: bocka av punkten med en
kommentar och ta nästa. Är listan tom: hitta på ett nytt, sökbart ämne inom hemberedskap som inte redan
täcks, lägg först till det i listan och skriv sedan om det.

## 3. Researcha

- Läs förstahandskällor: Myndigheten för civilt försvar (mcf.se, f.d. MSB), krisinformation.se, Riksbanken,
  Livsmedelsverket, Strålsäkerhetsmyndigheten, Socialstyrelsen/1177, PTS, Försvarsmakten och tillverkarnas
  egna sidor. Forum, bloggar och jämförelsesajter är bara ledtrådar.
- MSB heter sedan 2026 **Myndigheten för civilt försvar (MCF)**. Länka till mcf.se.
- Kontrollera att allt med datum, belopp och regler gäller **i dag** (t.ex. vilka sedlar som gäller och
  gränser för gasol hemma).
- Öppna varje källänk du tänker använda och kontrollera att sidan finns och säger det du skriver.
- Kan du inte bekräfta en uppgift: skriv inte den, eller formulera den försiktigt och hänvisa läsaren
  till källan ("kontrollera med din kommun").

## 4. Skriv guiden

Skapa `src/content/guider/<slug>.tsx`. Använd en befintlig guide som mall, t.ex.
`src/content/guider/valj-vattendunk.tsx`. Filen exporterar `sources` (källorna, visas sist på sidan) och
en `default`-komponent med texten. Rubrik, ingress, datum, faktaord och relaterade guider läggs till
automatiskt av `ArticlePage`.

**Innehåll**

- 500–900 ord på svenska, du-tilltal, korta stycken, konkreta råd. Lugn och saklig ton – inga
  skräckscenarier, inga utropstecken, inga floskler.
- Första stycket inleds med en definition eller ett direkt svar i fetstil – "**X är …**" – så att
  sökmotorer kan citera den.
- Mellanrubriker (`<h2>`) som matchar det folk söker på, gärna formulerade som frågor ("Hur tjock ska isen
  vara?"). Första meningen under rubriken ska besvara frågan direkt, så att AI-tjänster och Googles
  utdrag kan lyfta den som svar (AEO/GEO).
- Skriv ut myndighetens namn vid fakta och siffror ("enligt Energimarknadsinspektionen …"), och ange
  årtal för belopp och regler. Det gör texten lätt att citera och kontrollera.
- En checklista, tabell (`<div className="table-wrap"><table>`) eller `<Callout>` där det passar.
- `<Faq items={[...]} />` sist, med tre vanliga frågor och korta svar.
- Minst två länkar till befintliga guider (`<Link href="/guider/...">`) och gärna till faktaord
  (`/fakta/...`), `/checklista` eller `/kalkylator`.
- Säkerhet först: kolmonoxid, gasol, elverk, brand, el och medicinska råd ska vara försiktiga. Elinstallation
  ska göras av ett registrerat elinstallationsföretag; medicinska frågor hänvisas till 1177 eller vården.

**Ärlighet – viktigt**

- Ingen produkt är testad av sajten. Skriv aldrig "testad", "bäst i test" eller påhittade erfarenheter.
- Hitta inte på siffror, priser, citat eller statistik. Räkneexempel ska visa hur man räknar, med tydliga
  antaganden.
- Produktkort (`<Products ids={[...]} />`) får bara använda produkter som redan finns i
  `data/products.json`. Lägg inte till nya produkter eller affiliatelänkar i den dagliga rutinen.

**Registrera guiden**

1. Lägg till guiden **sist** i `GUIDES` i `src/lib/guides.ts`:
   - `slug`: kort, med bindestreck, utan å/ä/ö (å→a, ä→a, ö→o) – samma som filnamnet
   - `title`: rubriken på sidan
   - `seoTitle`: bara om titeln är längre än ca 50 tecken – en kortare variant för sökresultaten
   - `description`: 100–160 tecken, konkret
   - `topic`: ett av ämnena i `src/lib/topics.ts`
   - `published` och `updated`: dagens datum (ÅÅÅÅ-MM-DD)
   - `minutes`: ungefärlig lästid (ord / 180)
   - sätt inte `featured`
2. Kör `node scripts/gen-content-index.mjs` – den lägger in den nya filen i `src/content/guider/index.ts`.
3. Om ett faktaord i `src/lib/fakta.ts` handlar om samma sak: lägg till guidens slug i ordets `guides`.
4. Bocka av ämnet i `docs/guide-ideer.md` med `[x]` och lägg till sluggen efter.

## 5. Ett nytt faktaord (om det finns tid)

Finns det en obockad punkt under "Faktaord att lägga till" i `docs/guide-ideer.md` som du kan skriva om med
säkra källor: lägg till den i `src/lib/fakta.ts` (en mening i `short`, en `description` på 100–160 tecken med hela
meningar direkt efter `short`, ett–två stycken i `body`, `topic`,
gärna `guides`, `related` och `source`). Bocka av den.

## 6. Kontrollera

```
node scripts/check-seo.mjs
npx tsc --noEmit
npm run build
```

Alla tre ska gå igenom utan fel (varningar från check-seo är okej, men rätta dem för den nya guiden). Läs
sedan igenom guiden en gång till och leta efter:

- påståenden du inte har en källa för
- stavfel och engelska ord
- källänkar som inte fungerar

## 7. Publicera

```
git add -A
git commit -m "Ny guide: <titel>"
git push origin main
```

Om pushen misslyckas för att main har ändrats: `git pull --rebase origin main`, bygg igen och pusha.

Efter pushen skickar GitHub-flödet `.github/workflows/indexnow.yml` automatiskt de ändrade sidorna till
Bing med flera via IndexNow, när Vercel har publicerat. Du behöver inte göra något. Manuellt:
`node scripts/indexnow.mjs --changed <från-commit> <till-commit>`.

## 8. Sammanfatta

Avsluta med en kort sammanfattning på svenska till Martin:

- guidens titel och adress (`https://www.beredskapshyllan.se/guider/<slug>`)
- de viktigaste källorna
- uppgifter du valde bort eller formulerade försiktigt, och varför

Hittar du inget ämne som går att skriva om med säkra fakta: ändra ingenting och förklara kort varför.
