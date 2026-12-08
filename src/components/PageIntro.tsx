// Rubrik och ingress överst på listsidor (guider, faktabas, ämnen).
export default function PageIntro({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.05] text-ink">{title}</h1>
      {children && <div className="mt-5 text-lg sm:text-xl text-ink/70 leading-relaxed">{children}</div>}
    </div>
  );
}
