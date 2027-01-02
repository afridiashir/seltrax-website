import { ChartLine, ChevronRight, CirclePercent, FolderOpen, House, Inbox, Lock, PlugIcon, Settings, Store, Tag, Users } from "lucide-react"
import { cn } from "@/lib/utils"

/* The admin as each member sees it: the same areas, sidebar and "no access"
   page as the real one, with sample data. */

export const areas = [
    { key: "home", label: "Home", desc: "The dashboard and its sales figures." },
    { key: "orders", label: "Orders", desc: "View, create, edit and ship orders; abandoned checkouts." },
    { key: "products", label: "Products", desc: "Products, collections and their fields." },
    { key: "inventory", label: "Inventory", desc: "Stock levels, transfers and purchase orders." },
    { key: "customers", label: "Customers", desc: "Customer details and history." },
    { key: "discounts", label: "Discounts", desc: "Create and edit coupons." },
    { key: "content", label: "Content", desc: "Files, blog articles and reviews." },
    { key: "online_store", label: "Online store", desc: "The store's design, pages and menus." },
    { key: "analytics", label: "Analytics", desc: "Reports and live view." },
    { key: "integrations", label: "Integrations", desc: "Apps and couriers." },
    { key: "settings", label: "Settings", desc: "Shipping, taxes, checkout, payments and policies." },
] as const
export type Area = (typeof areas)[number]["key"]

type Row = [name: string, detail: string, value: string]
export type AdminPage = { title: string; url: string; area: Area | "admins"; desc: string; figures?: [string, string][]; rows: Row[] }

const pages: AdminPage[] = [
    { title: "Home", url: "/home", area: "home", desc: "Today in your store.", figures: [["Total sales", "Rs 48,200"], ["Orders", "14"], ["Sessions", "386"]], rows: [["To confirm", "3 new orders", "Rs 12,400"], ["To ship", "6 confirmed orders", "Rs 21,300"], ["Low stock", "Handwoven shawl", "3 left"]] },
    { title: "Orders", url: "/orders", area: "orders", desc: "Confirm, pack and ship.", rows: [["#1042", "Hina Raza, Lahore", "Confirmed"], ["#1041", "Usman Tariq, Karachi", "Shipped"], ["#1040", "Maryam Shah, Multan", "Pending"], ["#1039", "Ali Haider, Sialkot", "Delivered"], ["#1038", "Nida Farooq, Quetta", "Delivered"]] },
    { title: "Book with courier", url: "/orders/book", area: "orders", desc: "Send confirmed orders in one go.", rows: [["#1042", "Lahore, 0.5 kg", "TCS"], ["#1037", "Peshawar, 1 kg", "Leopards"], ["#1036", "Karachi, 0.5 kg", "M&P"]] },
    { title: "Abandoned checkouts", url: "/checkouts", area: "orders", desc: "Shoppers who left at checkout.", rows: [["Bilal Ahmed", "Handwoven shawl", "Rs 4,999"], ["Saima Noor", "2 items", "Rs 6,400"]] },
    { title: "Products", url: "/products", area: "products", desc: "Everything you sell.", rows: [["Embroidered kurta", "3 sizes", "Active"], ["Handwoven shawl", "Maroon", "Active"], ["Rose lawn kurta", "4 sizes", "Active"], ["Winter cape", "No photos yet", "Draft"]] },
    { title: "Collections", url: "/collections", area: "products", desc: "Groups of products.", rows: [["Winter", "18 products", "Active"], ["Kurtas", "26 products", "Active"], ["Under Rs 3,000", "Fills by itself", "Active"]] },
    { title: "Inventory", url: "/inventory", area: "inventory", desc: "What's left of each item.", rows: [["Embroidered kurta", "M", "14"], ["Sage cotton kurta", "M", "22"], ["Handwoven shawl", "Maroon", "3"], ["Rose lawn kurta", "M", "0"]] },
    { title: "Purchase orders", url: "/purchase-orders", area: "inventory", desc: "Stock on its way to you.", rows: [["PO-12", "40 kurtas", "Ordered"], ["PO-11", "25 shawls", "Received"]] },
    { title: "Reviews", url: "/reviews", area: "content", desc: "Approve them before they show.", rows: [["5 stars", "Embroidered kurta", "Waiting"], ["4 stars", "Handwoven shawl", "Approved"]] },
    { title: "Customers", url: "/customers", area: "customers", desc: "Who buys from you.", rows: [["Hina Raza", "Lahore", "4 orders"], ["Usman Tariq", "Karachi", "2 orders"], ["Maryam Shah", "Multan", "1 order"], ["Ali Haider", "Sialkot", "6 orders"]] },
    { title: "Online Store", url: "/website", area: "online_store", desc: "Your design and pages.", rows: [["Home page", "Page builder", "Edit"], ["Product page", "Page builder", "Edit"], ["Header and footer", "On every page", "Edit"]] },
    { title: "Files", url: "/media", area: "content", desc: "Photos and videos you've uploaded.", rows: [["shawl-maroon.jpg", "1600 × 2000", "Photo"], ["eid-banner.jpg", "2400 × 1000", "Photo"], ["loom.mp4", "18 seconds", "Video"]] },
    { title: "Articles", url: "/blog", area: "content", desc: "Posts on your store's blog.", rows: [["How to wash a wool shawl", "Blog", "Published"], ["Eid sizes and dates", "Blog", "Draft"]] },
    { title: "Menus", url: "/website/menus", area: "online_store", desc: "The links in your header and footer.", rows: [["Main menu", "5 links", "Edit"], ["Footer", "8 links", "Edit"]] },
    { title: "Coupons", url: "/coupons", area: "discounts", desc: "Codes and offers.", rows: [["WINTER10", "10% off the whole order", "Active"], ["Over Rs 3,000", "Free shipping", "Active"], ["EID500", "Rs 500 off", "Active"], ["KURTA20", "20% off kurtas", "Scheduled"]] },
    { title: "Analytics", url: "/analytics", area: "analytics", desc: "Sales, orders and shoppers.", figures: [["Gross sales", "Rs 648,400"], ["Orders", "212"], ["Delivered", "171"]], rows: [["Instagram", "Visitors this week", "2,140"], ["Google", "Visitors this week", "1,305"], ["Direct", "Visitors this week", "860"]] },
    { title: "Live View", url: "/live", area: "analytics", desc: "Who is in your store right now.", figures: [["Visitors", "27"], ["Active carts", "6"], ["Checking out", "2"]], rows: [["Lahore", "Embroidered kurta", "Now"], ["Karachi", "Home page", "Now"]] },
    { title: "Reports", url: "/reports", area: "analytics", desc: "Sales, profit, stock and customers.", rows: [["Profit by order", "Profit", "Open"], ["Sales by product", "Sales", "Open"], ["Returns", "Orders", "Open"]] },
    { title: "Traffic", url: "/traffic", area: "analytics", desc: "Where your visitors come from.", rows: [["Referrers", "Instagram is first", "Open"], ["Cities", "Lahore is first", "Open"]] },
    { title: "Integrations", url: "/integrations", area: "integrations", desc: "Apps and couriers you've connected.", rows: [["TCS", "Courier", "Connected"], ["Leopards", "Courier", "Connected"], ["Meta Pixel", "Marketing", "Connected"]] },
    { title: "Settings", url: "/settings", area: "settings", desc: "How your store runs.", rows: [["Shipping", "2 zones", "Edit"], ["Checkout", "One page", "Edit"], ["Policies", "4 pages", "Edit"]] },
    { title: "Staff", url: "/settings/users", area: "admins", desc: "Who can work on this store.", rows: [["Amna", "Order manager", "Member"], ["Danish", "Packing", "Member"], ["Zainab", "Catalogue manager", "Member"], ["Sana", "Marketing", "Member"]] },
    { title: "Plan and billing", url: "/settings/billing", area: "admins", desc: "Your plan and invoices.", rows: [["Seltrax plan", "Every feature", "Rs 1,999"]] },
]
export const pageAt = (url: string) => pages.find((p) => p.url === url)!

/* Sidebar entries and their sub-pages, in the admin's order. */
const nav: { title: string; icon: React.ElementType; url: string; sub?: string[]; group?: string }[] = [
    { title: "Home", icon: House, url: "/home" },
    { title: "Orders", icon: Inbox, url: "/orders", sub: ["/orders/book", "/checkouts"] },
    { title: "Products", icon: Tag, url: "/products", sub: ["/collections", "/inventory", "/purchase-orders", "/reviews"] },
    { title: "Customers", icon: Users, url: "/customers" },
    { title: "Online Store", icon: Store, url: "/website", group: "Store" },
    { title: "Content", icon: FolderOpen, url: "/media", sub: ["/media", "/blog", "/website/menus"], group: "Store" },
    { title: "Coupons", icon: CirclePercent, url: "/coupons", group: "Grow" },
    { title: "Analytics", icon: ChartLine, url: "/analytics", sub: ["/live", "/reports", "/traffic"], group: "Grow" },
    { title: "Integrations", icon: PlugIcon, url: "/integrations", group: "Grow" },
    { title: "Settings", icon: Settings, url: "/settings", sub: ["/settings/users", "/settings/billing"] },
]

/* `null` is the owner, who can open everything. */
export type Access = readonly Area[] | null
export const canOpen = (access: Access, url: string) => {
    const { area } = pageAt(url)
    return !access || (area !== "admins" && access.includes(area))
}

/* A section whose own page is closed stays if one of its sub-pages is open,
   and then leads straight to that one. */
export const sidebarFor = (access: Access) =>
    nav.flatMap((item) => {
        const sub = (item.sub ?? []).filter((url) => canOpen(access, url))
        if (canOpen(access, item.url)) return [{ ...item, sub }]
        return sub.length ? [{ ...item, url: sub[0], sub }] : []
    })

const landings = ["/home", "/orders", "/products", "/customers", "/inventory", "/website", "/media", "/coupons", "/analytics", "/integrations", "/settings"]
export const landingFor = (access: Access) => landings.find((url) => canOpen(access, url)) ?? "/home"

const good = ["Confirmed", "Delivered", "Active", "Approved", "Connected", "Published", "Received"]
const waiting = ["Pending", "Waiting", "Draft", "Scheduled", "Ordered"]

export function AdminView({ access, url, onOpen }: { access: Access; url: string; onOpen: (url: string) => void }) {
    const page = pageAt(url)
    const items = sidebarFor(access)
    const entry = "flex shrink-0 items-center gap-2 rounded-[7px] px-2.5 text-left transition-colors"

    return (
        <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] bg-[#f6f6f8] text-left text-[13px] text-ink sm:grid-cols-[196px_minmax(0,1fr)] sm:grid-rows-1">
            <nav aria-label="Sample admin" className="min-w-0 border-line bg-white p-2 max-sm:flex max-sm:gap-1 max-sm:overflow-x-auto max-sm:border-b max-sm:[scrollbar-width:none] sm:overflow-y-auto sm:border-r sm:py-3 sm:[scrollbar-width:none]">
                {items.map((item, i) => {
                    const inside = item.url === url || item.sub.includes(url)
                    const onSub = item.sub.includes(url)
                    return (
                        <div key={item.title} className="max-sm:contents">
                            {item.group && items[i - 1]?.group !== item.group && <p className="px-2.5 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-wider text-ink-subtle max-sm:hidden">{item.group}</p>}
                            <button type="button" aria-current={inside && !onSub ? "page" : undefined} onClick={() => onOpen(item.url)} className={cn(entry, "h-8 w-full max-sm:w-auto", inside && !onSub ? "bg-[#5851ea]/10 font-medium text-[#4a43d6]" : "text-ink-soft hover:bg-surface")}>
                                <item.icon className="h-4 w-4" aria-hidden />
                                {item.title}
                                {item.sub.length > 0 && <ChevronRight className={cn("ml-auto h-3.5 w-3.5 text-ink-subtle transition-transform max-sm:hidden", inside && "rotate-90")} aria-hidden />}
                            </button>
                            {inside &&
                                item.sub.map((s) => (
                                    <button key={s} type="button" aria-current={s === url ? "page" : undefined} onClick={() => onOpen(s)} className={cn(entry, "h-8 sm:ml-[17px] sm:h-7 sm:w-[calc(100%-17px)] sm:rounded-l-none sm:border-l sm:border-line", s === url ? "bg-[#5851ea]/10 font-medium text-[#4a43d6]" : "text-ink-soft hover:bg-surface")}>
                                        {pageAt(s).title}
                                    </button>
                                ))}
                        </div>
                    )
                })}
            </nav>

            <div key={url} className="min-w-0 overflow-hidden p-4 motion-safe:animate-[card-in_0.25s_ease-out] sm:p-5">
                {canOpen(access, url) ? (
                    <>
                        <p className="text-[18px] font-semibold leading-[24px]">{page.title}</p>
                        <p className="text-ink-subtle">{page.desc}</p>
                        {page.figures && (
                            <dl className="mt-4 grid grid-cols-3 gap-2">
                                {page.figures.map(([l, v]) => (
                                    <div key={l} className="min-w-0 rounded-[10px] border border-line bg-white px-2.5 py-2.5 sm:px-3.5">
                                        <dt className="truncate text-[12px] text-ink-subtle">{l}</dt>
                                        <dd className="whitespace-nowrap text-[14px] font-semibold tabular-nums sm:text-[17px]">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                        <ul className={cn("overflow-hidden rounded-[10px] border border-line bg-white", page.figures ? "mt-2" : "mt-4")}>
                            {page.rows.map(([name, detail, value]) => (
                                <li key={name} className="flex h-[46px] items-center gap-3 border-b border-line-soft px-3.5 last:border-b-0">
                                    <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
                                    <span className="hidden min-w-0 flex-[1.3] truncate text-ink-subtle sm:block">{detail}</span>
                                    <span className="w-[82px] shrink-0 text-right">
                                        <span className={cn("inline-block rounded-[6px] px-2 py-0.5 text-[12px] font-medium tabular-nums", good.includes(value) ? "bg-[#e7f6ec] text-[#0b6b3a]" : waiting.includes(value) ? "bg-[#fff4dc] text-[#8a5300]" : "bg-sunken text-ink-soft")}>{value}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <div className="grid h-full place-items-center text-center">
                        <div className="max-w-[270px]">
                            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sunken text-ink-subtle">
                                <Lock className="h-5 w-5" aria-hidden />
                            </span>
                            <p className="mt-3.5 text-[17px] font-semibold leading-[23px]">You don&apos;t have access to this page</p>
                            <p className="mt-1 text-ink-subtle">Your staff role doesn&apos;t include it. Ask the store owner if you need it.</p>
                            <button type="button" onClick={() => onOpen(landingFor(access))} className="mt-4 h-8 rounded-[8px] bg-[#5851ea] px-3.5 font-medium text-white">
                                Go to a page you can use
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
