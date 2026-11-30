import type { Metadata } from "next";
import { ServicesPage as ServicesPageView } from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Services | Summerland Food Hub",
  description:
    "Explore Summerland Food Hub services: The Market, temperature-controlled Cold, Dry & Frozen Storage, Product Development, Commercial Kitchens, Regional Distribution, and Marketing.",
};

export default function ServicesPage() {
  return <ServicesPageView />;
}
