import Link from "next/link";
import TopicIcon from "./TopicIcon";
import { TOPICS, TONE } from "@/lib/topics";

export default function TopicGrid() {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TOPICS.map((t) => (
        <Link
          key={t.slug}
          href={`/amnen/${t.slug}`}
          className={`${TONE[t.tone]} group rounded-3xl p-6 transition-transform hover:-translate-y-1`}
        >
          <TopicIcon icon={t.icon} className="w-10 h-10 text-olive" />
          <h2 className="mt-4 text-xl font-extrabold text-ink">{t.name}</h2>
          <p className="mt-1 text-ink/65">{t.short}</p>
        </Link>
      ))}
    </div>
  );
}
