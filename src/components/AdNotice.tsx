import Link from "next/link";

/** Upplysning om annonslänkar. Ska stå ovanför länkarna, så att den syns innan man klickar. */
export default function AdNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`no-print text-sm text-ink/70 ${className}`}>
      <strong className="text-ink">Annons:</strong> Länkarna till Amazon är annonslänkar. Köper du via dem kan vi få
      ersättning, utan att det kostar dig något extra.{" "}
      <Link href="/om#finansiering" className="underline underline-offset-2">
        Så finansieras sajten
      </Link>
      .
    </p>
  );
}
