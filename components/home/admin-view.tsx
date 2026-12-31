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

const tones = {
    success: "bg-[#d8f5e5] text-[#0e6245]",
    warning: "bg-[#fdefd3] text-[#8a4507]",
    info: "bg-[#e3eafd] text-[#2b4acb]",
}
type Tone = keyof typeof tones

function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
    return (
        <span className={cn("inline-flex h-[17px] items-center gap-1 rounded-[4px] px-1.5 text-[10px] font-medium", tones[tone])}>
            <span className="h-1 w-1 rounded-full bg-current" />
            {children}
        </span>
    )
}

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

const tabs: [string, number][] = [
    ["All", 152],
    ["New", 11],
    ["To ship", 6],
    ["On the way", 48],
    ["Delivered", 81],
    ["Returns", 0],
    ["Cancelled", 6],
]

type Order = { no: number; customer: string; note: string; city: string; paid?: boolean; status: [Tone, string]; courier?: [string, string]; amount: string }
const orders: Order[] = [
    { no: 1042, customer: "Hina Raza", note: "First order", city: "Lahore", status: ["info", "Confirmed"], amount: "4,999" },
    { no: 1041, customer: "Usman Tariq", note: "3rd order", city: "Karachi", status: ["warning", "Pending"], amount: "4,450" },
    { no: 1040, customer: "Sana Malik", note: "First order", city: "Islamabad", status: ["info", "Shipped"], courier: ["TCS 7790041235", "In transit"], amount: "1,990" },
    { no: 1039, customer: "Bilal Ahmed", note: "2nd order", city: "Faisalabad", status: ["info", "Shipped"], courier: ["Leopards 5516880", "In transit"], amount: "6,200" },
    { no: 1038, customer: "Ayesha Khan", note: "First order", city: "Multan", paid: true, status: ["success", "Delivered"], courier: ["TCS 7790041237", "Delivered"], amount: "3,350" },
    { no: 1037, customer: "Hamza Iqbal", note: "4th order", city: "Peshawar", paid: true, status: ["success", "Delivered"], courier: ["M&P 3084472", "Delivered"], amount: "2,750" },
    { no: 1036, customer: "Zoya Shah", note: "First order", city: "Rawalpindi", paid: true, status: ["success", "Delivered"], courier: ["TCS 7790041239", "Delivered"], amount: "5,100" },
]

/* On a phone the city, payment and courier columns drop out. */
const row = "grid grid-cols-[44px_minmax(0,1fr)_78px_62px] items-center gap-x-2 px-3 md:grid-cols-[44px_minmax(0,1.15fr)_minmax(0,0.9fr)_70px_82px_minmax(0,1.2fr)_62px]"
const wide = "hidden md:block"

export function OrdersPage() {
    return (
        <>
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-[15px] font-semibold leading-tight">Orders</p>
                    <p className="mt-0.5 text-[#5f6577]">Every order from your online store.</p>
                </div>
                <span className="inline-flex h-6 items-center rounded-[5px] bg-[#5851ea] px-2.5 text-[10.5px] font-medium text-white">Create order</span>
            </div>
            <div className="mt-3 h-full overflow-hidden rounded-t-[7px] border border-[#e3e6ee] bg-white">
                <div className="flex gap-4 border-b border-[#e3e6ee] px-3">
                    {tabs.map(([label, n], i) => (
                        <span key={label} className={cn("flex h-[31px] shrink-0 items-center gap-1.5 text-[#5f6577]", i === 0 && "border-b-2 border-[#5851ea] font-medium text-[#1a1f36]")}>
                            {label} <span className={cn("rounded-full bg-[#f2f3f6] px-1.5 text-[9px]", i === 0 && "bg-[#eeedfc] text-[#5851ea]")}>{n}</span>
                        </span>
                    ))}
                </div>
                <p className="border-b border-[#e3e6ee] bg-[#fafbfc] px-3 py-1.5 text-[10.5px] text-[#5f6577]">
                    <b className="font-semibold text-[#1a1f36]">152</b> orders <span className="ml-2">Worth</span> <b className="font-semibold text-[#1a1f36]">Rs 420,450</b>
                    <span className="ml-2 hidden sm:inline">
                        <b className="font-semibold text-[#8a4507]">Rs 179,600</b> still to collect
                    </span>
                </p>
                <div className={cn(row, "h-[26px] border-b border-[#e3e6ee] text-[10px] font-medium text-[#5f6577]")}>
                    <span>Order</span>
                    <span>Customer</span>
                    <span className={wide}>City</span>
                    <span className={wide}>Payment</span>
                    <span>Status</span>
                    <span className={wide}>Courier</span>
                    <span className="text-right">Amount</span>
                </div>
                {orders.map((o) => (
                    <div key={o.no} className={cn(row, "h-[37px] border-b border-[#eef0f5]")}>
                        <span className="font-semibold">#{o.no}</span>
                        <span className="truncate leading-tight">
                            {o.customer}
                            <span className="block text-[9px] text-[#5f6577]">{o.note}</span>
                        </span>
                        <span className={cn(wide, "text-[#5f6577]")}>{o.city}</span>
                        <span className={wide}>
                            <Status tone={o.paid ? "success" : "warning"}>{o.paid ? "Paid" : "Pending"}</Status>
                        </span>
                        <span>
                            <Status tone={o.status[0]}>{o.status[1]}</Status>
                        </span>
                        <span className={cn(wide, "truncate leading-tight text-[#5f6577]")}>
                            {o.courier ? (
                                <>
                                    <span className="text-[10px] text-[#1a1f36]">{o.courier[0]}</span>
                                    <span className="block text-[9px]">{o.courier[1]}</span>
                                </>
                            ) : (
                                "Not booked"
                            )}
                        </span>
                        <span className="text-right font-medium">Rs {o.amount}</span>
                    </div>
                ))}
            </div>
        </>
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
