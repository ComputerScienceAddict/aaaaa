import type { Metadata } from "next";
import Results from "@/components/Results";

export const metadata: Metadata = {
  title: "Results",
  description:
    "Teams run more touches, cut grunt work, and keep the funnel moving around the clock.",
};

export default function ResultsPage() {
  return <Results />;
}
