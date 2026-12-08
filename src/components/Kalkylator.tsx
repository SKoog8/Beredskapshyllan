"use client";

import Link from "next/link";
import { useState } from "react";

// Beräkningarna bygger på myndigheternas riktmärken: 3–5 liter vatten per person och dygn (MCF och kommunerna)
// och cirka 1 000 kr i kontanter per vuxen (Riksbanken). Energibehovet är ungefärliga medelvärden.
const KCAL = { vuxen: 2200, barn: 1600, smabarn: 1000 };
const DAYS = [3, 7, 14, 30];

function Stepper({ label, hint, value, set, min = 0 }: { label: string; hint?: string; value: number; set: (n: number) => void; min?: number }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-semibold text-ink">{label}</p>
        {hint && <p className="text-sm text-ink/60">{hint}</p>}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Färre: ${label}`}
          onClick={() => set(Math.max(min, value - 1))}
          className="h-10 w-10 rounded-full bg-canvas text-xl font-bold text-ink hover:bg-canvas-dark"
        >
          −
        </button>
        <span className="w-8 text-center text-xl font-extrabold tabular-nums" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`Fler: ${label}`}
          onClick={() => set(Math.min(12, value + 1))}
          className="h-10 w-10 rounded-full bg-canvas text-xl font-bold text-ink hover:bg-canvas-dark"
        >
          +
        </button>
      </div>
    </div>
  );
}

const fmt = (n: number) => n.toLocaleString("sv-SE");

export default function Kalkylator() {
  const [vuxna, setVuxna] = useState(2);
  const [barn, setBarn] = useState(0);
  const [smabarn, setSmabarn] = useState(0);
  const [djur, setDjur] = useState(0);
  const [dagar, setDagar] = useState(7);

  const personer = vuxna + barn + smabarn;
  const vattenMin = personer * 3 * dagar;
  const vattenBra = personer * 5 * dagar;
  const kcal = (vuxna * KCAL.vuxen + barn * KCAL.barn + smabarn * KCAL.smabarn) * dagar;
  const kontanter = vuxna * 1000;

  const rows: { label: string; value: string; note?: string; href?: string }[] = [
    {
      label: "Vatten",
      value: `${fmt(vattenMin)}–${fmt(vattenBra)} liter`,
      note: "3 liter per person och dygn till dryck och mat, upp till 5 med hygien.",
      href: "/guider/hur-mycket-vatten-behover-man",
    },
    {
      label: "Mat",
      value: `ca ${fmt(Math.round(kcal / 1000) * 1000)} kcal`,
      note: `Ungefär ${fmt(Math.round(kcal / dagar / 100) * 100)} kcal per dag för hela hushållet.`,
      href: "/guider/krismat-for-en-vecka",
    },
    {
      label: "Kontanter",
      value: `ca ${fmt(kontanter)} kr`,
      note: "Riksbankens riktmärke: 1 000 kr per vuxen i blandade valörer.",
      href: "/guider/kontanter-hemma",
    },
    {
      label: "Pannlampor",
      value: `${vuxna + barn} st`,
      note: "En per person som kan bära den, plus extra batterier.",
      href: "/guider/stromavbrott-ljus-och-laddning",
    },
    {
      label: "Powerbanks",
      value: `${Math.max(1, vuxna)} st`,
      note: "Minst en per vuxen, gärna 20 000 mAh.",
    },
    {
      label: "Sovsäckar eller täcken",
      value: `${personer} st`,
      note: "En per person – det viktigaste för värmen om huset blir kallt.",
      href: "/guider/hall-varmen-vid-stromavbrott",
    },
    {
      label: "Toalettpåsar",
      value: `ca ${fmt(personer * dagar)} st`,
      note: "Uppskattning: ungefär en påse per person och dygn.",
      href: "/guider/toalett-utan-vatten",
    },
  ];
  if (smabarn > 0)
    rows.push({ label: "Blöjor", value: `ca ${fmt(smabarn * dagar * 6)} st`, note: "Räknat på sex om dagen per barn – justera efter era vanor." });
  if (djur > 0)
    rows.push({
      label: "Husdjur",
      value: `mat för ${dagar} dagar`,
      note: "Plus vatten: en hund dricker ofta 0,5–1,5 liter per dygn beroende på storlek.",
    });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] items-start">
      <div className="rounded-3xl bg-white p-6 sm:p-7">
        <h2 className="text-xl font-extrabold text-ink">Ert hushåll</h2>
        <div className="mt-2 divide-y divide-canvas-dark">
          <Stepper label="Vuxna" hint="från 13 år" value={vuxna} set={setVuxna} min={1} />
          <Stepper label="Barn" hint="3–12 år" value={barn} set={setBarn} />
          <Stepper label="Småbarn" hint="0–2 år" value={smabarn} set={setSmabarn} />
          <Stepper label="Husdjur" value={djur} set={setDjur} />
        </div>
        <p className="mt-5 font-semibold text-ink">Hur länge vill ni klara er?</p>
        <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Antal dagar">
          {DAYS.map((d) => (
            <button
              key={d}
              type="button"
              role="radio"
              aria-checked={dagar === d}
              onClick={() => setDagar(d)}
              className={`rounded-full px-4 py-2 font-semibold transition-colors ${
                dagar === d ? "bg-olive text-white" : "bg-canvas text-ink hover:bg-canvas-dark"
              }`}
            >
              {d === 7 ? "1 vecka" : d === 14 ? "2 veckor" : d === 30 ? "1 månad" : `${d} dagar`}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink/60">Myndigheterna rekommenderar minst en vecka.</p>
      </div>

      <div className="rounded-3xl bg-ink text-white p-6 sm:p-7">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">
          {personer} {personer === 1 ? "person" : "personer"} · {dagar} dagar
        </p>
        <dl className="mt-4 divide-y divide-white/10">
          {rows.map((r) => (
            <div key={r.label} className="py-3.5 grid grid-cols-[1fr_auto] gap-x-4">
              <dt className="font-semibold">{r.label}</dt>
              <dd className="text-right text-lg font-extrabold text-amber tabular-nums">{r.value}</dd>
              {r.note && (
                <dd className="col-span-2 text-sm text-white/65">
                  {r.note}{" "}
                  {r.href && (
                    <Link href={r.href} className="no-print font-semibold text-white underline underline-offset-2">
                      Läs mer
                    </Link>
                  )}
                </dd>
              )}
            </div>
          ))}
        </dl>
        <div className="no-print mt-5 flex flex-wrap gap-3">
          <Link href="/checklista" className="btn-amber py-2.5">
            Till checklistan →
          </Link>
          <button type="button" onClick={() => window.print()} className="btn border-2 border-white/40 py-2.5 hover:bg-white/10">
            Skriv ut
          </button>
        </div>
      </div>
    </div>
  );
}
