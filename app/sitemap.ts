import type { MetadataRoute } from "next";
import { loadAllArticles, loadAllStateOf } from "@/content/data";
import { siteUrl } from "@/env";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [...(await loadAllArticles()), ...(await loadAllStateOf())];

  return [
    { url: siteUrl },
    ...pages.map(({ path, frontmatter }) => ({
      url: `${siteUrl}${path}`,
      lastModified: frontmatter.date,
    })),
    { url: `${siteUrl}/llms.txt` },
  ];
}
