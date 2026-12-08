import { ogImage, OG_SIZE } from "@/lib/og";
import { GUIDES, guide as findGuide } from "@/lib/guides";
import { topic } from "@/lib/topics";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Guide från Beredskapshyllan";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = findGuide(slug)!;
  return ogImage({ eyebrow: topic(g.topic)?.name, title: g.title, subtitle: `${g.minutes} min läsning` });
}
