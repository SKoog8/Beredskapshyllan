# Beredskapshyllan

Svensk sajt (beredskapshyllan.se) om hemberedskap/prepping: vatten, mat, värme, kommunikation, pengar, ström,
hygien. Next.js + Tailwind på Vercel, samma upplägg som Smartstyra. Se `STARTA.md` för uppbyggnaden.

Mål: stor, SEO-optimerad faktabas + guider, intäkter via affiliate (se `docs/affiliate.md`).
Nya ämnen till guider och faktaord står i `docs/guide-ideer.md`. En ny guide publiceras automatiskt varje
morgon enligt `docs/daglig-rutin.md`. Varannan vecka (den 1:a och 15:e) körs en SEO-analys enligt
`docs/seo-analys.md`, med rapporter i `docs/seo-rapporter/`.

Innan du committar: `node scripts/check-seo.mjs && npx tsc --noEmit && npm run build`. Efter en ny
guidefil: `node scripts/gen-content-index.mjs`.

## Riktlinjer för innehåll

- Bygg råden på myndigheternas rekommendationer (Myndigheten för civilt försvar – f.d. MSB, Riksbanken,
  Livsmedelsverket, krisinformation.se) och ange källor i `sources`. Hitta inte på siffror.
- Lugn, saklig ton. Inga skräckscenarier, inga påståenden om att man måste köpa dyra paket.
- Säkerhet först: kolmonoxid, elverk, brand och medicinska råd ska vara försiktiga och hänvisa till vård/fackfolk.
- Skriv på svenska, med "du".
