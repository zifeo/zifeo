import { type ArticleParams, loadArticle } from "@/content/data";

export { generateStaticParams } from "../page";
export const dynamic = "force-static";

export async function GET(_: Request, { params }: ArticleParams) {
  const { source } = await loadArticle((await params).article);

  return new Response(source, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
