import type { Metadata } from "next";
import { PhonePhotos, PhoneSales, PhoneSettings, StorefrontFAQ, StorefrontHero } from "@/components/storefront/sections";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Online stores made for phones | Seltrax",
  description:
    "80% of online buyers in Pakistan shop on a phone. Seltrax stores are made for that screen: photos to swipe, a short order form, cash on delivery and no account.",
  alternates: { canonical: "/mobile-first" },
};

export default function MobileFirstPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <StorefrontHero />
      <PhoneSales />
      <PhoneSettings />
      <PhonePhotos />
      <StorefrontFAQ />
      <CTAFooter />
    </main>
  );
}
