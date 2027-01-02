"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import { ADMIN, Line, rs, series, spot } from "./chart"

/* The admin's Analytics page with sample figures. Totals are worked out from
   the same lines the admin uses, so every number on it agrees. */
const periods = {
    "7 days": { days: 7, seed: 5, gross: 648400, discounts: 21300, returns: 24900, shipping: 38250, fees: 2100, sessions: 4820, views: 3110, carts: 612, checkout: 398, orders: 212, delivered: 171, returning: 25.2 },
    "30 days": { days: 30, seed: 2, gross: 2612000, discounts: 88400, returns: 121500, shipping: 151200, fees: 10250, sessions: 19640, views: 12480, carts: 2490, checkout: 1612, orders: 846, delivered: 702, returning: 24.6 },
    "90 days": { days: 90, seed: 8, gross: 7390000, discounts: 241000, returns: 352000, shipping: 428000, fees: 29750, sessions: 56300, views: 35900, carts: 7080, checkout: 4560, orders: 2402, delivered: 2051, returning: 23.9 },
}
type Period = keyof typeof periods

/* Sample "today", fixed so the page is the same for everyone. */
const END = Date.UTC(2026, 11, 14)
const day = (back: number) => new Date(END - back * 86_400_000).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })

/* A figure and the place on the page it comes from. */
type Source = "gross" | "net" | "orders" | "delivered"

const card = "min-w-0 rounded-[12px] border border-line bg-white"

export function Dashboard() {
    const [period, setPeriod] = React.useState<Period>("30 days")
    const [source, setSource] = React.useState<Source | null>(null)
    const [hover, setHover] = React.useState<number | null>(null)

    const p = periods[period]
    const net = p.gross - p.discounts - p.returns
    const total = net + p.shipping - p.fees
    const values = React.useMemo(() => series(p.days, p.seed, 0.35), [p])
    const sum = values.reduce((a, b) => a + b, 0)
    const at = hover === null ? null : spot(values, hover)

    const figures: { label: string; value: string; note?: string; source?: Source }[] = [
        { label: "Gross sales", value: rs(p.gross), source: "gross" },
        { label: "Net sales", value: rs(net), source: "net" },
        { label: "Total orders", value: p.orders.toLocaleString("en-PK"), source: "orders" },
        { label: "Orders delivered", value: p.delivered.toLocaleString("en-PK"), source: "delivered" },
        { label: "Returning customers", value: `${p.returning}%` },
        { label: "To be confirmed", value: "9", note: "Worth Rs 28,400" },
    ]
    const breakdown: { label: string; amount: number; source?: Source; strong?: boolean }[] = [
        { label: "Gross sales", amount: p.gross, source: "gross" },
        { label: "Discounts", amount: -p.discounts },
        { label: "Returns", amount: -p.returns },
        { label: "Net sales", amount: net, source: "net", strong: true },
        { label: "Shipping charges", amount: p.shipping },
        { label: "Return fees", amount: -p.fees },
    ]
    const funnel: { label: string; count: number; source?: Source }[] = [
        { label: "Sessions", count: p.sessions },
        { label: "Product views", count: p.views },
        { label: "Add to cart", count: p.carts },
        { label: "Checkout", count: p.checkout },
        { label: "Orders placed", count: p.orders, source: "orders" },
        { label: "Delivered", count: p.delivered, source: "delivered" },
    ]
    const lit = (s?: Source) => s !== undefined && s === source

    return (
        <div className="bg-[#f2f3f6] p-3 text-left text-[13px] text-ink sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-[18px] font-semibold leading-[24px]">Analytics</p>
                    <p className="text-ink-subtle">Sales, orders and shoppers over the dates you pick.</p>
                </div>
                <div role="group" aria-label="Dates" className="flex items-center rounded-[10px] border border-line bg-white p-[3px]">
                    <Calendar className="mx-2 hidden h-3.5 w-3.5 text-ink-subtle sm:block" aria-hidden />
                    {(Object.keys(periods) as Period[]).map((name) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={period === name}
                            onClick={() => {
                                setPeriod(name)
                                setHover(null)
                            }}
                            className={cn("h-8 rounded-[7px] px-3 font-medium", period === name ? "bg-ink text-white" : "text-ink-subtle hover:text-ink")}
                        >
                            {name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-6">
                {figures.map((f) => {
                    const inside = (
                        <>
                            <span className="block text-ink-soft">{f.label}</span>
                            <span className="mt-1 block whitespace-nowrap text-[16px] font-semibold leading-[25px] tabular-nums sm:text-[19px] xl:text-[18px]">{f.value}</span>
                            {f.note && <span className="mt-0.5 block text-[11px] leading-[15px] text-ink-subtle">{f.note}</span>}
                        </>
                    )
                    const from = f.source
                    return from ? (
                        <button
                            key={f.label}
                            type="button"
                            aria-pressed={lit(from)}
                            onPointerEnter={(e) => e.pointerType === "mouse" && setSource(from)}
                            onPointerLeave={(e) => e.pointerType === "mouse" && setSource(null)}
                            onClick={() => setSource(from)}
                            className={cn(card, "flex flex-col items-start justify-start px-3.5 py-3 text-left transition-colors", lit(from) && "border-[#5851ea] bg-[#f4f3ff]")}
                        >
                            {inside}
                        </button>
                    ) : (
                        <div key={f.label} className={cn(card, "px-3.5 py-3")}>
                            {inside}
                        </div>
                    )
                })}
            </div>

            <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
                <div className={cn(card, "flex flex-col p-4")}>
                    <p className="font-medium">Total sales over time</p>
                    <p className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-[21px] font-semibold tabular-nums">{rs(total)}</span>
                        <span className="tabular-nums text-ink-subtle">{hover !== null && `${day(p.days - 1 - hover)}: ${rs((values[hover] / sum) * total)}`}</span>
                    </p>
                    <div
                        className="relative mt-4 min-h-[170px] flex-1"
                        onPointerMove={(e) => {
                            const r = e.currentTarget.getBoundingClientRect()
                            setHover(Math.max(0, Math.min(values.length - 1, Math.round(((e.clientX - r.left) / r.width) * (values.length - 1)))))
                        }}
                        onPointerLeave={() => setHover(null)}
                    >
                        <Line values={values} />
                        {at && (
                            <>
                                <span aria-hidden className="absolute bottom-0 top-0 w-px bg-[#5851ea]/30" style={{ left: `${at.x}%` }} />
                                <span aria-hidden className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white" style={{ left: `${at.x}%`, top: `${at.y}%`, background: ADMIN }} />
                            </>
                        )}
                    </div>
                    <p className="mt-2 flex justify-between text-[11px] text-ink-subtle">
                        <span>{day(p.days - 1)}</span>
                        <span>{day(Math.round((p.days - 1) / 2))}</span>
                        <span>{day(0)}</span>
                    </p>
                </div>

                <div className={cn(card, "p-4")}>
                    <p className="font-medium">Sales breakdown</p>
                    <ul className="mt-3 space-y-1.5">
                        {breakdown.map((r) => (
                            <li key={r.label} className={cn("flex justify-between gap-2 rounded-[7px] px-2.5 py-[7px] transition-colors", lit(r.source) ? "bg-[#5851ea] text-white" : "bg-surface", r.strong && "font-semibold")}>
                                <span className={cn(!r.strong && !lit(r.source) && "text-ink-subtle")}>{r.label}</span>
                                <span className={cn("tabular-nums", r.amount < 0 && "text-[#c0362c]")}>{rs(r.amount)}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-2 flex justify-between gap-2 border-t border-line px-2.5 pt-2.5 text-[15px] font-semibold">
                        Total sales <span className="tabular-nums text-[#5851ea]">{rs(total)}</span>
                    </p>
                </div>

                <div className={cn(card, "p-4")}>
                    <p className="font-medium">Conversion funnel</p>
                    <p className="text-[12px] text-ink-subtle">{Math.round((p.delivered / p.orders) * 100)}% delivery rate</p>
                    <ul className="mt-3 space-y-2">
                        {funnel.map((f) => (
                            <li key={f.label} className={cn("-mx-1.5 rounded-[7px] px-1.5 py-[3px] transition-colors", lit(f.source) && "bg-[#f4f3ff]")}>
                                <span className="flex justify-between">
                                    <span className={lit(f.source) ? "font-medium" : "text-ink-subtle"}>{f.label}</span>
                                    <span className="font-semibold tabular-nums">{f.count.toLocaleString("en-PK")}</span>
                                </span>
                                <span className="mt-1 block h-[7px] overflow-hidden rounded-full bg-sunken">
                                    <motion.span
                                        className="block h-full rounded-full"
                                        initial={false}
                                        animate={{ width: `${Math.max(2, (f.count / p.sessions) * 100)}%` }}
                                        transition={{ duration: 0.5 }}
                                        style={{ background: f.label === "Delivered" ? "#0F9D58" : ADMIN }}
                                    />
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
