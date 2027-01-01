import { AfterOrder } from "@/components/home/after-order";
import { Bento } from "@/components/home/bento";
import { TrustedBrands } from "@/components/home/brands";
import { ClaudeConnector } from "@/components/home/claude";
import { CTAFooter } from "@/components/home/cta-footer";
import { Everywhere } from "@/components/home/everywhere";
import { FAQ } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Hub } from "@/components/home/hub";
import { Moving } from "@/components/home/moving";
import { Plan } from "@/components/home/plan";
import { ReadyMade } from "@/components/home/ready-made";
import { Stories } from "@/components/home/stories";
import { Testimonial } from "@/components/home/testimonial";
import { getBrands } from "@/lib/brands";

export default async function Home() {
  const brands = await getBrands();

  return (
    <main className="min-h-screen bg-canvas text-ink">
      <Hero />
      <TrustedBrands brands={brands} />
      <AfterOrder />
      <Everywhere />
      <Bento />
      <Hub />
      <ClaudeConnector />
      <Stories />
      <Testimonial />
      <Moving />
      <ReadyMade />
      <Plan />
      <FAQ />
      <CTAFooter />
    </main>
  );
}
