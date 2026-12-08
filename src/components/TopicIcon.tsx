import type { IconKey } from "@/lib/topics";

// Enkla streckikoner för ämnena. Ritade i samma stil som loggan.
const PATHS: Record<IconKey, React.ReactNode> = {
  plan: (
    <>
      <rect x="9" y="7" width="22" height="27" rx="3" />
      <path d="M15 7V5h10v2" />
      <path d="M14 16l2.5 2.5L21 14M14 25l2.5 2.5L21 23M24 17h3M24 26h3" />
    </>
  ),
  vatten: (
    <>
      <path d="M20 5c6 8 10 13 10 19a10 10 0 0 1-20 0c0-6 4-11 10-19z" />
      <path d="M15 25a5 5 0 0 0 5 5" />
    </>
  ),
  mat: (
    <>
      <rect x="8" y="12" width="12" height="20" rx="2" />
      <path d="M8 17h12M8 27h12" />
      <rect x="23" y="18" width="10" height="14" rx="2" />
      <path d="M23 22h10" />
      <path d="M11 12V9h6v3" />
    </>
  ),
  varme: (
    <>
      <path d="M20 34c-6 0-10-4-10-9 0-6 5-8 6-14 3 2 4 5 4 7 2-1 3-3 3-5 4 3 7 7 7 12 0 5-4 9-10 9z" />
      <path d="M20 34c-2.5 0-4-1.8-4-4 0-2.5 2-3.5 4-6 2 2.5 4 3.5 4 6 0 2.2-1.5 4-4 4z" />
    </>
  ),
  radio: (
    <>
      <rect x="6" y="15" width="28" height="18" rx="3" />
      <circle cx="26" cy="24" r="4.5" />
      <path d="M11 21h7M11 25h7M11 29h7M12 15L29 7" />
    </>
  ),
  pengar: (
    <>
      <rect x="5" y="11" width="30" height="18" rx="2" />
      <circle cx="20" cy="20" r="4.5" />
      <path d="M10 16v8M30 16v8" />
    </>
  ),
  ljus: (
    <>
      <path d="M20 5a9 9 0 0 0-5 16.5V26h10v-4.5A9 9 0 0 0 20 5z" />
      <path d="M15 30h10M17 34h6" />
    </>
  ),
  hygien: (
    <>
      <rect x="9" y="9" width="22" height="22" rx="4" />
      <path d="M20 14v12M14 20h12" />
    </>
  ),
};

export default function TopicIcon({ icon, className = "w-10 h-10" }: { icon: IconKey; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[icon]}
    </svg>
  );
}
