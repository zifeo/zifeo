import { loadAllArticles, loadAllStateOf } from "@/content/data";
import { loadSiteDescription } from "@/content/description";
import { siteUrl } from "@/env";

export const dynamic = "force-static";

function links(
  pages: {
    frontmatter: { title: string; description: string };
    path: string;
  }[],
) {
  return pages
    .map(
      ({ frontmatter, path }) =>
        `- [${frontmatter.title}](${siteUrl}${path}/index.md): ${frontmatter.description}`,
    )
    .join("\n");
}

export async function GET() {
  const articles = await loadAllArticles();
  const stateOf = await loadAllStateOf();
  if (articles.length === 0) {
    throw new Error("no published articles");
  }

  const body = `# Teo Stocco

> ${loadSiteDescription()}

Published writing on architecture, agents, Kubernetes, and systems. This file is the map. Links point to the Markdown source, drop \`/index.md\` for the HTML page.

## Articles

${links(articles)}

## State of

${links(stateOf)}

## Optional

- [Feed](${siteUrl}/feed.xml): RSS feed of the articles.
- [Sitemap](${siteUrl}/sitemap.xml): machine index of every published URL.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
