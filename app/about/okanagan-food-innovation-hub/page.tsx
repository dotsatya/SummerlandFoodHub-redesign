import type { Metadata } from "next";
import { OkanaganInnovationView } from "@/components/about/OkanaganInnovation/OkanaganInnovationView";

export const metadata: Metadata = {
  title: "Okanagan Food & Innovation Centre | Summerland Food Hub",
  description:
    "Discover the Okanagan Food & Innovation Centre (OFIC) — HACCP-certified processing zones, commercial kitchens, wet/cold processing, and packaging support.",
};

export default function OkanaganInnovationPage() {
  return <OkanaganInnovationView />;
}
