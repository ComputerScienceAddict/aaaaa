import type { Metadata } from "next";
import HowItWorks from "@/components/HowItWorks";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Discovery, design, deploy, and optimize. How we ship automation with your existing tools.",
};

export default function ProcessPage() {
  return <HowItWorks />;
}
