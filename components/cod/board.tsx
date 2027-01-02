"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Banknote, Inbox, Package, PackageCheck, RotateCcw, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import { rs } from "@/components/analytics/chart"
import { BrowserWindow } from "@/components/home/browser-window"

/* The admin's orders list with sample orders that can be moved along. The
   stages are its own tabs; "Paid" is its payment filter. */
const stages = [
    { name: "New", icon: Inbox },
    { name: "To ship", icon: Package },
    { name: "On the way", icon: Truck },
    { name: "Delivered", icon: PackageCheck },
    { name: "Paid", icon: Banknote },
] as const
const PAID = stages.length - 1

type Order = { no: string; name: string; place: string; item: string; total: number; nth: string; stage: number; track?: string }

const start: Order[] = [
    { no: "#1042", name: "Hina Raza", place: "Gulberg, Lahore", item: "Handwoven shawl", total: 4999, nth: "First order", stage: 0, track: "779 4120 8365" },
    { no: "#1041", name: "Usman Tariq", place: "Clifton, Karachi", item: "Embroidered kurta", total: 4450, nth: "3rd order", stage: 0, track: "779 4120 8366" },
    { no: "#1040", name: "Maryam Shah", place: "Cantt, Multan", item: "Rose lawn kurta", total: 2950, nth: "First order", stage: 1, track: "779 4120 8367" },
    { no: "#1037", name: "Ali Haider", place: "Model Town, Sialkot", item: "Maroon festive kurta", total: 5200, nth: "2nd order", stage: 2, track: "779 4120 8290" },
    { no: "#1035", name: "Nida Farooq", place: "Jinnah Town, Quetta", item: "Sage cotton kurta", total: 3100, nth: "First order", stage: 2, track: "779 4120 8284" },
    { no: "#1031", name: "Saima Noor", place: "Hayatabad, Peshawar", item: "Handwoven shawl", total: 4999, nth: "4th order", stage: 3, track: "779 4120 8177" },
]

const acts: { button?: string; note: string }[] = [
    { button: "Confirm Order", note: "Message or call first. Confirm it when they say yes." },
    { button: "Book with TCS", note: "The address and the cash to collect are already filled in." },
    { button: "Mark as Delivered", note: "Booked through Seltrax? This one happens by itself." },
    { button: "Mark as paid", note: "Press it when the courier's payment reaches you." },
    { note: "Order closed, and the cash is yours." },
]

export function Board() {
    const [orders, setOrders] = React.useState(start)
    const [no, setNo] = React.useState(start[0].no)
    const [tab, setTab] = React.useState(0)

    const order = orders.find((o) => o.no === no)!
    const shown = orders.filter((o) => o.stage === tab)
    const collect = orders.filter((o) => o.stage < PAID).reduce((sum, o) => sum + o.total, 0)
    const act = acts[order.stage]

    const open = (stage: number) => {
        setTab(stage)
        const first = orders.find((o) => o.stage === stage)
        if (first) setNo(first.no)
    }
    const move = () => {
        setOrders((list) => list.map((o) => (o.no === no ? { ...o, stage: o.stage + 1 } : o)))
        setTab(order.stage + 1)
    }
    const reset = () => {
        setOrders(start)
        setNo(start[0].no)
        setTab(0)
    }

    return (
        <div>
            {/* The five stages, joined. The line fills up to where the order is. */}
            <div role="group" aria-label="Stages of an order" className="relative mx-auto grid max-w-[900px] grid-cols-5">
                <span aria-hidden className="absolute left-[10%] right-[10%] top-[23px] h-[2px] bg-line">
                    <span className="block h-full origin-left bg-ink transition-transform duration-500" style={{ transform: `scaleX(${order.stage / PAID})` }} />
                </span>
                {stages.map((s, i) => {
                    const count = orders.filter((o) => o.stage === i).length
                    const reached = i <= order.stage
                    return (
                        <button key={s.name} type="button" aria-pressed={i === tab} onClick={() => open(i)} className="group relative flex flex-col items-center gap-2">
                            <span className={cn("relative grid h-12 w-12 place-items-center rounded-[15px] border ring-[6px] ring-canvas transition-colors duration-300", reached ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-subtle group-hover:border-[#a9adb6]")}>
                                <s.icon className="h-5 w-5" aria-hidden />
                                <span className="absolute -right-2 -top-2 grid h-[22px] min-w-[22px] place-items-center rounded-full border border-line bg-white px-1 text-[12px] font-semibold tabular-nums text-ink">{count}</span>
                            </span>
                            <span className={cn("whitespace-nowrap rounded-full px-1.5 text-[12px] leading-[22px] sm:px-3 sm:text-[15px] sm:leading-[26px]", i === tab ? "bg-sunken font-semibold" : "text-ink-subtle")}>{s.name}</span>
                        </button>
                    )
                })}
            </div>

            <BrowserWindow title="Orders - Seltrax" address="admin.seltrax.com/orders" className="mt-7 lg:mt-9">
                <div className="grid grid-cols-1 bg-[#f6f6f8] text-left text-[13px] text-ink md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                    <div className="flex flex-col border-line bg-white max-md:border-b md:border-r">
                        <p className="flex items-center justify-between border-b border-line px-4 py-3.5">
                            <b className="text-[16px] font-semibold">{stages[tab].name}</b>
                            <span className="text-ink-subtle">
                                {shown.length} {shown.length === 1 ? "order" : "orders"}
                            </span>
                        </p>
                        <ul className="min-h-[124px] flex-1 md:min-h-[276px]">
                            <AnimatePresence mode="popLayout" initial={false}>
                                {shown.map((o) => (
                                    <motion.li key={o.no} layout initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14 }} transition={{ duration: 0.25 }}>
                                        <button type="button" aria-pressed={o.no === no} onClick={() => setNo(o.no)} className={cn("flex w-full items-center gap-3 border-b border-line-soft px-4 py-3 text-left transition-colors", o.no === no ? "bg-[#f4f3ff]" : "hover:bg-surface")}>
                                            <span className="min-w-0 flex-1">
                                                <b className="block truncate text-[14px] font-semibold leading-[19px]">{o.name}</b>
                                                <span className="block truncate text-ink-subtle">
                                                    {o.no}, {o.place.split(", ")[1]}
                                                </span>
                                            </span>
                                            <span className="font-semibold tabular-nums">{rs(o.total)}</span>
                                        </button>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                            {shown.length === 0 && <li className="px-4 py-9 text-center text-ink-subtle">Nothing here right now</li>}
                        </ul>
                        <p className="border-t border-line bg-surface px-4 py-3 text-ink-subtle" aria-live="polite">
                            <b className="font-semibold tabular-nums text-[#a35b00]">{rs(collect)}</b> still to collect
                        </p>
                    </div>

                    <div className="flex flex-col p-4 sm:p-5">
                        <div key={order.no} className="motion-safe:animate-[card-in_0.25s_ease-out]">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-[19px] font-semibold leading-[25px]">Order {order.no}</p>
                                    <p className="text-ink-subtle">
                                        {order.name} · {order.nth}
                                    </p>
                                </div>
                                <span className={cn("rounded-[7px] px-2.5 py-1 text-[12px] font-semibold", order.stage === PAID ? "bg-[#e7f6ec] text-[#0b6b3a]" : "bg-[#fff4dc] text-[#8a5300]")}>{order.stage === PAID ? "Paid" : "Cash on delivery"}</span>
                            </div>
                            <dl className="mt-4 overflow-hidden rounded-[11px] border border-line bg-white">
                                {[
                                    ["Item", order.item],
                                    ["Deliver to", order.place],
                                    ["Tracking", order.stage > 1 ? `TCS ${order.track}` : "Not booked"],
                                    ["Cash to collect", order.stage === PAID ? "Received" : rs(order.total)],
                                ].map(([l, v]) => (
                                    <div key={l} className="flex justify-between gap-4 border-b border-line-soft px-3.5 py-2.5 last:border-b-0">
                                        <dt className="shrink-0 text-ink-subtle">{l}</dt>
                                        <dd className="truncate font-medium tabular-nums">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="mt-auto pt-5">
                            <p className="mb-2.5 min-h-[18px] text-ink-subtle">{act.note}</p>
                            {act.button ? (
                                <button type="button" onClick={move} className="h-11 w-full rounded-[10px] bg-[#5851ea] text-[14px] font-semibold text-white transition-colors hover:bg-[#4a43d6]">
                                    {act.button}
                                </button>
                            ) : (
                                <button type="button" onClick={reset} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-line bg-white text-[14px] font-semibold hover:bg-surface">
                                    <RotateCcw className="h-4 w-4" aria-hidden /> Start again
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </BrowserWindow>
            <p className="mt-4 text-balance text-center text-[13px] text-ink-subtle">
                Sample orders. {order.stage === PAID ? "Pick another stage to see what's in it." : `Press the button and take ${order.no} all the way.`}
            </p>
        </div>
    )
}
