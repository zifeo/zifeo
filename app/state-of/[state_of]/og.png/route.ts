import { ogImage } from "@/components/og";
import { loadStateOf, type StateOfParams } from "@/content/data";

export { generateStaticParams } from "../page";
export const dynamic = "force-static";

export async function GET(_: Request, { params }: StateOfParams) {
  const { frontmatter } = await loadStateOf((await params).state_of);

  return ogImage(frontmatter.title, frontmatter.description);
}
