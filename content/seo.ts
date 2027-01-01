import type { Metadata } from "next";
import type { FrontMatter, Item } from "@/content/data";
import { siteUrl } from "@/env";

export const feed = { "application/rss+xml": "/feed.xml" };

export function pageMetadata({
  frontmatter: { title, description },
  path,
}: Item<FrontMatter>): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { ...feed, "text/markdown": `${path}/index.md` },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: path,
      images: { url: `${path}/og.png`, width: 1200, height: 630 },
    },
    twitter: { card: "summary_large_image" },
  };
}

export function pageJsonLd(
  { frontmatter, path }: Item<FrontMatter>,
  dateField: "datePublished" | "dateModified",
) {
  return {
    "@type": "Article",
    headline: frontmatter.title,
    description: frontmatter.description,
    [dateField]: frontmatter.date,
    url: `${siteUrl}${path}`,
    image: `${siteUrl}${path}/og.png`,
    author: { "@type": "Person", name: "Teo Stocco", url: siteUrl },
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
  };
}
