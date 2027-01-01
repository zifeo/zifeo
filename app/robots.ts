import type { MetadataRoute } from "next";
import { siteUrl } from "@/env";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    host: siteUrl,
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
