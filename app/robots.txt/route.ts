import { siteUrl } from "@/env";

export const dynamic = "force-static";

// Next's robots.ts cannot emit Content-Signal. ai-train is left out on purpose: no stated preference.
export function GET() {
  return new Response(`User-Agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
}
