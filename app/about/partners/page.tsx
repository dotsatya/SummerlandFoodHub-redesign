import type { Metadata } from "next";
import { PartnersView } from "@/components/about/Partners/PartnersView";

export const metadata: Metadata = {
  title: "Our Partners & Supporters | Summerland Food Hub",
  description:
    "Discover the partners, supporters, and changemakers who helped bring the Summerland Food Hub vision to life.",
};

export default function PartnersPage() {
  return <PartnersView />;
}
