import type { Metadata } from "next";
import { PricingBody, PricingFAQ } from "@/components/pricing/sections";
import { getTemplates } from "@/lib/templates-api";
import { CTAFooter } from "@/components/home/cta-footer";

export const metadata: Metadata = {
  title: "Pricing — from Rs 1,349/month, everything included | Seltrax",
  description:
    "One plan in rupees with every feature: Rs 1,999/month billed monthly, or Rs 1,349/month billed yearly. Store, hosting, designs, COD checkout, courier booking, analytics and unlimited staff — no per-seat fees, no paid apps.",
  alternates: { canonical: "/pricing" },
};

export default async function PricingPage() {
  // Stone Wrist shows another company's watch, so it stays out, as on the homepage.
  const { templates } = await getTemplates();
  const designs = templates.filter((t) => t.slug !== "stone-wrist" && t.previewImages.length > 0).map((t) => t.previewImages[0]);

  return (
    <main className="min-h-screen bg-canvas text-ink">
      <PricingBody designs={designs} />
      <PricingFAQ />
      <CTAFooter />
    </main>
  );
}
