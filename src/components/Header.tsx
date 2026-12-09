import Link from "next/link";
import Logo from "./Logo";

const NAV = [
  ["/guider", "Guider"],
  ["/amnen", "Ämnen"],
  ["/fakta", "Faktabas A–Ö"],
  ["/min-beredskap", "Min beredskap"],
  ["/checklista", "Checklista"],
  ["/kalkylator", "Kalkylator"],
  ["/prylar", "Prylar"],
];

export default function Header() {
  return (
    <header className="bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 gap-3 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:h-20 lg:py-0">
        <Link href="/" aria-label="Beredskapshyllan – till startsidan" className="self-start lg:self-auto">
          <Logo />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 xl:gap-x-7 gap-y-2 text-[0.95rem]">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className="font-semibold text-ink/75 hover:text-olive transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
