"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { customers } from "./customers"
import { ButtonLink, Container, Photo, Reveal, sectionClass, titleClass } from "./ui"

export function Stories() {
    const [open, setOpen] = React.useState<number | null>(0)

    return (
        <section className={sectionClass}>
            <Container>
                <Reveal>
                    <h2 className={titleClass}>
                        Trusted by sellers
                        <br />
                        with orders to ship.
                    </h2>
                    <ButtonLink href="#reviews" light className="mt-5">
                        Read their reviews
                    </ButtonLink>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 space-y-[11px] lg:mt-[50px]">
                    {customers.map((c, i) => {
                        const active = open === i
                        return (
                            <div key={c.store} className={cn("rounded-[20px] border-[3px] bg-sunken transition-colors", active ? "border-[#d7dade]" : "border-transparent")}>
                                <h3>
                                    <button
                                        type="button"
                                        aria-expanded={active}
                                        aria-controls={`story-${i}`}
                                        onClick={() => setOpen(active ? null : i)}
                                        className="flex w-full items-center gap-4 rounded-[17px] p-[11px] text-left lg:gap-[18px]"
                                    >
                                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-white p-1.5">
                                            <Image src={c.logo.src} alt="" width={c.logo.width} height={c.logo.height} sizes="64px" className="h-full w-full object-contain" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-[12px] font-normal leading-[16px] text-ink-subtle">{c.store}</span>
                                            <span className="block text-balance text-[17px] leading-[22px] lg:text-[22px] lg:leading-[28px]">{c.headline}</span>
                                        </span>
                                        <span className="grid h-[33px] w-[33px] shrink-0 place-items-center rounded-full bg-white">
                                            <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", active && "rotate-180")} />
                                        </span>
                                    </button>
                                </h3>
                                <AnimatePresence initial={false}>
                                    {active && (
                                        <motion.div
                                            id={`story-${i}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="relative mx-[11px] flex h-[400px] flex-col justify-end overflow-hidden rounded-[16px] p-[15px] lg:h-[502px]">
                                                <Photo src={c.photo} sizes="(min-width: 1242px) 1150px, 100vw" />
                                                <span className="absolute left-1/2 top-[40%] grid h-[150px] w-[230px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[20px] bg-white p-6 sm:h-[196px] sm:w-[300px] lg:top-[46%]">
                                                    <Image src={c.logo.src} alt={c.store} width={c.logo.width} height={c.logo.height} sizes="260px" className="max-h-full w-auto object-contain" />
                                                </span>
                                                <div className="relative flex flex-wrap items-center gap-[7px]">
                                                    {c.facts.map(([big, small]) => (
                                                        <span key={big} className="flex min-h-[33px] items-baseline gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] leading-[20px] text-ink-subtle">
                                                            <b className="text-[15px] font-semibold text-ink">{big}</b> {small}
                                                        </span>
                                                    ))}
                                                    <ButtonLink href={c.link.href} light className="sm:ml-auto">
                                                        {c.link.label}
                                                    </ButtonLink>
                                                </div>
                                            </div>
                                            <p className="px-[15px] pb-3.5 pt-3 text-[13px] text-ink-subtle">
                                                <span className="font-semibold text-ink">Runs on</span> {c.uses}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )
                    })}
                </Reveal>
            </Container>
        </section>
    )
}
