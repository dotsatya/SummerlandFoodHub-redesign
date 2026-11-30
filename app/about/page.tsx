import type { Metadata } from "next";
import { AboutOverview } from "@/components/about/mission and local impact/AboutOverview";

export const metadata: Metadata = {
  title: "About Overview | Summerland Food Hub",
  description:
    "Discover the Summerland Food Hub story, food security mission, 35% regional food impact, and shared agricultural campus at 15815 Hwy 97.",
};

export default function AboutPage() {
  return <AboutOverview />;
}
