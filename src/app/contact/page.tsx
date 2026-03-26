import type { Metadata } from "next";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a short call with Hooliworks. We will look at your funnel and what to wire up first.",
};

export default function ContactPage() {
  return <CTA />;
}
