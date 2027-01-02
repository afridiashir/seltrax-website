import type { Metadata } from "next";
import { DesignsBrowser } from "@/components/designs/browser";
import { CTAFooter } from "@/components/home/cta-footer";
import { getTemplates } from "@/lib/templates-api";

export const metadata: Metadata = {
  title: "Ready-made store designs you can try | Seltrax",
  description:
    "Pick what you sell and see the store designs made for it. Each one has a real demo store you can try, and every design is included in the plan.",
  alternates: { canonical: "/designs" },
};

export default async function DesignsPage() {
  const { templates, categories, failed } = await getTemplates();
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <DesignsBrowser templates={templates} apiCategories={categories} failed={failed} />
      <CTAFooter />
    </main>
  );
}
