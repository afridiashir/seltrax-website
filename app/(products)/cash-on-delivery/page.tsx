import type { Metadata } from "next";
import { Ask, BookAll, CODFAQ, CODHero, Collect, Follows, Pixels } from "@/components/cod/sections";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Built for cash on delivery | Seltrax",
  description:
    "Confirm orders on WhatsApp, book TCS, Leopards, M&P and more in one go, follow every parcel, and see which delivered orders you still have to be paid for.",
  alternates: { canonical: "/cash-on-delivery" },
};

export default function CashOnDeliveryPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <CODHero />
      <Ask />
      <BookAll />
      <Follows />
      <Collect />
      <Pixels />
      <CODFAQ />
      <CTAFooter />
    </main>
  );
}
