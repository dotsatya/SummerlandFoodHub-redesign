import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailsPage } from "@/components/news/ArticleDetailsPage";
import {
  getDisplayArticleBySlug,
  getDisplayNews,
} from "@/components/news/newsLoader";

export function generateStaticParams() {
  return getDisplayNews().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getDisplayArticleBySlug(slug);
  if (!article) {
    return { title: "Story Not Found | Summerland Food Hub" };
  }
  return {
    title: `${article.title} | Summerland Food Hub`,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getDisplayArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getDisplayNews().filter((item) => item.slug !== slug);

  return (
    <ArticleDetailsPage article={article} relatedArticles={relatedArticles} />
  );
}
