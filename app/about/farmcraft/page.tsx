import type { Metadata } from "next";
import { FarmcraftView } from "@/components/about/farmcraft/FarmcraftView";

export const metadata: Metadata = {
  title: "FarmCraft | Summerland Food Hub",
  description:
    "Explore FarmCraft at the Summerland Food Hub — 8.5 acres of food processing, 5-acre orchard test grounds, building partners, and upcoming 2026 culinary anchors.",
};

export default function FarmcraftPage() {
  return <FarmcraftView />;
}
