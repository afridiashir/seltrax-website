"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { ArrowLeft, Check, ChevronRight, CircleCheck, Copy, Ellipsis, Link2, Mail, MapPin, MessageCircle, Package, Phone, Plus, Search, Truck, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Chip, Square } from "@/components/home/app-demo"
import { AppScreen, OrderPage, StatusBar, Timeline, arrive } from "@/components/home/app-screens"
import { kurtas } from "@/components/home/demo-data"
import { KurtaArt } from "@/components/home/product-art"
import { LiveMap } from "@/components/analytics/live-map"

/* More screens of the mobile app, with the homepage demo's sample shop. Layout,
   words, colours and sizes are the app's own (apps/mobile/src/screens: inventory,
   customers, checkouts, coupons, analytics, orders/orderSheets). */
const BLUE = "#2B7FFF"
const GREEN = "#10B981"
const AMBER = "#D97706"
const muted = "text-[#737373]"
const sheet = "rounded-[16px] border border-black/[0.08] bg-white"

function Page({ title, sub, action, children }: { title: string; sub?: string; action?: ReactNode; children: ReactNode }) {
    return (
        <AppScreen className="bg-[#f5f5f7]">
            <StatusBar time="10:24" />
            <div className="flex shrink-0 items-center gap-3 px-4 pb-3 pt-2">
                <Square>
                    <ArrowLeft className="h-4 w-4" />
                </Square>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-[18px] font-bold leading-[24px]">{title}</span>
                    {sub && <span className={cn("block text-[11px] font-semibold leading-[15px]", muted)}>{sub}</span>}
                </span>
                {action}
            </div>
            {children}
            <span className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-black/60" />
        </AppScreen>
    )
}

function SearchBox({ children }: { children: string }) {
    return (
        <p className="mx-4 mb-3 flex h-[44px] shrink-0 items-center gap-2 rounded-[12px] border border-black/[0.08] bg-white px-3 text-[#a3a3a3]">
            <Search className={cn("h-[15px] w-[15px]", muted)} /> {children}
        </p>
    )
}

function Pill({ color, children }: { color: string; children: ReactNode }) {
    return (
        <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold leading-[15px]" style={{ color, background: `${color}1F` }}>
            {children}
        </span>
    )
}

function Tile({ label, value, color, bg, on, onClick }: { label: string; value: string; color: string; bg: string; on?: boolean; onClick?: () => void }) {
    const inside = (
        <>
            <span className="block truncate text-[11px] font-bold leading-[15px]" style={{ color }}>{label}</span>
            <span className="mt-0.5 block text-[18px] font-bold leading-[24px]">{value}</span>
        </>
    )
    const box = "min-w-0 flex-1 rounded-[16px] px-3 py-2.5 text-left"
    if (!onClick) return <span className={box} style={{ background: bg }}>{inside}</span>
    return (
        <button type="button" aria-pressed={on} onClick={onClick} className={box} style={{ background: bg, boxShadow: on ? `inset 0 0 0 1.5px ${color}` : undefined }}>
            {inside}
        </button>
    )
}

/* ---- Live View ------------------------------------------------------------ */

export function LiveScreen() {
    return (
        <Page title="Live View" sub="What's happening right now" action={<span className="flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 py-1.5 text-[12px] font-bold"><span className="h-2 w-2 rounded-full bg-[#10B981]" /> Live</span>}>
            <div className={cn(sheet, "mx-4 flex items-end justify-between p-4")}>
                <span>
                    <span className={cn("block text-[12px] font-bold", muted)}>Visitors right now</span>
                    <span className="block text-[40px] font-bold leading-[46px]">27</span>
                </span>
                <span className={cn("text-[12px] font-semibold", muted)}>1,284 today</span>
            </div>
            <div className="mx-4 mt-2.5 flex gap-2">
                <Tile label="Sales today" value="Rs 68,000" color="#059669" bg="#DDF6EA" />
                <Tile label="Orders today" value="25" color={BLUE} bg="#E3EEFF" />
            </div>
            <div className={cn(sheet, "mx-4 mt-2.5 p-4")}>
                <p className="flex items-center justify-between text-[15px] font-bold">
                    Where shoppers are <span className={cn("text-[11px] font-semibold", muted)}>6 cities</span>
                </p>
                <div className="mt-2 h-[196px]">
                    <LiveMap className="mx-auto" />
                </div>
                <p className={cn("mt-1 text-center text-[10px] leading-[14px]", muted)}>Jammu &amp; Kashmir: disputed territory, final status yet to be decided.</p>
            </div>
            <div className={cn(sheet, "mx-4 mt-2.5 p-4")}>
                <p className="text-[15px] font-bold">Live activity</p>
                <p className="mt-2 text-[13px] leading-[19px]"><b className="font-bold">Someone in Lahore</b> added to cart <b className="font-bold">Handwoven shawl</b></p>
            </div>
        </Page>
    )
}

/* ---- Inventory ------------------------------------------------------------ */

const stockFilters = ["All", "In stock", "Low stock", "Out of stock"] as const
const stateOf = (n: number) => (n === 0 ? "Out of stock" : n <= 5 ? "Low stock" : "In stock")
const tone = { "In stock": "#1B1B1B", "Low stock": AMBER, "Out of stock": "#DC2626" }

const rows = [
    { name: "Handwoven shawl", option: "Maroon", stock: 3, art: <Image src="/photos/shawl.jpg" alt="" width={44} height={44} sizes="44px" className="h-full w-full object-cover" /> },
    ...kurtas.map((k, i) => ({ name: k.name, option: "M", stock: [14, 0, 22, 5][i] ?? 9, art: <KurtaArt tone={k.tone} className="h-[86%] w-[86%]" /> })),
]

export function InventoryScreen() {
    const [filter, setFilter] = useState<(typeof stockFilters)[number]>("All")
    const count = (s: string) => rows.filter((r) => stateOf(r.stock) === s).length
    return (
        <Page
            title="Inventory"
            sub={`${rows.length} variants`}
            action={
                <span className="flex h-9 items-center gap-1.5 rounded-[12px] border border-black/[0.08] bg-white px-3 text-[12px] font-bold">
                    <MapPin className={cn("h-3.5 w-3.5", muted)} /> Lahore shop
                </span>
            }
        >
            <div className="mx-4 mb-3 flex shrink-0 gap-2">
                <Tile label="Units" value={String(rows.reduce((n, r) => n + r.stock, 0))} color={BLUE} bg="#E3EEFF" />
                <Tile label="Low (≤ 5)" value={String(count("Low stock"))} color={AMBER} bg="#FFF1DB" />
                <Tile label="Out of stock" value={String(count("Out of stock"))} color="#DC2626" bg="#FDECEC" />
            </div>
            <SearchBox>Search by product, SKU or barcode</SearchBox>
            <div className="mb-3 flex shrink-0 gap-2 overflow-x-auto px-4 [scrollbar-width:none]">
                {stockFilters.map((f) => (
                    <Chip key={f} active={f === filter} onClick={() => setFilter(f)}>{f}</Chip>
                ))}
            </div>
            <div className={cn(sheet, "mx-4")}>
                {rows.filter((r) => filter === "All" || stateOf(r.stock) === filter).map((r) => {
                    const state = stateOf(r.stock)
                    return (
                        <div key={r.name} className="flex items-center gap-3 border-t border-black/[0.06] px-3.5 py-3 first:border-t-0">
                            <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#f3f4f6]">{r.art}</span>
                            <span className="min-w-0 flex-1">
                                <span className="block truncate font-bold">{r.name}</span>
                                <span className={cn("block text-[12px] leading-[16px]", muted)}>{r.option}</span>
                            </span>
                            <span className="flex flex-col items-end gap-[3px] text-[16px] font-bold" style={{ color: tone[state] }}>
                                {r.stock}
                                {state !== "In stock" && <Pill color={tone[state]}>{state}</Pill>}
                            </span>
                        </div>
                    )
                })}
            </div>
        </Page>
    )
}

/* ---- Customer ------------------------------------------------------------- */

export function CustomerScreen() {
    const actions = [
        { label: "Call", icon: Phone, color: BLUE },
        { label: "WhatsApp", icon: MessageCircle, color: "#1DA851" },
        { label: "Email", icon: Mail, color: "#8B5CF6" },
    ]
    return (
        <Page title="Hina Raza">
            <div className={cn(sheet, "mx-4 flex flex-col items-center px-5 py-5")}>
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#EC4899]/10 text-[20px] font-bold text-[#DB2777]">HR</span>
                <span className="mt-2.5 text-[18px] font-bold leading-[24px]">Hina Raza</span>
                <span className={cn("text-[12px] leading-[16px]", muted)}>Customer since 4 Mar 2026</span>
                <span className="mt-4 flex gap-2.5">
                    {actions.map(({ label, icon: Icon, color }) => (
                        <span key={label} className="flex w-[84px] flex-col items-center gap-1 rounded-[12px] py-2.5 text-[12px] font-bold leading-[16px]" style={{ color, background: `${color}14` }}>
                            <Icon className="h-[18px] w-[18px]" /> {label}
                        </span>
                    ))}
                </span>
            </div>
            <div className="mx-4 mt-3 flex gap-3">
                {[["Orders", "5"], ["Amount spent", "Rs 24,300"]].map(([l, v]) => (
                    <span key={l} className={cn(sheet, "flex-1 p-4")}>
                        <span className={cn("block text-[12px] font-semibold leading-[16px]", muted)}>{l}</span>
                        <span className="mt-1 block text-[20px] font-bold leading-[26px]">{v}</span>
                    </span>
                ))}
            </div>
            <div className={cn(sheet, "mx-4 mt-3")}>
                {[[Phone, "Phone", "0300 1234567"], [MapPin, "Address", "House 12, Street 4, Gulberg, Lahore"]].map(([I, l, v]) => {
                    const Icon = I as typeof Phone
                    return (
                        <span key={l as string} className="flex gap-3 border-t border-black/[0.06] px-4 py-3 first:border-t-0">
                            <Icon className={cn("mt-0.5 h-4 w-4", muted)} />
                            <span>
                                <span className={cn("block text-[12px] leading-[16px]", muted)}>{l as string}</span>
                                <span className="font-semibold">{v as string}</span>
                            </span>
                        </span>
                    )
                })}
            </div>
            <p className={cn("mb-2 mt-4 px-5 text-[12px] font-bold uppercase tracking-[1px]", muted)}>Latest orders</p>
            <div className={cn(sheet, "mx-4")}>
                {([["#1042", "Confirmed", "#3B82F6", "12 Dec 2026", "Rs 4,999"], ["#0967", "Delivered", GREEN, "21 Oct 2026", "Rs 6,450"]] as const).map(([no, s, c, d, t]) => (
                    <span key={no} className="flex items-center gap-2 border-t border-black/[0.06] px-4 py-3 first:border-t-0">
                        <span className="flex-1">
                            <span className="flex items-center gap-2 font-bold">{no} <Pill color={c}>{s}</Pill></span>
                            <span className={cn("block text-[12px] leading-[16px]", muted)}>{d}</span>
                        </span>
                        <b className="font-bold">{t}</b>
                        <ChevronRight className={cn("h-4 w-4", muted)} />
                    </span>
                ))}
            </div>
        </Page>
    )
}

/* ---- Abandoned checkouts -------------------------------------------------- */

const checkouts = {
    abandoned: [
        { name: "Bilal Ahmed", ago: "1h ago", info: "1 item · Rs 4,999 · Karachi" },
        { name: "Sana Malik", ago: "3h ago", info: "2 items · Rs 6,450 · Multan", opened: "Opened link 20m ago" },
        { name: "Usman Tariq", ago: "5h ago", info: "1 item · Rs 3,350 · Lahore" },
        { name: "Ayesha Khan", ago: "1d ago", info: "3 items · Rs 9,980 · Peshawar" },
    ],
    recovered: [
        { name: "Zara Siddiqui", ago: "2h ago", info: "1 item · Rs 4,999 · Lahore", order: "Ordered · #1040" },
        { name: "Hamza Ali", ago: "1d ago", info: "2 items · Rs 7,200 · Quetta", order: "Ordered · #1031" },
    ],
} satisfies Record<string, { name: string; ago: string; info: string; opened?: string; order?: string }[]>

export function CheckoutsScreen() {
    const [tab, setTab] = useState<keyof typeof checkouts>("abandoned")
    const list: { name: string; ago: string; info: string; opened?: string; order?: string }[] = checkouts[tab]
    return (
        <Page title="Abandoned checkouts" sub="Left without ordering for over an hour">
            <div className="mx-4 mb-3 flex shrink-0 gap-2">
                <Tile label="Abandoned" value="4" color={AMBER} bg="#FFF1DB" on={tab === "abandoned"} onClick={() => setTab("abandoned")} />
                <Tile label="Recovered" value="2" color="#059669" bg="#DDF6EA" on={tab === "recovered"} onClick={() => setTab("recovered")} />
            </div>
            <SearchBox>Search name, phone or email</SearchBox>
            <div className={cn(sheet, "mx-4")}>
                {list.map((c) => (
                    <div key={c.name} className="flex items-center gap-3 border-t border-black/[0.06] px-3.5 py-3 first:border-t-0">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2B7FFF]/10 text-[13px] font-bold text-[#2B7FFF]">{c.name.split(" ").map((w) => w[0]).join("")}</span>
                        <span className="min-w-0 flex-1">
                            <span className="flex justify-between gap-2 font-bold">
                                {c.name} <span className={cn("text-[11px] font-semibold", muted)}>{c.ago}</span>
                            </span>
                            <span className={cn("block truncate text-[12px] leading-[16px]", muted)}>{c.info}</span>
                            {c.opened && <span className="mt-1.5 block"><Pill color={BLUE}><Link2 className="h-2.5 w-2.5" /> {c.opened}</Pill></span>}
                            {c.order && <span className="mt-1.5 block"><Pill color={GREEN}>{c.order}</Pill></span>}
                        </span>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#25D366]/10 text-[#1DA851]">
                            <MessageCircle className="h-[17px] w-[17px]" />
                        </span>
                    </div>
                ))}
            </div>
        </Page>
    )
}

/* ---- Coupons -------------------------------------------------------------- */

const coupons = [
    { big: "10%", small: "off", name: "WINTER10", about: "Whole order", used: "131 used", color: BLUE },
    { big: "Free", small: "shipping", name: "Over Rs 3,000", about: "Automatic", used: "88 used", color: "#059669", auto: true },
    { big: "500", small: "Rs off", name: "EID500", about: "Orders over Rs 4,000", used: "40 of 100 used", color: "#7C3AED" },
    { big: "20%", small: "off", name: "KURTA20", about: "Kurtas collection", used: "Starts 20 Dec", color: AMBER },
]

export function CouponsScreen() {
    return (
        <Page
            title="Coupons"
            sub="4 discounts"
            action={
                <span className="flex h-9 items-center gap-1.5 rounded-[12px] bg-[#2B7FFF] px-3.5 text-[13px] font-bold text-white">
                    <Plus className="h-[15px] w-[15px]" /> New
                </span>
            }
        >
            <SearchBox>Search code or name</SearchBox>
            <div className="space-y-3 px-4">
                {coupons.map((c) => (
                    <div key={c.name} className="relative flex h-[96px] overflow-hidden rounded-[18px] border border-black/[0.08] bg-white">
                        <span className="flex w-[92px] shrink-0 flex-col items-center justify-center text-white" style={{ background: c.color }}>
                            <b className="text-[22px] font-bold leading-[26px]">{c.big}</b>
                            <span className="text-[11px] font-bold leading-[14px]">{c.small}</span>
                        </span>
                        <span className="absolute left-[84px] top-[-9px] h-4 w-4 rounded-full border border-black/[0.08] bg-[#f5f5f7]" />
                        <span className="absolute bottom-[-9px] left-[84px] h-4 w-4 rounded-full border border-black/[0.08] bg-[#f5f5f7]" />
                        <span className="flex min-w-0 flex-1 flex-col justify-center border-l border-dashed border-black/20 px-4">
                            <b className="truncate text-[15px] font-bold">{c.name}</b>
                            <span className={cn("text-[12px] leading-[17px]", muted)}>{c.about}</span>
                            <span className="mt-1.5 flex items-center gap-2 text-[11px] font-semibold">
                                <Pill color={c.used.startsWith("Starts") ? AMBER : GREEN}>{c.used.startsWith("Starts") ? "Scheduled" : "Active"}</Pill>
                                <span className={muted}>{c.used}</span>
                            </span>
                        </span>
                        {!c.auto && (
                            <span className="absolute right-2.5 top-2.5 grid h-[30px] w-[30px] place-items-center rounded-full bg-black/[0.05]">
                                <Copy className={cn("h-[13px] w-[13px]", muted)} />
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </Page>
    )
}

/* ---- Shipping an order ---------------------------------------------------- */

const booked = [
    ["Booked with TCS", "just now", Truck],
    ["Order confirmed", "2 min ago", CircleCheck],
    ["Order placed", "5 min ago", Package],
] as Parameters<typeof Timeline>[0]["events"]

/* The sheet for booking a courier, and the order once it's booked. */
export function ShipScreen({ start = false }: { start?: boolean }) {
    const [done, setDone] = useState(start)
    return (
        <OrderPage time="10:26" status={done ? "Shipped" : "Processing"} color={done ? "#06B6D4" : "#8B5CF6"} secondary={Ellipsis} secondaryLabel="More" primary={done ? "Mark as Delivered" : "Mark as Shipped"} toast={done && !start ? "Booked with TCS" : undefined}>
            <div className={cn(sheet, "mx-4 mt-2.5 p-4")}>
                <p className={cn("text-[12px] font-semibold uppercase tracking-[0.4px]", muted)}>Shipment</p>
                {done ? (
                    <p className="mt-2 flex justify-between font-bold">TCS <span className="flex items-center gap-1.5">779 4120 8365 <Copy className={cn("h-3.5 w-3.5", muted)} /></span></p>
                ) : (
                    <p className={cn("mt-2", muted)}>Not shipped yet</p>
                )}
            </div>
            <Timeline events={done ? booked : booked.slice(1)} />
            {!done && (
                <>
                    <span className="absolute inset-0 z-10 bg-black/40" />
                    <div className="absolute inset-x-0 bottom-0 z-10 rounded-t-[24px] bg-white px-4 pb-8 pt-4">
                        <p className="flex items-center justify-between text-[18px] font-bold">Ship order <X className={cn("h-5 w-5", muted)} /></p>
                        <div className="mt-3 space-y-2">
                            {["Book with TCS", "Book with Leopards"].map((name) => (
                                <button key={name} type="button" onClick={() => setDone(true)} className="flex w-full items-center gap-3 rounded-[14px] border border-black/[0.08] p-3.5 text-left hover:border-[#2B7FFF]">
                                    <span className="flex-1">
                                        <b className="block font-bold">{name}</b>
                                        <span className={cn("block text-[12px] leading-[17px]", muted)}>Books the parcel and fetches the tracking number automatically.</span>
                                    </span>
                                    <ChevronRight className={cn("h-[18px] w-[18px]", muted)} />
                                </button>
                            ))}
                            <span className="flex items-center gap-3 rounded-[14px] border border-black/[0.08] p-3.5">
                                <span className="flex-1">
                                    <b className="block font-bold">Self ship</b>
                                    <span className={cn("block text-[12px] leading-[17px]", muted)}>Hand delivery or your own transport.</span>
                                </span>
                                <ChevronRight className={cn("h-[18px] w-[18px]", muted)} />
                            </span>
                        </div>
                    </div>
                </>
            )}
        </OrderPage>
    )
}

export function DeliveredScreen() {
    return (
        <OrderPage time="15:40" status="Delivered" color={GREEN} secondary={Ellipsis} secondaryLabel="More">
            <p className={cn("mx-4 mt-2.5 flex items-center gap-2 rounded-[14px] bg-[#DDF6EA] p-3.5 font-bold text-[#047857]", arrive)}>
                <Check className="h-4 w-4" strokeWidth={3} /> Delivered to Hina Raza
            </p>
            <Timeline events={[["Order delivered", "just now", CircleCheck], ["Booked with TCS", "2 days ago", Truck], ["Order confirmed", "2 days ago", CircleCheck], ["Order placed", "2 days ago", Package]]} />
        </OrderPage>
    )
}
