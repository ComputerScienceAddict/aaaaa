import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { plusJakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hooliworks | Sales, marketing, and ops on autopilot",
    template: "%s | Hooliworks",
  },
  description:
    "We build software that finds leads, runs campaigns, answers inbound, and handles follow up so your team can focus on closing.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="bg-white text-headline font-sans">
        <Navbar />
        <main className="min-h-screen pt-[52px] sm:pt-[44px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
