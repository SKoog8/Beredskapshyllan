import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { GUIDES, guide as findGuide } from "@/lib/guides";
import { CONTENT } from "@/content/guider";
import { SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = findGuide(slug);
  if (!g) return {};
  const path = `/guider/${g.slug}`;
  return {
    title: g.seoTitle ?? g.title,
    description: g.description,
    alternates: { canonical: path },
    openGraph: { type: "article", siteName: SITE_NAME, locale: "sv_SE", title: g.title, description: g.description, url: path, publishedTime: g.published, modifiedTime: g.updated },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = findGuide(slug);
  const content = CONTENT[slug];
  if (!g || !content) notFound();
  const Content = content.default;
  return (
    <ArticlePage title={g.title} subtitle={g.description} path={`/guider/${g.slug}`} guide={g} sources={content.sources}>
      <Content />
    </ArticlePage>
  );
}
