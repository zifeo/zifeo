import { loadAllArticles } from "@/content/data";
import { loadSiteDescription } from "@/content/description";
import { siteUrl } from "@/env";

export const dynamic = "force-static";

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const articles = await loadAllArticles();
  const items = articles.map(
    ({ frontmatter, path }) => `    <item>
      <title>${escapeXml(frontmatter.title)}</title>
      <link>${siteUrl}${path}</link>
      <guid>${siteUrl}${path}</guid>
      <pubDate>${new Date(frontmatter.date).toUTCString()}</pubDate>
      <description>${escapeXml(frontmatter.description)}</description>
    </item>`,
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Teo Stocco</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(loadSiteDescription())}</description>
    <language>en</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
