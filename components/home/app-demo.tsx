"use client"

import { useEffect, useState, type PointerEvent, type ReactNode } from "react"
import Image from "next/image"
import { Bell, ChevronRight, House, Menu, Package, Search, ShoppingCart, TrendingUp, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { AppScreen, OrderDetails, StatusBar } from "./app-screens"
import { kurtas, otherOrders, rangeKeys, ranges, statusColor, type Range, type Status } from "./demo-data"
import { KurtaArt } from "./product-art"

/* The Seltrax mobile app with a sample store, working. Layout, colours and sizes
   are the app's own (apps/mobile: HomeScreen, OrdersScreen, ProductsListScreen,
   GlassTabBar). */
export type AppPage = "home" | "products" | "orders" | "order"

const tabs = [
    { page: "home", label: "Home", icon: House },
    { page: "products", label: "Products", icon: Package },
    { page: "orders", label: "Orders", icon: ShoppingCart },
] as const

export function AppDemo({ page, onPage, confirmed, onConfirm, stock }: { page: AppPage; onPage: (page: AppPage) => void; confirmed: boolean; onConfirm: () => void; stock: number }) {
    const [toast, setToast] = useState(false)

    useEffect(() => {
        if (!toast) return
        const timer = setTimeout(() => setToast(false), 2200)
        return () => clearTimeout(timer)
    }, [toast])

    if (page === "order") {
        return (
            <OrderDetails
                confirmed={confirmed}
                toast={toast}
                onBack={() => onPage("orders")}
                onConfirm={() => {
                    onConfirm()
                    setToast(true)
                }}
            />
        )
    }

    const at = tabs.findIndex((t) => t.page === page)
    return (
        <AppScreen className="bg-[#f4f5f7]">
            <StatusBar time="10:24" />
            {page === "home" ? <HomePage /> : page === "orders" ? <OrdersPage confirmed={confirmed} onOpen={() => onPage("order")} /> : <ProductsPage stock={stock} />}
            <div className="absolute inset-x-0 bottom-0 h-[110px] bg-[linear-gradient(transparent,#f4f5f7_75%)]" />
            <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-1 rounded-full border border-black/[0.08] bg-white p-2 shadow-[0_6px_20px_rgba(0,0,0,0.15)]">
                <span className="absolute left-2 top-2 h-11 w-14 rounded-full bg-[#2B7FFF]/10 transition-transform duration-300 ease-out" style={{ transform: `translateX(${at * 60}px)` }} />
                {tabs.map(({ page: to, label, icon: Icon }) => (
                    <button key={to} type="button" aria-label={label} aria-current={to === page ? "page" : undefined} onClick={() => onPage(to)} className={cn("relative grid h-11 w-14 place-items-center rounded-full", to === page ? "text-[#2B7FFF]" : "text-[#8a8a8a]")}>
                        <Icon className="h-[21px] w-[21px]" />
                        {to === "orders" && page !== "orders" && !confirmed && <span className="demo-next" />}
                    </button>
                ))}
            </div>
            <span className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-black/60" />
        </AppScreen>
    )
}

export function Square({ children }: { children: ReactNode }) {
    return <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[11px] border border-black/[0.08] bg-white">{children}</span>
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
    return (
        <button type="button" aria-pressed={active} onClick={onClick} className={cn("h-[30px] shrink-0 rounded-full border px-3.5 text-[13px] font-bold", active ? "border-[#2B7FFF] bg-[#2B7FFF] text-white" : "border-black/[0.08] bg-white")}>
            {children}
        </button>
    )
}

function Up({ children }: { children: number }) {
    return (
        <span className="flex items-center gap-1 text-[11px] font-bold text-[#059669]">
            <TrendingUp className="h-[13px] w-[13px]" /> +{children.toFixed(1)}%
        </span>
    )
}

const cards = [
    { title: "Total Sales", tall: true, color: "bg-[#E3EEFF] text-[#2B7FFF]" },
    { title: "Avg. Order", tall: false, color: "bg-[#FFF1DB] text-[#B45309]" },
    { title: "Sessions", tall: false, color: "bg-[#EEE8FF] text-[#6D28D9]" },
    { title: "Conversion", tall: true, color: "bg-[#DDF6EA] text-[#047857]" },
]

function HomePage() {
    const [range, setRange] = useState<Range>("7d")
    const { sales, aov, sessions, conversion, up } = ranges[range]
    const total = sales >= 1e6 ? `Rs ${(sales / 1e6).toFixed(2)}M` : `Rs ${(sales / 1e3).toFixed(1)}K`
    const values = [total, aov, sessions, conversion]

    return (
        <>
            <div className="flex items-start gap-3 px-[18px] pb-3.5 pt-3">
                <Square>
                    <Menu className="h-4 w-4" />
                </Square>
                <span className="-mt-1 flex-1">
                    <span className="block text-[11px] font-semibold leading-[15px] text-[#737373]">Mehr Studio</span>
                    <span className="block text-[21px] font-bold leading-[26px]">Hi, Mehr! 👋</span>
                </span>
                <Square>
                    <Bell className="h-4 w-4 text-[#737373]" />
                </Square>
                <Square>
                    <User className="h-4 w-4 text-[#737373]" />
                </Square>
            </div>
            <div className="mb-4 flex gap-[7px] px-[18px]">
                {rangeKeys.map((key) => (
                    <Chip key={key} active={key === range} onClick={() => setRange(key)}>
                        {ranges[key].label}
                    </Chip>
                ))}
            </div>
            <div className="mb-4 h-[300px] columns-2 gap-3 px-3.5">
                {cards.map(({ title, tall, color }, i) => (
                    <div key={title} className={cn("mb-3 flex break-inside-avoid flex-col justify-between rounded-[21px] p-3.5", color, tall ? "h-[176px]" : "h-[112px]")}>
                        <span className="text-[11px] font-bold leading-[15px]">{title}</span>
                        <span key={range} className="transition duration-300 starting:translate-y-1 starting:opacity-0">
                            <span className={cn("block font-bold text-[#1B1B1B]", tall ? "text-[22px] leading-[28px]" : "text-[18px] leading-[24px]")}>{values[i]}</span>
                            <span className="flex items-center gap-1 text-[11px] leading-[15px] text-[#737373]">
                                <Up>{up[i]}</Up> vs prev
                            </span>
                        </span>
                    </div>
                ))}
            </div>
            <SalesChart key={range} range={range} />
        </>
    )
}

const W = 300
const H = 168
const PAD = 12

/* The app's own curve: smooth, and never past the points it joins. */
function curve(pts: [number, number][]) {
    const slope = pts.slice(1).map(([x, y], i) => (y - pts[i][1]) / (x - pts[i][0]))
    const tangent = pts.map((_, i) => {
        if (i === 0) return slope[0]
        if (i === pts.length - 1) return slope[i - 1]
        const [a, b] = [slope[i - 1], slope[i]]
        return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
    })
    return pts.reduce((d, [x, y], i) => {
        if (i === 0) return `M${x} ${y}`
        const [px, py] = pts[i - 1]
        const third = (x - px) / 3
        return `${d}C${(px + third).toFixed(1)} ${(py + tangent[i - 1] * third).toFixed(1)} ${(x - third).toFixed(1)} ${(y - tangent[i] * third).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
    }, "")
}

function SalesChart({ range }: { range: Range }) {
    const [held, setHeld] = useState<number | null>(null)
    const { points, sales, up } = ranges[range]
    const max = Math.max(...points.map((p) => p.total))
    const pts = points.map((p, i): [number, number] => [PAD + (i / (points.length - 1)) * (W - PAD * 2), PAD + (1 - p.total / max) * (H - PAD * 2)])
    const line = curve(pts)
    const [x, y] = pts[held ?? pts.length - 1]

    const follow = (e: PointerEvent<HTMLDivElement>) => {
        const box = e.currentTarget.getBoundingClientRect()
        const at = (((e.clientX - box.left) / box.width) * W - PAD) / (W - PAD * 2)
        setHeld(Math.max(0, Math.min(points.length - 1, Math.round(at * (points.length - 1)))))
    }

    return (
        <div className="mx-3.5 rounded-[21px] border border-black/[0.08] bg-white p-3.5">
            <div className="mb-2 flex items-center justify-between">
                <span>
                    <span className="block text-[15px] font-bold">Total Sales</span>
                    <span className="block text-[13px] leading-[18px] text-[#737373]">Rs {sales.toLocaleString("en-US")}</span>
                </span>
                <span className="rounded-full bg-[#E7F8F0] px-2.5 py-1">
                    <Up>{up[0]}</Up>
                </span>
            </div>
            <div className="relative cursor-crosshair touch-pan-y" style={{ height: H }} onPointerMove={follow} onPointerDown={follow} onPointerLeave={() => setHeld(null)}>
                <svg viewBox={`0 0 ${W} ${H}`} className="block h-full w-full" aria-hidden>
                    <defs>
                        <linearGradient id="app-sales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#2B7FFF" stopOpacity=".22" />
                            <stop offset="1" stopColor="#2B7FFF" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {[0, 1, 2, 3].map((i) => (
                        <path key={i} d={`M0 ${PAD + (i / 3) * (H - PAD * 2)}H${W}`} stroke="rgba(0,0,0,.06)" strokeDasharray={i < 3 ? "4 5" : undefined} />
                    ))}
                    <path d={`${line}V${H - PAD}H${PAD}Z`} fill="url(#app-sales)" />
                    <path d={line} fill="none" stroke="#2B7FFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {held !== null && <path d={`M${x} ${PAD}V${H - PAD}`} stroke="#2B7FFF" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="4 3" />}
                    <circle cx={x} cy={y} r="10" fill="#2B7FFF" fillOpacity=".15" />
                    <circle cx={x} cy={y} r="5" fill="#2B7FFF" stroke="#fff" strokeWidth="2" />
                </svg>
                {held !== null && (
                    <span className="pointer-events-none absolute w-[92px] rounded-[12px] bg-[#2B7FFF] px-3 py-1.5 text-white" style={{ left: Math.max(0, Math.min(x - 46, W - 92)), top: y > 66 ? y - 60 : y + 18 }}>
                        <span className="block text-[10px] font-semibold leading-[13px] text-white/80">{points[held].label}</span>
                        <span className="block text-[13px] font-bold leading-[17px]">Rs {(points[held].total / 1000).toFixed(1)}K</span>
                    </span>
                )}
            </div>
        </div>
    )
}

function ListHeader({ title, search }: { title: string; search: string }) {
    return (
        <>
            <p className="flex items-center gap-3 px-[18px] pb-3 pt-2 text-[18px] font-bold">
                <Square>
                    <Menu className="h-4 w-4" />
                </Square>
                {title}
            </p>
            <p className="mx-[18px] mb-2.5 flex h-[42px] shrink-0 items-center gap-2 rounded-[10px] border border-black/[0.08] bg-black/[0.04] px-3 text-[#a3a3a3]">
                <Search className="h-[15px] w-[15px] text-[#737373]" /> {search}
            </p>
        </>
    )
}

const filters = ["All", "Pending", "Confirmed", "Shipped", "Delivered"] as const

function OrdersPage({ confirmed, onOpen }: { confirmed: boolean; onOpen: () => void }) {
    const [filter, setFilter] = useState<(typeof filters)[number]>("All")
    const status: Status = confirmed ? "Confirmed" : "Pending"
    const orders = [{ no: "#1042", name: "Hina Raza", date: "Dec 12, 2026", total: "Rs 4,999", status }, ...otherOrders].filter((o) => filter === "All" || o.status === filter)

    return (
        <>
            <ListHeader title="Orders" search="Search by order #, name, city..." />
            <div className="mb-3 flex shrink-0 gap-[7px] overflow-x-auto px-[18px] [scrollbar-width:none]">
                {filters.map((f) => (
                    <Chip key={f} active={f === filter} onClick={() => setFilter(f)}>
                        {f}
                    </Chip>
                ))}
            </div>
            <div className="mx-[18px] rounded-[14px] border border-black/[0.08] bg-white">
                {orders.map((o) => {
                    const row = (
                        <>
                            <span className="min-w-0 flex-1">
                                <span className="mb-1 flex items-center gap-2 font-bold">
                                    {o.no}
                                    <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold leading-[15px]" style={{ color: statusColor[o.status], background: `${statusColor[o.status]}1A` }}>
                                        {o.status}
                                    </span>
                                </span>
                                <span className="block text-[12px] leading-[16px] text-[#737373]">
                                    {o.name} · {o.date}
                                </span>
                            </span>
                            <span className="font-bold">{o.total}</span>
                            <ChevronRight className="h-4 w-4 text-[#737373]" />
                        </>
                    )
                    const rowClass = "relative flex w-full items-center gap-1.5 border-b border-black/[0.06] px-3.5 py-3.5 text-left last:border-b-0"
                    return o.no === "#1042" ? (
                        <button key={o.no} type="button" onClick={onOpen} className={cn(rowClass, "rounded-[13px] hover:bg-black/[0.02]")}>
                            {row}
                            {!confirmed && <span className="demo-next" />}
                        </button>
                    ) : (
                        <div key={o.no} className={rowClass}>
                            {row}
                        </div>
                    )
                })}
            </div>
        </>
    )
}

function ProductsPage({ stock }: { stock: number }) {
    const products = [{ name: "Handwoven shawl", price: "Rs 4,999", stock, art: <Image src="/photos/shawl.jpg" alt="" width={44} height={44} sizes="44px" className="h-full w-full object-cover" /> }, ...kurtas.map((k) => ({ ...k, art: <KurtaArt tone={k.tone} className="h-[86%] w-[86%]" /> }))]

    return (
        <>
            <ListHeader title="Products" search="Search products..." />
            <div className="mx-[18px] rounded-[14px] border border-black/[0.08] bg-white">
                {products.map((p) => (
                    <div key={p.name} className="flex items-center gap-3 border-b border-black/[0.06] px-3.5 py-3 last:border-b-0">
                        <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-black/[0.08] bg-black/[0.03]">{p.art}</span>
                        <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold">{p.name}</span>
                            <span className="block text-[12px] leading-[16px] text-[#737373]">
                                {p.stock} in stock · {p.price}
                            </span>
                        </span>
                        <span className="rounded-full bg-[#10B981]/10 px-2 py-0.5 text-[11px] font-semibold text-[#10B981]">Active</span>
                    </div>
                ))}
            </div>
        </>
    )
}
