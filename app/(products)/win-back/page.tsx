import type { Metadata } from "next";
import { CTAFooter } from "@/components/home/cta-footer";
import { FromPhone, Saved, WinBackFAQ, WinBackHero, Worth } from "@/components/win-back/sections";

export const metadata: Metadata = {
  title: "Win back lost orders on WhatsApp | Seltrax",
  description:
    "See who left at checkout and what was in the cart, then send them a WhatsApp message with a link that puts the cart and their details back. Included in Seltrax.",
  alternates: { canonical: "/win-back" },
};

export default function WinBackPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <WinBackHero />
      <Saved />
      <FromPhone />
      <Worth />
      <WinBackFAQ />
      <CTAFooter />
    </main>
  );
}
