import type { Metadata } from "next";
import { SITE_NAME } from "./site";

/**
 * Titel, beskrivning, canonical och Open Graph för en sida. Next ersätter hela openGraph från layouten när en
 * sida har ett eget, så allt som ska med (även bilden) måste stå här. og:url blir alltid samma som canonical.
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "sv_SE",
      title,
      description,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Beredskapshyllan – hemberedskap för en vecka" }],
    },
  };
}
