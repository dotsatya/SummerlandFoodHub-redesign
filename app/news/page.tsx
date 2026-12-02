import type { Metadata } from "next";
import { NewsPage as NewsPageView } from "@/components/news/NewsPage";
import { getDisplayNews } from "@/components/news/newsLoader";

export const metadata: Metadata = {
  title: "Recent News | Summerland Food Hub",
  description:
    "Stories, announcements, and community updates from the Summerland Food Hub and LocalMotive Farmers Network Cooperative.",
};

export default function NewsPage() {
  return <NewsPageView articles={getDisplayNews()} />;
}
