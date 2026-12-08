import Link from "next/link";
import Shell from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <div className="max-w-2xl py-10">
        <p className="eyebrow mb-3">404</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-ink">Den här hyllan är tom</h1>
        <p className="mt-5 text-lg text-ink/70">Sidan finns inte, eller så har den flyttat.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-olive">Till startsidan</Link>
          <Link href="/guider" className="btn-ghost">Alla guider</Link>
        </div>
      </div>
    </Shell>
  );
}
