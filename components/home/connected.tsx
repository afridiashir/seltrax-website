"use client"

/* Pieces shared by the connected product pages (cash on delivery, AI). */

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Container, Reveal, SectionBadge, h2Class, leadClass } from "./ui"

export function Heading({ badge, lines, children }: { badge: string; lines: [string, string]; children?: React.ReactNode }) {
    return (
        <Reveal>
            <SectionBadge>{badge}</SectionBadge>
            <h2 className={h2Class}>
                {lines[0]}
                <br />
                {lines[1]}
            </h2>
            {children && <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance text-center")}>{children}</p>}
        </Reveal>
    )
}

export const Stem = () => <span aria-hidden className="mx-auto h-8 w-[2px] bg-ink lg:hidden" />

/* Text that slides when it changes. */
export function Swap({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
    return (
        <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className={cn("block", className)}>
                {children}
            </motion.span>
        </AnimatePresence>
    )
}

export type Tone = "good" | "bad" | "wait"
const tones: Record<Tone, string> = { good: "text-[#0b6b3a]", bad: "text-[#c0362c]", wait: "text-[#a35b00]" }

export function Results({ items }: { items: { icon: React.ElementType; name: string; value: string; note: string; tone: Tone }[] }) {
    return (
        <ul className="grid auto-rows-fr grid-cols-1 gap-2 lg:gap-0">
            {items.map((r) => (
                <li key={r.name} className="lg:py-[6px]">
                    <div className="flex h-full min-h-[112px] items-center gap-4 rounded-[20px] border border-line bg-white px-5 py-4 shadow-key sm:px-6">
                        <r.icon className="h-6 w-6 shrink-0" strokeWidth={1.7} aria-hidden />
                        <div className="min-w-0 flex-1" aria-live="polite">
                            <p className="text-[14px] leading-[19px] text-ink-subtle">{r.name}</p>
                            <Swap id={r.value}>
                                <b className={cn("block text-[19px] font-semibold leading-[26px]", tones[r.tone])}>{r.value}</b>
                                <span className="block text-[14px] leading-[19px] text-ink-subtle">{r.note}</span>
                            </Swap>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export function FAQ({ title, items }: { title: string; items: { q: string; a: string }[] }) {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 lg:pb-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>{title}</h2>
                    <ul className="mt-8 rounded-2xl border border-line bg-white px-5 shadow-card lg:px-7">
                        {items.map((f, i) => {
                            const on = open === i
                            return (
                                <li key={f.q} className={cn(i > 0 && "border-t border-line-soft")}>
                                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-start gap-3 py-4 text-left text-[15px] font-medium transition-colors hover:text-ink-muted">
                                        <span className="flex-1">{f.q}</span>
                                        <span aria-hidden className="mt-0.5 text-[18px] leading-none text-ink-subtle transition-transform" style={{ transform: on ? "rotate(45deg)" : "none" }}>+</span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                                                <p className="pb-5 pr-6 text-[15px] leading-relaxed text-ink-muted">{f.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            )
                        })}
                    </ul>
                </Reveal>
            </section>
        </Container>
    )
}

/* A slider with its value. */
export function Slide({ label, shown, ...input }: { label: string; shown: string } & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label className="block">
            <span className="flex items-baseline justify-between gap-3 text-[15px] leading-[20px]">
                {label} <b className="shrink-0 text-[18px] font-semibold tabular-nums">{shown}</b>
            </span>
            <input type="range" aria-valuetext={shown} className="mt-3 h-6 w-full cursor-pointer accent-[#242424]" {...input} />
        </label>
    )
}

/* Three cards joined in a row: the line fills once a step is done. */
export const stepCard = "flex flex-col lg:min-h-[388px] rounded-[26px] border bg-white p-5 transition-[border-color,box-shadow] duration-300"

export function Join({ on }: { on: boolean }) {
    return (
        <span aria-hidden className="relative mx-auto h-8 w-[2px] self-center overflow-hidden bg-[#cfd2d8] lg:h-[2px] lg:w-full">
            <motion.span initial={false} animate={{ scaleX: on ? 1 : 0, scaleY: on ? 1 : 0 }} transition={{ duration: 0.45 }} className="absolute inset-0 origin-top-left bg-ink" />
        </span>
    )
}

export function Step({ n, title }: { n: number; title: string }) {
    return (
        <h3 className="mb-4 flex items-center gap-2.5 text-[18px] leading-[24px]">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">{n}</span>
            {title}
        </h3>
    )
}
