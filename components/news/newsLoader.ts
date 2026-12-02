import fs from "node:fs";
import path from "node:path";
import { newsArticles, type NewsArticle } from "@/lib/news";

function resolveArticleImage(article: NewsArticle): NewsArticle {
  if (!article.image.startsWith("/")) return article;
  const diskPath = path.join(
    process.cwd(),
    "public",
    article.image.replace(/^\//, "")
  );
  if (fs.existsSync(diskPath)) return article;
  return { ...article, image: "/images/home/offer-retail.jpg" };
}

export function getDisplayNews(): NewsArticle[] {
  return newsArticles.filter((article) => article.published).map(resolveArticleImage);
}

export function getDisplayArticleBySlug(slug: string): NewsArticle | undefined {
  const match = newsArticles.find((item) => item.slug === slug && item.published);
  return match ? resolveArticleImage(match) : undefined;
}
