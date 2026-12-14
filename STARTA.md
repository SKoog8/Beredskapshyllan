# Beredskapshyllan — Komma igång

Guider, checklista, kalkylator och faktabas om hemberedskap. Samma upplägg som Smartstyra och Cashbacka:
Next.js, Tailwind och Vercel.

## Starta

```
npm install
npm run dev
```

Öppna sedan http://localhost:3000.

## Publicera på Vercel med beredskapshyllan.se

1. Skapa ett nytt projekt på vercel.com och importera GitHub-repot.
2. Sajtens adress står i `src/lib/site.ts` (`https://www.beredskapshyllan.se`) – ingen miljövariabel behövs.
3. Under Settings → Domains: lägg till `beredskapshyllan.se` och `www.beredskapshyllan.se` och lägg in DNS-posterna
   som Vercel visar hos domänregistraren.
4. Slå på Analytics om du vill ha besöksstatistik (utan kakor).
5. Lägg in sajten i Google Search Console och skicka in `https://www.beredskapshyllan.se/sitemap.xml`.

## Så är sajten uppbyggd

| Del | Data | Sidor |
|---|---|---|
| Ämnen (8 pelare) | `src/lib/topics.ts` | `/amnen`, `/amnen/<slug>` |
| Guider | `src/lib/guides.ts` + `src/content/guider/<slug>.tsx` | `/guider`, `/guider/<slug>` |
| Faktabas A–Ö | `src/lib/fakta.ts` | `/fakta`, `/fakta/<slug>` |
| Prylar (affiliate) | `data/products.json` | `/prylar` + produktkort i guider och ämnen |
| Checklista | `src/lib/checklista.ts` | `/checklista` |
| Kalkylator | `src/components/Kalkylator.tsx` | `/kalkylator` |
| Min beredskap | `src/lib/min-beredskap.ts` (regler och prioriteringar) + `src/components/MinBeredskap.tsx` | `/min-beredskap` |

Sitemap, `llms.txt`, delningsbilder och strukturerad data (Article, FAQPage, DefinedTerm, BreadcrumbList)
byggs automatiskt från datan.

## Lägga till en guide

1. Lägg till guiden i `GUIDES` i `src/lib/guides.ts` (slug, titel, beskrivning 100–160 tecken, ämne, datum, lästid).
2. Skapa `src/content/guider/<slug>.tsx` – kopiera en befintlig guide. Exportera `sources` (källor) och innehållet.
   Produktkort: `<Products ids={["vevradio"]} />`, faktarutor: `<Callout>`, vanliga frågor: `<Faq>`.
3. Kör `node scripts/gen-content-index.mjs` så registreras filen i `src/content/guider/index.ts`.
4. Länka gärna guiden från faktaord via `guides: [...]` i `src/lib/fakta.ts`.
5. Kontrollera med `node scripts/check-seo.mjs` (källor, länkar, beskrivningar, produkter).

## Lägga till ett faktaord

Kopiera ett block i `TERMS` i `src/lib/fakta.ts`. `short` är en mening som svarar på "vad är …?".
Ordet får automatiskt en egen sida, kommer med i A–Ö-listan, ämnessidan, sitemapen och `llms.txt`.

## Affiliatelänkar (`data/products.json`)

- **Amazon:** fyll i `amazonTag` när du har ett Amazon Associates-konto, så läggs taggen på alla Amazon-länkar.
- **Andra butiker (t.ex. via Adtraction):** lägg till `"shop": { "name": "Butik", "url": "<spårningslänk>", "sponsored": true }`
  på en produkt. Då används den länken i stället för Amazon.
- Länkarna är just nu sökningar. Byt till riktiga produktsidor när du har valt produkter.
- Se `docs/affiliate.md` för vilka program som passar.
