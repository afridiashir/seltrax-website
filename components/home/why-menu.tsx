import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowRight, Check, Search, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavCard, NavItem } from "./nav-data"

const arts: Record<NonNullable<NavCard["art"]>, () => ReactNode> = { orders: OrdersArt, app: AppArt }

/* The first menu: two large cards, three smaller ones and a line of news. */
export function CardsPanel({ item, onNavigate }: { item: Extract<NavItem, { kind: "cards" }>; onNavigate: () => void }) {
    return (
        <div>
            <ul className="grid grid-cols-6 gap-x-1.5 gap-y-2 p-[18px]">
                {item.cards.map((card) => {
                    const Art = card.art && arts[card.art]
                    return (
                        <li key={card.title} className={card.art ? "col-span-3" : "col-span-2"}>
                            <a href={card.href} onClick={onNavigate} className="group block h-full rounded-[18px] p-2 pb-3 transition-colors hover:bg-[#f4f5f6]">
                                <span aria-hidden className={cn("relative block overflow-hidden rounded-[12px] bg-[#f1f2f4]", card.art ? "h-[126px]" : "h-[112px] shadow-key")}>
                                    {Art && <Art />}
                                    {card.image && <Image src={card.image} alt="" fill sizes="230px" className="object-cover" />}
                                </span>
                                <span className="mt-3 flex items-center gap-2 text-[14px] font-medium leading-[18px]">
                                    {card.title}
                                    {card.isNew && <NewPill />}
                                </span>
                                <span className="mt-1 block text-pretty text-[13px] leading-[17px] text-ink-subtle">{card.desc}</span>
                            </a>
                        </li>
                    )
                })}
            </ul>
            <a href={item.news.href} onClick={onNavigate} className="group flex items-center gap-3 border-t border-line px-[26px] py-[13px] text-[13.5px] text-ink-subtle">
                <span className="font-semibold text-ink">New</span>
                {item.news.title}
                <span className="ml-auto inline-flex items-center gap-1.5 transition-colors group-hover:text-ink">
                    Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
            </a>
        </div>
    )
}

function NewPill() {
    return <span className="rounded-full bg-[#eef0f2] px-2 text-[11px] font-normal leading-[17px] text-ink-muted">New</span>
}

const floating = "absolute flex items-center rounded-full bg-white shadow-[0_6px_16px_-4px_rgba(17,24,39,0.16),0_0_0_1px_rgba(17,24,39,0.03)]"

/* The dashboard: an order confirmed on WhatsApp, ready for its courier. */
function OrdersArt() {
    return (
        <span className="absolute inset-0 text-[8px]">
            <span className="flex h-[15px] items-center gap-2.5 bg-white/80 px-3 text-[7.5px] leading-none">
                <Zap className="h-2 w-2" color="#2B7FFF" fill="#2B7FFF" />
                <b className="font-semibold">Seltrax</b> Orders <span>Products</span> <span>Customers</span> <span>Analytics</span>
                <Search className="ml-auto h-2 w-2" />
            </span>
            <span className="absolute left-5 top-[36px] text-center leading-none">
                <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-ink">
                    <Zap className="h-4 w-4" color="#fff" fill="#fff" />
                </span>
                <span className="mt-1.5 block text-[7px]">Seltrax</span>
            </span>
            <span className={cn(floating, "left-[78px] right-3 top-[32px] h-[30px] gap-2 pl-1.5 pr-1")}>
                <span className="flex -space-x-1.5">
                    {["tcs", "leopards", "mp"].map((c) => (
                        <span key={c} className="grid h-5 w-5 place-items-center rounded-full border border-line bg-white">
                            <Image src={`/integrations/marks/${c}.webp`} alt="" width={14} height={8} className="h-auto w-[14px]" />
                        </span>
                    ))}
                </span>
                <span className="min-w-0 leading-[10px]">
                    <b className="block truncate font-semibold">Order #1042</b>
                    <span className="block truncate text-[7px] text-ink-subtle">Hina Raza, Lahore</span>
                </span>
                <span className="ml-auto flex h-[22px] shrink-0 items-center rounded-full bg-ink px-2.5 font-semibold text-white">Book TCS</span>
            </span>
            <span className={cn(floating, "left-[112px] top-[78px] h-6 gap-1.5 pl-1.5 pr-3")}>
                <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#1fa855] text-white">
                    <Check className="h-2 w-2" strokeWidth={4} />
                </span>
                Confirmed on WhatsApp
            </span>
        </span>
    )
}

const orders = [
    ["Order #1042", "Hina Raza", "Rs 4,999"],
    ["Order #1041", "Usman Tariq", "Rs 4,450"],
]

/* The mobile app: its home screen, a notification and the latest orders. */
function AppArt() {
    return (
        <span className="absolute inset-0 text-[7.5px]">
            <span className="absolute left-4 top-2.5 block h-[300px] w-[132px] overflow-hidden rounded-[21px] border-[4px] border-black bg-white">
                <Image src="/screens/app-home.webp" alt="" width={124} height={269} className="h-auto w-full" />
            </span>
            <span className="absolute left-[162px] right-4 top-3 flex items-center gap-2 rounded-[10px] bg-white p-1.5 shadow-key">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-[6px] bg-[#E6F4FE]">
                    <Zap className="h-2.5 w-2.5" color="#2F5FDF" fill="#2F5FDF" />
                </span>
                <span className="min-w-0 flex-1 leading-[10px]">
                    <span className="flex justify-between gap-1">
                        <b className="truncate font-semibold">New order</b>
                        <span className="text-[6.5px] text-ink-subtle">now</span>
                    </span>
                    <span className="block truncate text-[7px] text-ink-subtle">Order #1042, Rs 4,999</span>
                </span>
            </span>
            <span className="absolute left-[162px] right-4 top-[50px] rounded-[10px] bg-white px-2 pb-1 pt-1.5 leading-[10px] shadow-key">
                <b className="font-semibold">Latest orders</b>
                {orders.map(([no, name, total]) => (
                    <span key={no} className="mt-1 flex items-center gap-1.5 border-t border-line-soft pt-1">
                        <span className="h-[18px] w-[1.5px] shrink-0 rounded-full bg-[#2B7FFF]" />
                        <span className="min-w-0 flex-1">
                            <b className="block truncate font-semibold">{no}</b>
                            <span className="block truncate text-[6.5px] text-ink-subtle">{name}</span>
                        </span>
                        <span className="shrink-0 text-[7px]">{total}</span>
                    </span>
                ))}
            </span>
        </span>
    )
}
