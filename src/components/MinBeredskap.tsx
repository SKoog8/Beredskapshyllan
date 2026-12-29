"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AMNEN, START, analysera, attGora, omdome, poang, type Behov, type Bostad, type Forrad, type Hushall, type Svar } from "@/lib/min-beredskap";
import AdNotice from "@/components/AdNotice";
import { PRODUCTS, buyLink } from "@/lib/products";

const KEY = "beredskapshyllan-min-beredskap";

// ---------- Små formulärdelar ----------

function Stepper({ label, hint, value, onChange, min = 0, max = 99, step = 1, unit }: {
  label: string; hint?: string; value: number; onChange: (n: number) => void; min?: number; max?: number; step?: number; unit?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
      <div>
        <p className="font-semibold text-ink">{label}</p>
        {hint && <p className="text-sm text-ink/60">{hint}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label={`Minska: ${label}`} onClick={() => onChange(Math.max(min, value - step))}
          className="h-9 w-9 rounded-full bg-canvas text-lg font-bold text-ink hover:bg-canvas-dark">−</button>
        <label className="flex items-baseline gap-1">
          <span className="sr-only">{label}</span>
          <input
            type="number" inputMode="numeric" min={min} max={max} value={value}
            onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || 0)))}
            className="w-16 rounded-lg border border-canvas-dark bg-white px-1 py-1 text-center text-lg font-extrabold tabular-nums text-ink"
          />
          {unit && <span className="text-sm text-ink/60">{unit}</span>}
        </label>
        <button type="button" aria-label={`Öka: ${label}`} onClick={() => onChange(Math.min(max, value + step))}
          className="h-9 w-9 rounded-full bg-canvas text-lg font-bold text-ink hover:bg-canvas-dark">+</button>
      </div>
    </div>
  );
}

function Check({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (b: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 py-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-olive" />
      <span>
        <span className="font-semibold text-ink">{label}</span>
        {hint && <span className="block text-sm text-ink/60">{hint}</span>}
      </span>
    </label>
  );
}

function Choice<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: [T, string][]; onChange: (v: T) => void;
}) {
  return (
    <div className="py-3">
      <p className="font-semibold text-ink">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map(([v, text]) => (
          <button key={String(v)} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${value === v ? "bg-olive text-white" : "bg-canvas text-ink hover:bg-canvas-dark"}`}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

function Section({ nr, title, children }: { nr: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-3xl bg-white p-6 sm:p-7">
      <legend className="sr-only">{title}</legend>
      <h2 className="flex items-center gap-3 text-xl font-extrabold text-ink">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-olive text-sm text-white">{nr}</span>
        {title}
      </h2>
      <div className="mt-2 divide-y divide-canvas-dark">{children}</div>
    </fieldset>
  );
}

// ---------- Resultat ----------

const STATUS_STIL = {
  klar: "bg-moss text-ink",
  delvis: "bg-straw text-ink",
  saknas: "bg-brick text-ink",
} as const;
const STATUS_TEXT = { klar: "Klart", delvis: "Delvis", saknas: "Saknas" } as const;
const PRIO_TEXT = { 1: "Gör först", 2: "Viktigt", 3: "Bra att ha" } as const;

function Forslag({ b }: { b: Behov }) {
  const p = b.produkt ? PRODUCTS.find((x) => x.id === b.produkt) : undefined;
  const link = p ? buyLink(p) : undefined;
  return (
    <li className="rounded-2xl bg-canvas p-4 sm:p-5 break-words hyphens-auto">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${STATUS_STIL[b.status]}`}>{STATUS_TEXT[b.status]}</span>
        <span className="text-xs font-bold uppercase tracking-wider text-ink/50">{PRIO_TEXT[b.prioritet]}</span>
      </div>
      <p className="mt-2 font-extrabold text-ink">
        {b.titel}
        {b.saknas && <span className="font-semibold text-rust"> – {b.saknas}</span>}
      </p>
      {b.mal && <p className="text-sm text-ink/60">Mål: {b.mal}</p>}
      <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{b.rad}</p>
      <div className="no-print mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
        {b.href && <Link href={b.href} className="text-olive underline underline-offset-2">Läs guiden</Link>}
        {p && link && (
          <span>
            <a href={link.url} target="_blank" rel={link.sponsored ? "sponsored nofollow noopener" : "nofollow noopener"} className="text-olive underline underline-offset-2">
              {p.name}: {link.label.replace("Se", "se")}
            </a>
            {link.sponsored && <span className="font-normal text-ink/70"> (annonslänk)</span>}
          </span>
        )}
      </div>
    </li>
  );
}

// ---------- Huvudkomponent ----------

export default function MinBeredskap() {
  const [svar, setSvar] = useState<Svar>(START);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (s?.hushall && s?.forrad) setSvar({ hushall: { ...START.hushall, ...s.hushall }, forrad: { ...START.forrad, ...s.forrad } });
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(svar));
  }, [svar, loaded]);

  const h = svar.hushall;
  const f = svar.forrad;
  const setH = <K extends keyof Hushall>(k: K) => (v: Hushall[K]) => setSvar((s) => ({ ...s, hushall: { ...s.hushall, [k]: v } }));
  const setF = <K extends keyof Forrad>(k: K) => (v: Forrad[K]) => setSvar((s) => ({ ...s, forrad: { ...s.forrad, [k]: v } }));

  const behov = useMemo(() => analysera(svar), [svar]);
  const total = poang(behov);
  const todo = attGora(behov);
  const klara = behov.filter((b) => b.status === "klar");
  const personer = h.vuxna + h.barn + h.smabarn;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.05fr]">
      <form className="grid grid-cols-1 gap-5" onSubmit={(e) => e.preventDefault()}>
        <Section nr={1} title="Ert hushåll">
          <Stepper label="Vuxna" hint="från 13 år" value={h.vuxna} onChange={setH("vuxna")} min={1} max={12} />
          <Stepper label="Barn" hint="3–12 år" value={h.barn} onChange={setH("barn")} max={12} />
          <Stepper label="Småbarn" hint="0–2 år" value={h.smabarn} onChange={setH("smabarn")} max={12} />
          <Stepper label="Husdjur" value={h.djur} onChange={setH("djur")} max={12} />
          <Choice<Bostad> label="Bostad" value={h.bostad} onChange={setH("bostad")}
            options={[["villa", "Villa eller radhus"], ["lagenhet", "Lägenhet"], ["fritidshus", "Fritidshus"]]} />
          <Choice<number> label="Hur länge vill ni klara er?" value={h.dagar} onChange={setH("dagar")}
            options={[[7, "1 vecka"], [14, "2 veckor"], [30, "1 månad"]]} />
          <Check label="Vi har kamin, kakelugn eller annan eldstad" checked={h.eldstad} onChange={setH("eldstad")} />
          <Check label="Vi har egen brunn" checked={h.brunn} onChange={setH("brunn")} />
          <Check label="Någon tar receptbelagd medicin" checked={h.medicin} onChange={setH("medicin")} />
          <Check label="Någon behöver el för hjälpmedel eller medicin" hint="t.ex. syrgas, andningshjälp eller medicin i kylskåp" checked={h.elberoende} onChange={setH("elberoende")} />
        </Section>

        <Section nr={2} title="Vatten och mat">
          <Stepper label="Dricksvatten hemma" hint="flaskor och fyllda dunkar" unit="liter" value={f.vattenLiter} onChange={setF("vattenLiter")} max={2000} step={5} />
          <Stepper label="Tomma dunkar" hint="att hämta nödvatten i" unit="liter" value={f.dunkarLiter} onChange={setF("dunkarLiter")} max={500} step={5} />
          <Check label="Reningstabletter eller vattenfilter" checked={f.rening} onChange={setF("rening")} />
          <Stepper label="Hur länge räcker maten?" hint="utan att handla, för hela hushållet" unit="dagar" value={f.matDagar} onChange={setF("matDagar")} max={365} />
          <Check label="Stormkök, gaskök eller vedspis med bränsle" checked={f.kok} onChange={setF("kok")} />
          <Check label="Manuell konservöppnare och tändstickor" checked={f.oppnare} onChange={setF("oppnare")} />
        </Section>

        <Section nr={3} title="Värme och säkerhet">
          <Stepper label="Sovsäckar eller varma täcken" unit="st" value={f.sovsackar} onChange={setF("sovsackar")} max={30} />
          <Check label="Varma kläder till alla" hint="underställ, mössa, raggsockor" checked={f.klader} onChange={setF("klader")} />
          {h.eldstad && <Check label="Torr ved för hela perioden" checked={f.ved} onChange={setF("ved")} />}
          <Check label="Kolmonoxidvarnare" checked={f.covarnare} onChange={setF("covarnare")} />
          <Check label="Brandvarnare som är testade" checked={f.brandvarnare} onChange={setF("brandvarnare")} />
        </Section>

        <Section nr={4} title="Information, ström och ljus">
          <Check label="Radio som fungerar utan el" hint="batteri, vev eller solcell" checked={f.radio} onChange={setF("radio")} />
          <Check label="Viktiga telefonnummer på papper" checked={f.telefonlista} onChange={setF("telefonlista")} />
          <Check label="Bestämd mötesplats för familjen" checked={f.motesplats} onChange={setF("motesplats")} />
          <Stepper label="Pannlampor och ficklampor" unit="st" value={f.lampor} onChange={setF("lampor")} max={30} />
          <Check label="Extra batterier" checked={f.batterier} onChange={setF("batterier")} />
          <Stepper label="Powerbanks" unit="st" value={f.powerbanks} onChange={setF("powerbanks")} max={30} />
          <Check label="Portabel kraftstation eller elverk" checked={f.reservkraft} onChange={setF("reservkraft")} />
        </Section>

        <Section nr={5} title="Pengar">
          <Stepper label="Kontanter hemma" unit="kr" value={f.kontanter} onChange={setF("kontanter")} max={100000} step={100} />
          <Check label="Kort från två olika kortnätverk" checked={f.tvaKort} onChange={setF("tvaKort")} />
          <Check label="Kontonummer och försäkringar på papper" checked={f.papper} onChange={setF("papper")} />
        </Section>

        <Section nr={6} title="Hygien och hälsa">
          {h.medicin && <Stepper label="Hur länge räcker medicinerna?" unit="dagar" value={f.medicinDagar} onChange={setF("medicinDagar")} max={365} />}
          <Check label="Hemapotek" hint="förband, febernedsättande, termometer" checked={f.hemapotek} onChange={setF("hemapotek")} />
          <Stepper label="Påsar till nödtoalett" unit="st" value={f.toapasar} onChange={setF("toapasar")} max={1000} step={5} />
          <Check label="Handsprit, våtservetter och toalettpapper" checked={f.hygien} onChange={setF("hygien")} />
          {h.smabarn > 0 && <Stepper label="Blöjor och barnmat räcker" unit="dagar" value={f.blojorDagar} onChange={setF("blojorDagar")} max={365} />}
          {h.djur > 0 && <Stepper label="Djurmat räcker" unit="dagar" value={f.djurmatDagar} onChange={setF("djurmatDagar")} max={365} />}
          <Check label="Packad krisväska" checked={f.krisvaska} onChange={setF("krisvaska")} />
        </Section>
      </form>

      <a href="#resultat" className="no-print fixed inset-x-3 bottom-3 z-20 flex items-center justify-between rounded-2xl bg-ink px-5 py-3 text-white shadow-lg lg:hidden">
        <span className="font-semibold">Er beredskap: <span className="font-extrabold text-amber tabular-nums">{total}%</span></span>
        <span className="text-sm font-semibold text-amber">{todo.length} saker att komplettera ↓</span>
      </a>
      <div id="resultat" className="grid gap-5 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto lg:pr-1">
        <div className="rounded-3xl bg-ink p-6 text-white sm:p-7">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">
            {personer} {personer === 1 ? "person" : "personer"} · {h.dagar === 30 ? "1 månad" : `${h.dagar / 7} ${h.dagar === 7 ? "vecka" : "veckor"}`}
          </p>
          <div className="mt-3 flex items-end gap-4">
            <p className="text-6xl font-extrabold tabular-nums text-amber" aria-live="polite">{total}%</p>
            <p className="pb-2 font-semibold leading-snug">{omdome(total)}</p>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/15" aria-hidden>
            <div className="h-full rounded-full bg-amber transition-[width] duration-500" style={{ width: `${total}%` }} />
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2 text-sm sm:grid-cols-3">
            {AMNEN.map((a) => {
              const del = behov.filter((b) => b.amne === a.slug);
              if (!del.length) return null;
              const p = poang(del);
              return (
                <li key={a.slug} className="flex justify-between gap-2">
                  <span className="text-white/75">{a.namn}</span>
                  <span className={`font-bold tabular-nums ${p >= 90 ? "text-moss" : p >= 50 ? "text-amber" : "text-white"}`}>{p}%</span>
                </li>
              );
            })}
          </ul>
          <div className="no-print mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="btn-amber py-2.5">Skriv ut inköpslistan</button>
            <button type="button" onClick={() => confirm("Vill du rensa allt du fyllt i?") && setSvar(START)}
              className="btn border-2 border-white/40 py-2.5 hover:bg-white/10">Börja om</button>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 sm:p-7">
          <h2 className="text-xl font-extrabold text-ink">
            {todo.length ? `Komplettera med (${todo.length})` : "Ni har allt på listan"}
          </h2>
          {todo.some((b) => b.produkt) && <AdNotice className="mt-2" />}
          {todo.length ? (
            <ol className="mt-4 grid grid-cols-1 gap-3">
              {todo.map((b) => <Forslag key={b.id} b={b} />)}
            </ol>
          ) : (
            <p className="mt-3 text-ink/70">
              Snyggt. Gå igenom förrådet ett par gånger om året, byt ut det som blir gammalt och läs gärna{" "}
              <Link href="/guider/om-krisen-eller-kriget-kommer" className="font-semibold text-olive underline">om krisen eller kriget kommer</Link>.
            </p>
          )}
        </div>

        {klara.length > 0 && (
          <div className="rounded-3xl bg-moss p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-ink">Det här har ni redan ({klara.length})</h2>
            <ul className="mt-3 grid gap-1.5 text-ink/80">
              {klara.map((b) => <li key={b.id}>✓ {b.titel}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
