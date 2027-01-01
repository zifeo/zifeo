import {
  type ArticleParams,
  loadAllArticles,
  loadArticle,
} from "../../../content/data";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const articles = await loadAllArticles();

  return articles.map(({ slug }) => ({
    article: slug,
  }));
}

export async function generateMetadata({ params }: ArticleParams) {
  const { article } = await params;
  const { frontmatter } = await loadArticle(article);
  const { title, description } = frontmatter;

  return {
    title,
    description,
    alternates: {
      canonical: `/articles/${article}`,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/articles/${article}`,
    },
  };
}

export default async function Article({ params }: ArticleParams) {
  const { article } = await params;
  const { content } = await loadArticle(article);

  return <article>{content}</article>;
}
