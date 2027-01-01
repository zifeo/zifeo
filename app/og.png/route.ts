import { ogImage } from "@/components/og";
import { loadSiteDescription } from "@/content/description";

export const dynamic = "force-static";

export const GET = () => ogImage("zifeo.com", loadSiteDescription());
