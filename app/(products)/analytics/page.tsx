import type { Metadata } from "next";
import { Reports } from "@/components/analytics/reports";
import { AnalyticsFAQ, AnalyticsHero, IfItComesBack, OneOrder, OnYourPhone } from "@/components/analytics/sections";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Analytics: from the first visit to the final profit | Seltrax",
  description:
    "See who is on your store right now, where they came from, what sold, what came back and the profit on every order. Live View, Traffic and 29 reports, included in the Seltrax plan.",
  alternates: { canonical: "/analytics" },
};

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <AnalyticsHero />
      <OneOrder />
      <IfItComesBack />
      <Reports />
      <OnYourPhone />
      <AnalyticsFAQ />
      <CTAFooter />
    </main>
  );
}
