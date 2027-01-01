import { JsonLd } from "@/components/json_ld";
import {
  type ArticleParams,
  loadAllArticles,
  loadArticle,
} from "@/content/data";
import { pageJsonLd, pageMetadata } from "@/content/seo";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const articles = await loadAllArticles();

  return articles.map(({ slug }) => ({
    article: slug,
  }));
}

export async function generateMetadata({ params }: ArticleParams) {
  return pageMetadata(await loadArticle((await params).article));
}

export default async function Article({ params }: ArticleParams) {
  const { article } = await params;
  const item = await loadArticle(article);

  return (
    <>
      <JsonLd data={pageJsonLd(item, "datePublished")} />
      <article>{item.content}</article>
    </>
  );
}
