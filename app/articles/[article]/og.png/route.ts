import { ogImage } from "@/components/og";
import { type ArticleParams, loadArticle } from "@/content/data";

export { generateStaticParams } from "../page";
export const dynamic = "force-static";

export async function GET(_: Request, { params }: ArticleParams) {
  const { frontmatter } = await loadArticle((await params).article);

  return ogImage(frontmatter.title, frontmatter.description);
}
