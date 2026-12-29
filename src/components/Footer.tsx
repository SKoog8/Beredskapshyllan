import Link from "next/link";
import Logo from "./Logo";
import KvittraLogo from "./KvittraLogo";
import { TOPICS } from "@/lib/topics";
import { amazonTag } from "@/lib/products";
import { COMPANY_NAME, COMPANY_URL, CONTACT_EMAIL } from "@/lib/site";

const READ: [string, string][] = [
  ["/guider", "Alla guider"],
  ["/fakta", "Faktabas A–Ö"],
  ["/min-beredskap", "Min beredskap – testa hushållet"],
  ["/checklista", "Checklista för hemberedskap"],
  ["/kalkylator", "Beredskapskalkylator"],
  ["/prylar", "Prylar för hemberedskap"],
];

const ABOUT: [string, string][] = [
  ["/om", "Om Beredskapshyllan"],
  ["/om#finansiering", "Så finansieras sajten"],
  ["/om#kontakt", "Kontakt"],
  ["/integritet", "Integritet och kakor"],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm leading-relaxed">
              Lugna, konkreta råd om hemberedskap – så att du och familjen klarar en vecka när el, vatten eller
              betalningar slutar fungera.
            </p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">Ämnen</p>
            <ul className="space-y-2">
              {TOPICS.map((t) => (
                <li key={t.slug}>
                  <Link href={`/amnen/${t.slug}`} className="hover:text-white transition-colors">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {[
            ["Läs och räkna", READ] as const,
            ["Beredskapshyllan", ABOUT] as const,
          ].map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white font-semibold mb-3">{heading}</p>
              <ul className="space-y-2">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-white/[0.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <a href={COMPANY_URL} className="group flex items-center gap-4" aria-label={`${COMPANY_NAME} – utgivare av Beredskapshyllan`}>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">En sajt från</span>
            <span className="transition-opacity group-hover:opacity-80">
              <KvittraLogo className="h-7 w-auto" />
            </span>
          </a>
          {CONTACT_EMAIL && (
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-semibold text-white/70 hover:text-white">
              {CONTACT_EMAIL}
            </a>
          )}
        </div>

        <div className="border-t border-white/10 mt-6 pt-6 text-sm text-white/50 leading-relaxed">
          © {new Date().getFullYear()} Beredskapshyllan. Råden bygger på rekommendationer från Myndigheten för civilt
          försvar, Riksbanken och andra myndigheter – följ alltid myndigheternas besked i en verklig kris. Vissa länkar
          till butiker är annonslänkar (affiliatelänkar); köper du något via dem kan vi få en liten ersättning utan att det kostar dig
          något extra.
          {amazonTag && " Som Amazon-partner tjänar Beredskapshyllan pengar på kvalificerande köp."}{" "}
          <Link href="/om#finansiering" className="underline hover:text-white">
            Så finansieras sajten
          </Link>
          .
        </div>
      </div>
    </footer>
  );
}
