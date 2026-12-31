import type { ReactNode } from "react"
import {
    BarChart3,
    ChevronDown,
    CirclePercent,
    FolderOpen,
    House,
    Inbox,
    Plug,
    Search,
    Settings,
    Store,
    Tag,
    Users,
    Zap,
    type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* Still pictures of the Seltrax admin (admin.seltrax.com, light theme) with
   sample data. Colours and labels follow the real screens. */

const menu: { heading?: string; items: { label: string; icon: LucideIcon }[] }[] = [
    {
        items: [
            { label: "Home", icon: House },
            { label: "Orders", icon: Inbox },
            { label: "Products", icon: Tag },
            { label: "Customers", icon: Users },
        ],
    },
    { heading: "Store", items: [{ label: "Online Store", icon: Store }, { label: "Content", icon: FolderOpen }] },
    {
        heading: "Grow",
        items: [
            { label: "Coupons", icon: CirclePercent },
            { label: "Analytics", icon: BarChart3 },
            { label: "Integrations", icon: Plug },
        ],
    },
]

export function AdminShell({ page, children }: { page: "Home" | "Orders"; children: ReactNode }) {
    return (
        <div className="flex h-full bg-[#f2f3f6] text-[11px] text-[#1a1f36] [font-family:ui-sans-serif,system-ui,sans-serif]">
            <div className="hidden w-[148px] shrink-0 flex-col border-r border-[#e3e6ee] bg-white md:flex">
                <p className="flex h-[38px] items-center gap-1 border-b border-[#e3e6ee] px-3 text-[14px] font-semibold">
                    <Zap className="h-3.5 w-3.5" color="#5851ea" fill="#5851ea" /> Seltrax
                </p>
                <div className="flex-1 space-y-2.5 p-1.5 pt-2">
                    {menu.map((g, i) => (
                        <div key={i}>
                            {g.heading && <p className="px-2 pb-1 text-[8.5px] font-semibold uppercase tracking-[0.06em] text-[#5f6577]">{g.heading}</p>}
                            {g.items.map((m) => (
                                <p key={m.label} className={cn("flex h-[25px] items-center gap-2 rounded-[5px] px-2 font-medium text-[#414860]", m.label === page && "bg-[#eeedfc] text-[#5851ea]")}>
                                    <m.icon className="h-3 w-3" /> {m.label}
                                </p>
                            ))}
                        </div>
                    ))}
                </div>
                <p className="flex h-8 items-center gap-2 px-3.5 font-medium text-[#414860]">
                    <Settings className="h-3 w-3" /> Settings
                </p>
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex h-[38px] shrink-0 items-center gap-2 border-b border-[#e3e6ee] bg-white px-3 md:px-4">
                    <Zap className="h-3.5 w-3.5 md:hidden" color="#5851ea" fill="#5851ea" />
                    <span className="flex h-6 w-[240px] min-w-0 shrink items-center gap-1.5 rounded-[5px] border border-[#d9dde7] bg-[#f2f3f6] px-2 text-[10.5px] text-[#5f6577]">
                        <Search className="h-3 w-3" /> Search
                        <span className="ml-auto hidden rounded-[3px] border border-[#d9dde7] bg-white px-1 text-[8.5px] font-medium sm:inline">Ctrl K</span>
                    </span>
                    <span className="ml-auto inline-flex h-6 shrink-0 items-center gap-1.5 rounded-[5px] border border-[#d9dde7] px-2 font-medium">
                        <Store className="h-3 w-3" /> Mehr Studio <ChevronDown className="h-2.5 w-2.5" />
                    </span>
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#e3e6ee] bg-[#f2f3f6] text-[10px] font-medium">M</span>
                </div>
                <div className="min-h-0 flex-1 overflow-hidden px-3 pt-3 md:px-4">{children}</div>
            </div>
        </div>
    )
}

const stats = [
    ["Total sales", "Rs 420,450", "18.4%"],
    ["Sessions", "7,932", "9.1%"],
    ["Conversion rate", "1.92%", "6.3%"],
    ["Avg. order value", "Rs 2,766", "3.2%"],
]
const funnel: [string, string, number][] = [
    ["Sessions", "7,932", 100],
    ["Added to cart", "1,428", 18],
    ["Reached checkout", "412", 5.2],
    ["Orders", "152", 1.9],
]
const days = ["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"]
const line = "M0 116C28 104 72 82 100 80s72 18 100 16 72-46 100-46 72 24 100 21 72-51 100-58 72-9 100-11"

export function HomePage() {
    return (
        <>
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-[15px] font-semibold leading-tight">Good morning, Mehr</p>
                    <p className="mt-0.5 text-[#5f6577]">How your store is doing.</p>
                </div>
                <span className="hidden rounded-[6px] border border-[#e3e6ee] bg-white p-0.5 text-[10px] text-[#5f6577] sm:flex">
                    <span className="px-2 py-1">Today</span>
                    <span className="rounded-[4px] bg-[#eef0f5] px-2 py-1 font-medium text-[#1a1f36]">Last 7 days</span>
                    <span className="px-2 py-1">Last 30 days</span>
                </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[7px] border border-[#e3e6ee] bg-[#e3e6ee] md:grid-cols-4">
                {stats.map(([label, value, up]) => (
                    <div key={label} className="bg-white px-3 py-2.5">
                        <p className="text-[#5f6577]">{label}</p>
                        <p className="mt-0.5 text-[17px] font-semibold leading-tight">{value}</p>
                        <p className="mt-1 text-[9.5px] text-[#5f6577]">
                            <span className="rounded-[3px] bg-[#d8f5e5] px-1 py-px font-medium text-[#0e6245]">↑ {up}</span> vs last week
                        </p>
                    </div>
                ))}
            </div>
            <div className="mt-3 rounded-[7px] border border-[#e3e6ee] bg-white px-3 py-2.5">
                <p className="text-[#5f6577]">Total sales</p>
                <svg viewBox="0 0 600 132" preserveAspectRatio="none" className="mt-2 block h-[132px] w-full" aria-hidden>
                    <path d="M0 .5h600M0 33h600M0 66h600M0 99h600M0 131.5h600" stroke="#e3e6ee" vectorEffect="non-scaling-stroke" />
                    <path d={`${line}V132H0Z`} fill="#5851ea" fillOpacity=".1" />
                    <path d={line} fill="none" stroke="#5851ea" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
                <p className="mt-1.5 flex justify-between text-[9px] text-[#5f6577]">
                    {days.map((d) => (
                        <span key={d}>{d}</span>
                    ))}
                </p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[7px] border border-[#e3e6ee] bg-[#e3e6ee] md:grid-cols-4">
                {funnel.map(([label, value, share]) => (
                    <div key={label} className="bg-white px-3 py-2.5">
                        <p className="font-medium">{label}</p>
                        <p className="mt-0.5 text-[15px]">{value}</p>
                        <span className="mt-2 block h-[3px] overflow-hidden rounded-full bg-[#eef0f5]">
                            <span className="block h-full rounded-full bg-[#5851ea]" style={{ width: `${share}%` }} />
                        </span>
                    </div>
                ))}
            </div>
        </>
    )
}
