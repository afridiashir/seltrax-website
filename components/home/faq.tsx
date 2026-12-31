"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ChevronDown, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { DEMO_URL } from "./nav-data"
import { ButtonLink, Container, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const faqs = [
    {
        q: "How much does Seltrax cost?",
        a: "Rs 1,999/month, flat. That covers your storefront, themes, payments, analytics, hosting, and security. No dollar-pegged plans, no app subscriptions, no transaction fee surprises. The price you see is the price you pay.",
    },
    {
        q: "Is Seltrax really faster than Shopify and WooCommerce?",
        a: "Yes. In page-load testing against comparable Shopify and WooCommerce stores, Seltrax loads about 2x faster, because there's no plugin or app bloat weighing the page down.",
    },
    {
        q: "Do I need to know how to code?",
        a: "No. Every theme, section and setting is adjustable from your dashboard. If you can fill in a form, you can design your online store.",
    },
    {
        q: "Do I need hosting or plugins like WooCommerce?",
        a: "No. Hosting, security and updates are included in your flat Rs 1,999/month plan. Nothing extra to install or maintain.",
    },
    {
        q: "Can I move my store from Shopify or WooCommerce?",
        a: "Yes. Your products, customers, orders and existing SEO migrate across to Seltrax with no downtime.",
    },
    {
        q: "How fast can I go live?",
        a: "Most sellers in Pakistan publish their first product and go live the same day they sign up.",
    },
]

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
}

const disc = "grid h-[33px] w-[33px] shrink-0 place-items-center rounded-full bg-white"

export function FAQ() {
    const [open, setOpen] = React.useState<number | null>(null)

    return (
        <section id="faq" className={sectionClass}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_633px] lg:gap-x-12">
                <Reveal>
                    <h2 className={titleClass}>
                        What sellers
                        <br />
                        ask us first.
                    </h2>
                    <p className={cn(leadClass, "mt-5 max-w-[430px]")}>The short answers are here. The long ones are in the help center.</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        <ButtonLink href={DEMO_URL} external>
                            Book a demo
                        </ButtonLink>
                        <ButtonLink href="/help" light>
                            Help center
                        </ButtonLink>
                    </div>
                </Reveal>

                <Reveal delay={0.08} className="space-y-[11px]">
                    {faqs.map((f, i) => {
                        const active = open === i
                        return (
                            <div key={f.q} className="rounded-[20px] bg-sunken">
                                <h3>
                                    <button
                                        type="button"
                                        aria-expanded={active}
                                        aria-controls={`answer-${i}`}
                                        onClick={() => setOpen(active ? null : i)}
                                        className="flex min-h-[70px] w-full items-center justify-between gap-4 rounded-[20px] py-4 pl-[22px] pr-[18px] text-left text-[17px] leading-[23px] lg:text-[18.3px]"
                                    >
                                        {f.q}
                                        <span className={disc}>
                                            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", active && "rotate-180")} />
                                        </span>
                                    </button>
                                </h3>
                                <AnimatePresence initial={false}>
                                    {active && (
                                        <motion.div
                                            id={`answer-${i}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-[22px] pb-6 pr-10 text-[15px] leading-[22px] text-ink-muted">{f.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )
                    })}
                    <Link href="/help" className="group flex min-h-[70px] items-center gap-3 rounded-[20px] bg-sunken pl-[22px] pr-[18px] text-[17px] font-semibold text-ink-subtle transition-colors hover:text-ink lg:text-[18.3px]">
                        <Zap className="h-5 w-5" fill="currentColor" aria-hidden />
                        <span className="flex-1">Find any other answer</span>
                        <span className={disc}>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                    </Link>
                </Reveal>
            </Container>
        </section>
    )
}
