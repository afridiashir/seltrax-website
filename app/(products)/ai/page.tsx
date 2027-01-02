import type { Metadata } from "next";
import { AIFAQ, AIHero, Connect, Lands, PutBack } from "@/components/ai/sections";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Run your store with AI | Seltrax",
  description:
    "Connect your Seltrax store to Claude and ask in your own words, in English or Urdu. It edits your pages, products, prices and menus, and a copy of your design is saved first.",
  alternates: { canonical: "/ai" },
};

export default function AIPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <AIHero />
      <Lands />
      <PutBack />
      <Connect />
      <AIFAQ />
      <CTAFooter />
    </main>
  );
}
