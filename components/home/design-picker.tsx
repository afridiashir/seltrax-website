"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ArrowRight, Gem, LayoutGrid, Shirt, SprayCan, Tag, Watch, Zap, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { ButtonLink } from "./ui"

export type Pick = { category: string; slug: string; name: string; image: string; demoUrl: string | null }

const icons: Record<string, LucideIcon> = { Watches: Watch, Fragrances: SprayCan, Jewelry: Gem, Fashion: Shirt }

const SECONDS = 4

/* What you sell, joined by a line to a design for it, joined to your store.
   It moves through the categories by itself until the visitor takes over. */
export function DesignPicker({ picks }: { picks: Pick[] }) {
    const [active, setActive] = React.useState(0)
    const [touched, setTouched] = React.useState(false)
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.4 })
    const still = useReducedMotion()
    const pick = picks[active]

    React.useEffect(() => {
        if (touched || still || !inView || picks.length < 2) return
        const timer = window.setInterval(() => setActive((i) => (i + 1) % picks.length), SECONDS * 1000)
        return () => window.clearInterval(timer)
    }, [touched, still, inView, picks.length])

    const stop = () => setTouched(true)
    /* One row per category, 100 units tall, all running into the middle of the picture. */
    const curve = (i: number) => `M0 ${i * 100 + 50}C55 ${i * 100 + 50} 45 ${picks.length * 50} 100 ${picks.length * 50}`

    return (
        <div ref={ref} onPointerEnter={stop} onFocus={stop} className="relative w-full max-w-[1080px] rounded-[26px] bg-white p-4 sm:p-7">
            <h3 className="text-[20px] leading-tight sm:text-[24px]">What do you sell?</h3>

            <div className="mt-4 grid grid-cols-1 lg:mt-5 lg:grid-cols-[176px_74px_minmax(0,1fr)] xl:grid-cols-[212px_92px_minmax(0,1fr)]">
                <div role="group" aria-label="What do you sell?" className="grid auto-cols-fr grid-flow-col lg:auto-rows-fr lg:grid-flow-row">
                    {picks.map((p, i) => {
                        const Icon = icons[p.category] ?? Tag
                        const on = i === active
                        return (
                            <div key={p.slug} className="flex items-center px-[2px] lg:px-0">
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => {
                                        stop()
                                        setActive(i)
                                    }}
                                    className={cn(
                                        "flex w-full flex-col items-center gap-1.5 rounded-[15px] border pb-2 pt-2.5 text-[10px] transition-colors duration-300 min-[400px]:text-[11px] sm:text-[14px] lg:flex-row lg:gap-3 lg:p-2.5 lg:text-[15px]",
                                        on ? "border-ink font-medium shadow-key lg:font-semibold" : "border-line text-ink-subtle hover:border-line-strong hover:text-ink",
                                    )}
                                >
                                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-[10px] transition-colors duration-300 sm:h-10 sm:w-10", on ? "bg-ink text-white" : "bg-sunken")}>
                                        <Icon className="h-[18px] w-[18px]" />
                                    </span>
                                    {p.category}
                                </button>
                            </div>
                        )
                    })}
                </div>

                {/* Small screens: the categories sit in a row, so the line drops from the chosen one. */}
                <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="h-8 w-full stroke-ink lg:hidden">
                    <path
                        className="transition-[d] duration-500"
                        d={`M${((active + 0.5) / picks.length) * 100} 0C${((active + 0.5) / picks.length) * 100} 60 50 40 50 100`}
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
                <div aria-hidden className="relative hidden lg:block">
                    <Lines count={picks.length} className="stroke-line-strong">
                        {picks.map((p, i) => (
                            <path key={p.slug} d={curve(i)} strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
                        ))}
                    </Lines>
                    <motion.div
                        key={active}
                        className="absolute inset-0"
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 0.45, ease: "easeInOut" }}
                    >
                        <Lines count={picks.length} className="stroke-ink">
                            <path d={curve(active)} strokeWidth="2" vectorEffect="non-scaling-stroke" />
                        </Lines>
                    </motion.div>
                </div>

                <div className="relative aspect-video overflow-hidden rounded-[18px] border border-ink bg-sunken">
                    {picks.map((p, i) => (
                        <Image
                            key={p.slug}
                            src={p.image}
                            alt={i === active ? `${p.name}, a store design for ${p.category.toLowerCase()}, on a computer and a phone` : ""}
                            aria-hidden={i !== active}
                            fill
                            sizes="(min-width: 1024px) 720px, 92vw"
                            className={cn("object-cover transition duration-500 ease-out", i === active ? "opacity-100" : "scale-[1.03] opacity-0")}
                        />
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:gap-[74px] xl:gap-[92px]">
                <Link
                    href="/designs"
                    className="group order-last flex items-center gap-3 rounded-[15px] border border-line p-2.5 text-[14px] font-medium transition-colors hover:border-line-strong hover:bg-surface lg:order-first lg:mt-6 lg:w-[176px] lg:shrink-0 lg:self-center lg:text-[15px] xl:w-[212px]"
                >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-sunken">
                        <LayoutGrid className="h-[18px] w-[18px]" />
                    </span>
                    More designs
                    <ArrowRight className="ml-auto mr-1 h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 lg:max-xl:hidden" />
                </Link>
                <div className="min-w-0 flex-1">
                    <span aria-hidden className="mx-auto block h-5 w-[1.5px] bg-ink lg:h-6" />
                    <div className="flex flex-col gap-4 rounded-[18px] border border-line p-3.5 shadow-key sm:flex-row sm:items-center sm:p-4">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-[#292929]">
                                <Zap className="h-5 w-5" color="#fff" fill="#fff" />
                            </span>
                            <span className="min-w-0 leading-[20px]">
                                <span className="block truncate text-[15px] font-semibold">yourstore.seltrax.com</span>
                                <span className="block text-[13px] text-ink-subtle">{pick.name} with your products</span>
                            </span>
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-2">
                            <ButtonLink href={`/designs/${pick.slug}`}>See this design</ButtonLink>
                            {pick.demoUrl && (
                                <ButtonLink href={pick.demoUrl} external light>
                                    Open the demo
                                </ButtonLink>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Lines({ count, className, children }: { count: number; className: string; children: React.ReactNode }) {
    return (
        <svg viewBox={`0 0 100 ${count * 100}`} preserveAspectRatio="none" fill="none" className={cn("absolute inset-0 h-full w-full", className)}>
            {children}
        </svg>
    )
}
