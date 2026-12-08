// Märket är en hylla med en vattendunk, en burk och en tändsticksask – förrådet som räcker en vecka.
export function LogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#3d5a3a" />
      <rect x="7" y="10" width="8" height="13" rx="1.5" fill="#f2b632" />
      <rect x="9.5" y="8" width="3" height="2.5" rx="0.6" fill="#f2b632" />
      <rect x="17" y="14" width="6" height="9" rx="1" fill="#f4efe4" />
      <path d="M17 17h6" stroke="#3d5a3a" strokeWidth="1.2" />
      <rect x="24.5" y="18" width="5" height="5" rx="0.8" fill="#b5502b" />
      <rect x="5" y="23" width="26" height="3" rx="1" fill="#f4efe4" />
      <path d="M8 26v3M28 26v3" stroke="#f4efe4" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-[1.35rem] font-extrabold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>
        beredskaps<span className={dark ? "text-amber" : "text-olive"}>hyllan</span>
      </span>
    </span>
  );
}
