import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Lead engine, marketing, inbound, follow up, and operations automation built around how you work.",
};

export default function ServicesPage() {
  return <Services />;
}
