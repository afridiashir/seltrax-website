import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowRight, Check, Search, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavCard, NavItem } from "./nav-data"
import { KurtaArt } from "./product-art"

const arts: Record<NonNullable<NavCard["art"]>, () => ReactNode> = { orders: OrdersArt, ai: AIArt, cart: CartArt, profit: ProfitArt }

/* The first menu: two large cards, three smaller ones and a line of news. */
export function CardsPanel({ item, onNavigate }: { item: Extract<NavItem, { kind: "cards" }>; onNavigate: () => void }) {
    return (
        <div>
            <ul className="grid grid-cols-6 gap-x-1.5 gap-y-2 p-[18px]">
                {item.cards.map((card) => {
                    const Art = card.art && arts[card.art]
                    return (
                        <li key={card.title} className={card.large ? "col-span-3" : "col-span-2"}>
                            <a href={card.href} onClick={onNavigate} className="group block h-full rounded-[18px] p-2 pb-3 transition-colors hover:bg-[#f4f5f6]">
                                <span aria-hidden className={cn("relative block overflow-hidden rounded-[12px] bg-[#f1f2f4]", card.large ? "h-[126px]" : "h-[112px]")}>
                                    {Art && <Art />}
                                    {card.image && <Image src={card.image} alt="" fill sizes="230px" className="object-cover" />}
                                    {card.phone && (
                                        <span className="absolute left-1/2 top-3.5 block h-[200px] w-[96px] -translate-x-1/2 overflow-hidden rounded-[16px] border-[3px] border-black bg-white">
                                            <Image src={card.phone} alt="" width={90} height={195} className="h-auto w-full" />
                                        </span>
                                    )}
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

/* A request to Claude, and the shop it changed. */
function AIArt() {
    return (
        <span className="absolute inset-0 text-[8px]">
            <span className="absolute left-4 top-4 w-[148px] rounded-[10px] bg-white p-2 leading-[11px] shadow-key">
                <span className="flex items-center gap-1.5">
                    <Image src="/integrations/marks/claude.svg" alt="" width={12} height={12} />
                    <b className="font-semibold">Claude</b>
                    <span className="ml-auto flex items-center gap-1 text-[7px] text-ink-subtle">
                        <span className="h-1 w-1 rounded-full bg-[#0F9D58]" /> Connected
                    </span>
                </span>
                <span className="ml-auto mt-2 block w-fit rounded-[7px] rounded-br-[2px] bg-sunken px-2 py-1">Add a winter sale banner.</span>
                <span className="mt-2 flex items-center gap-1 text-ink-subtle">
                    <Check className="h-2 w-2 text-[#0b6b3a]" strokeWidth={4} /> Saved your design
                </span>
                <span className="mt-1 block">Done. It&apos;s live on your store.</span>
            </span>
            <span className="absolute left-[164px] top-[56px] h-[1.5px] w-[22px] bg-ink" />
            <span className="absolute left-[186px] right-[-14px] top-4 block h-[150px] overflow-hidden rounded-[9px] bg-white shadow-key">
                <span className="block bg-[#84344A] py-[3px] text-center text-[7.5px] font-medium text-white">Winter sale, 20% off</span>
                <span className="block px-2.5 py-1.5 font-semibold">Mehr Studio</span>
                <span className="grid grid-cols-2 gap-1.5 px-2.5">
                    {(["maroon", "indigo"] as const).map((t) => (
                        <span key={t} className="block rounded-[6px] bg-[#f4f2ef] py-1">
                            <KurtaArt tone={t} className="mx-auto h-[52px]" />
                        </span>
                    ))}
                </span>
            </span>
        </span>
    )
}

/* A cart left at checkout, and the WhatsApp message that brings it back. */
function CartArt() {
    return (
        <span className="absolute inset-0 text-[8px] leading-[11px]">
            <span className="absolute left-3 right-6 top-2.5 flex items-center gap-2 rounded-[9px] bg-white p-1.5 shadow-key">
                <Image src="/photos/velvet-suit.jpg" alt="" width={24} height={30} className="h-[30px] w-6 rounded-[5px] object-cover" />
                <span className="min-w-0 flex-1">
                    <b className="block truncate font-semibold">Bilal Ahmed</b>
                    <span className="block truncate text-[7px] text-ink-subtle">Velvet suit, Rs 4,999</span>
                </span>
                <span className="shrink-0 self-start text-[6.5px] text-[#a35b00]">1h ago</span>
            </span>
            <span className="absolute left-9 top-[52px] h-[16px] w-[1.5px] bg-ink" />
            <span className="absolute bottom-2.5 left-6 right-3 flex items-center gap-2 rounded-[9px] rounded-bl-[2px] bg-[#d9fdd3] p-1.5 shadow-key">
                <Image src="/integrations/marks/whatsapp.svg" alt="" width={16} height={16} className="shrink-0" />
                <span>
                    You left some items.
                    <span className="block text-[#0b63ce] underline">mehrstudio.seltrax.com</span>
                </span>
            </span>
        </span>
    )
}

/* What's left of one order. */
function ProfitArt() {
    return (
        <span className="absolute inset-0 text-[8px] leading-[11px]">
            <span className="absolute inset-x-5 top-2 block overflow-hidden rounded-[9px] bg-white shadow-key">
                <b className="block px-2.5 py-1.5 font-semibold">Order #1042</b>
                {[
                    ["Sale", "Rs 4,999"],
                    ["Cost of the kurta", "− Rs 2,800"],
                ].map(([k, v]) => (
                    <span key={k} className="flex justify-between border-t border-line-soft px-2.5 py-1.5">
                        <span className="text-ink-subtle">{k}</span>
                        <span className="tabular-nums">{v}</span>
                    </span>
                ))}
                <span className="flex items-center justify-between bg-[#e5f4eb] px-2.5 py-2 font-semibold text-[#0b6b3a]">
                    Your profit <span className="text-[11px] tabular-nums">Rs 2,199</span>
                </span>
            </span>
        </span>
    )
}
