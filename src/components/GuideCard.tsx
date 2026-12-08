import Link from "next/link";
import type { GuideMeta } from "@/lib/guides";
import { topic as findTopic, TONE } from "@/lib/topics";
import TopicIcon from "./TopicIcon";

export default function GuideCard({ guide }: { guide: GuideMeta }) {
  const t = findTopic(guide.topic)!;
  return (
    <Link
      href={`/guider/${guide.slug}`}
      className={`${TONE[t.tone]} group flex flex-col rounded-3xl p-6 sm:p-7 min-h-[15rem] transition-transform hover:-translate-y-1`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="eyebrow">{t.name}</span>
        <TopicIcon icon={t.icon} className="w-9 h-9 text-olive shrink-0" />
      </div>
      <h3 className="mt-3 text-xl sm:text-[1.35rem] font-extrabold leading-snug text-ink">{guide.title}</h3>
      <p className="mt-3 text-ink/70 leading-relaxed line-clamp-3">{guide.description}</p>
      <span className="mt-auto pt-5 text-sm font-semibold text-ink">
        Läs guiden <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        <span className="ml-3 font-normal text-ink/60">{guide.minutes} min</span>
      </span>
    </Link>
  );
}
