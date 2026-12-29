"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CHECKLIST } from "@/lib/checklista";

const KEY = "beredskapshyllan-checklista";

// Checklista där bockarna sparas i webbläsaren (localStorage). Inget skickas till någon server.
export interface ShopLink {
  label: string;
  url: string;
  sponsored: boolean;
}

export default function Checklist({ shopLinks }: { shopLinks: Record<string, ShopLink[]> }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) ?? "{}"));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(done));
  }, [done, loaded]);

  const all = CHECKLIST.flatMap((g) => g.items);
  const count = all.filter((i) => done[i.id]).length;
  const pct = Math.round((count / all.length) * 100);

  return (
    <div>
      <div className="no-print sticky top-0 z-10 -mx-4 px-4 py-4 bg-canvas/95 backdrop-blur">
        <div className="flex items-center justify-between gap-4 text-sm font-semibold text-ink">
          <span>
            {count} av {all.length} klara
          </span>
          <span className="flex gap-4">
            <button type="button" onClick={() => window.print()} className="text-olive hover:underline">
              Skriv ut
            </button>
            <button type="button" onClick={() => setDone({})} className="text-ink/60 hover:underline">
              Börja om
            </button>
          </span>
        </div>
        <div className="mt-2 h-2.5 rounded-full bg-canvas-dark overflow-hidden" aria-hidden="true">
          <div className="h-full bg-olive transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <p className="no-print mt-4 text-sm text-ink/60">
        Länkarna efter ”Se utbud” går till Amazon och är affiliatelänkar. Köper du via dem kan vi få en liten ersättning,
        utan att priset påverkas. Använd i första hand det ni redan har hemma.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {CHECKLIST.map((group) => (
          <fieldset key={group.topic} className="rounded-3xl bg-white p-6 break-inside-avoid">
            <legend className="sr-only">{group.title}</legend>
            <h2 className="text-xl font-extrabold text-ink mb-3">{group.title}</h2>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.id}>
                  <label className="flex gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(done[item.id])}
                      onChange={(e) => setDone((d) => ({ ...d, [item.id]: e.target.checked }))}
                      className="mt-1 h-5 w-5 shrink-0 accent-olive"
                    />
                    <span>
                      <span className={`font-semibold ${done[item.id] ? "text-ink/50 line-through" : "text-ink"}`}>
                        {item.text}
                      </span>
                      {item.note && <span className="block text-sm text-ink/60">{item.note}</span>}
                      {item.href && (
                        <Link href={item.href} className="no-print block w-fit text-sm font-semibold text-olive hover:underline">
                          Läs mer
                        </Link>
                      )}
                    </span>
                  </label>
                  {!done[item.id] && shopLinks[item.id] && (
                    <p className="no-print ml-8 mt-0.5 text-sm text-ink/60">
                      Se utbud:{" "}
                      {shopLinks[item.id].map((l, i) => (
                        <span key={l.url}>
                          {i > 0 && ", "}
                          <a
                            href={l.url}
                            target="_blank"
                            rel={l.sponsored ? "sponsored nofollow noopener" : "nofollow noopener"}
                            className="underline underline-offset-2 hover:text-olive"
                          >
                            {l.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
