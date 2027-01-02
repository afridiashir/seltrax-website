import type { Metadata } from "next";
import { AppFAQ, AppHero, AppMore, GetApp, InStep, OneOrder } from "@/components/mobile-app/sections";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Seltrax for Android: your whole shop in your hand",
  description:
    "Hear every new order, confirm it on WhatsApp, book the courier, update stock and see who is in your store right now. The Seltrax app for Android, included in the plan.",
  alternates: { canonical: "/mobile-app" },
};

export default function MobileAppPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <AppHero />
      <OneOrder />
      <InStep />
      <AppMore />
      <GetApp />
      <AppFAQ />
      <CTAFooter />
    </main>
  );
}
