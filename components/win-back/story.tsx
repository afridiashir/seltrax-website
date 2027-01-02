"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Link2, MessageCircle, PackageCheck, ShoppingCart, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { BrowserWindow } from "@/components/home/browser-window"
import { Stem } from "@/components/home/connected"
import { Phone } from "@/components/home/phone"
import { Wires } from "@/components/home/wires"

/* One lost order, won back: the admin's Abandoned checkouts page on one side, the
   customer's phone on the other. Columns, tabs and the WhatsApp message are the
   admin's own (apps/admin/src/features/orders/checkouts). */

const stages: { icon: LucideIcon; name: string; hint: string }[] = [
    { icon: ShoppingCart, name: "Left at checkout", hint: "Bilal filled in the checkout, then left. Press WhatsApp on his row." },
    { icon: MessageCircle, name: "Cart sent", hint: "The message was already typed. Now open the link on Bilal's phone." },
    { icon: Link2, name: "Link opened", hint: "His cart and details are back. Place the order for him." },
    { icon: PackageCheck, name: "Ordered", hint: "Order #1043 is in, and it moved to Recovered by itself." },
]

const others = [
    { name: "Sana Malik", phone: "0321 7654321", cart: "Rose kurta + 1 more", left: "3h ago", total: "Rs 6,450" },
    { name: "Usman Tariq", phone: "0333 1239876", cart: "Leather wallet", left: "5h ago", total: "Rs 3,350" },
    { name: "Ayesha Khan", phone: "0345 9871234", cart: "Sage kurta + 2 more", left: "1d ago", total: "Rs 9,980" },
]
const recovered = [
    { name: "Zara Siddiqui", phone: "0301 2223344", cart: "Winter shawl", left: "#1040", total: "Rs 4,999" },
    { name: "Hamza Ali", phone: "0312 5556677", cart: "Teal kurta + 1 more", left: "#1031", total: "Rs 7,200" },
]
const bilal = { name: "Bilal Ahmed", phone: "0300 1234567", cart: "Velvet suit", total: "Rs 4,999" }

const columns = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1.2fr)_64px_76px_104px]"

export function Story() {
    const [stage, setStage] = React.useState(0)
    const [tab, setTab] = React.useState<"abandoned" | "recovered">("abandoned")
    const go = (n: number) => {
        setStage(n)
        setTab(n === 3 ? "recovered" : "abandoned")
    }
    const won = stage === 3
    const rows =
        tab === "abandoned"
            ? [...(won ? [] : [{ ...bilal, left: "1h ago" }]), ...others]
            : [...(won ? [{ ...bilal, left: "#1043" }] : []), ...recovered]

    return (
        <div>
            <ol className="mx-auto grid max-w-[860px] grid-cols-4">
                {stages.map((s, i) => (
                    <li key={s.name} className="relative flex flex-col items-center">
                        {i > 0 && (
                            <span aria-hidden className="absolute right-[calc(50%+32px)] top-[23px] h-[2px] w-[calc(100%-64px)] overflow-hidden bg-line">
                                <motion.span initial={false} animate={{ scaleX: stage >= i ? 1 : 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 origin-left bg-ink" />
                            </span>
                        )}
                        <button type="button" aria-current={i === stage ? "step" : undefined} onClick={() => go(i)} className="group flex flex-col items-center gap-2 text-center">
                            <span className={cn("grid h-12 w-12 place-items-center rounded-[14px] border transition-colors duration-300", i <= stage ? "border-ink bg-ink text-white" : "border-line bg-white shadow-key group-hover:border-[#a9adb6]")}>
                                <s.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                            </span>
                            <span className={cn("text-[13px] leading-[17px] sm:text-[15px] sm:leading-[20px]", i === stage ? "font-semibold" : "text-ink-subtle")}>{s.name}</span>
                        </button>
                    </li>
                ))}
            </ol>
            <p aria-live="polite" className="mx-auto mt-5 min-h-[44px] max-w-[560px] text-balance text-center text-[16px] leading-[22px] sm:min-h-[22px]">
                {stages[stage].hint}{" "}
                {won && (
                    <button type="button" onClick={() => go(0)} className="font-medium underline underline-offset-4 hover:no-underline">
                        Start again
                    </button>
                )}
            </p>

            <div className="mt-6 grid grid-cols-1 items-center lg:grid-cols-[minmax(0,1fr)_80px_262px]">
                <BrowserWindow title="Abandoned checkouts - Seltrax" address="admin.seltrax.com/checkouts" className="lg:h-[536px]">
                    <div className="h-full bg-[#f6f6f8] p-3 text-left text-[13px] leading-[18px] text-ink sm:p-5">
                        <p className="text-[17px] font-semibold leading-[23px]">Abandoned checkouts</p>
                        <p className="text-ink-subtle">Shoppers who gave a phone or email at checkout but didn&apos;t place the order within an hour.</p>
                        <div className="mt-4 overflow-hidden rounded-[10px] border border-line bg-white">
                            <div role="group" aria-label="Which checkouts" className="flex gap-1 border-b border-line p-2.5">
                                {(["abandoned", "recovered"] as const).map((t) => (
                                    <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)} className={cn("h-8 rounded-[8px] px-3 font-medium", t === tab ? "bg-sunken" : "text-ink-subtle hover:text-ink")}>
                                        {t === "abandoned" ? "Abandoned" : "Recovered"}{" "}
                                        <span className="tabular-nums text-ink-subtle">{t === "abandoned" ? (won ? 3 : 4) : won ? 3 : 2}</span>
                                    </button>
                                ))}
                            </div>
                            <p aria-hidden className={cn(columns, "hidden h-9 border-b border-line-soft text-[12px] text-ink-subtle md:grid")}>
                                <span>Customer</span>
                                <span>Cart</span>
                                <span>{tab === "abandoned" ? "Left" : "Order"}</span>
                                <span className="text-right">Total</span>
                            </p>
                            <ul className="min-h-[268px]">
                                <AnimatePresence initial={false} mode="popLayout">
                                    {rows.map((r) => {
                                        const his = r.name === bilal.name
                                        return (
                                            <motion.li layout="position" key={tab + r.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className={cn(columns, "min-h-[67px] border-b border-line-soft last:border-b-0", his && "bg-[#f4f2ff]")}>
                                                <span className="min-w-0">
                                                    <b className="block truncate font-semibold">{r.name}</b>
                                                    <span className="block truncate text-[12px] text-ink-subtle max-md:hidden">{r.phone}</span>
                                                    <span className="block truncate text-[12px] text-ink-subtle md:hidden">
                                                        {r.cart}, {r.left}
                                                    </span>
                                                </span>
                                                <span className="truncate max-md:hidden">{r.cart}</span>
                                                <span className={cn("whitespace-nowrap max-md:hidden", tab === "abandoned" ? "text-ink-subtle" : "font-medium")}>{r.left}</span>
                                                <span className="text-right font-medium tabular-nums max-md:hidden">{r.total}</span>
                                                {tab === "recovered" ? (
                                                    <span className="text-right font-medium tabular-nums md:hidden">{r.total}</span>
                                                ) : his ? (
                                                    <button type="button" onClick={() => go(1)} disabled={stage > 0} className={cn("inline-flex h-9 items-center justify-center gap-1.5 rounded-[8px] border px-2.5 text-[12.5px] font-semibold transition-colors", stage ? "border-line text-[#0b6b3a]" : "border-[#15803d] bg-[#15803d] text-white hover:bg-[#126c34]")}>
                                                        {stage ? <Check className="h-3.5 w-3.5" aria-hidden /> : <MessageCircle className="h-3.5 w-3.5" aria-hidden />} {stage ? "Sent" : "WhatsApp"}
                                                    </button>
                                                ) : (
                                                    <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[8px] border border-line px-2.5 text-[12.5px] font-semibold text-ink-muted">
                                                        <MessageCircle className="h-3.5 w-3.5 text-[#15803d]" aria-hidden /> WhatsApp
                                                    </span>
                                                )}
                                            </motion.li>
                                        )
                                    })}
                                </AnimatePresence>
                            </ul>
                        </div>
                    </div>
                </BrowserWindow>
                <Wires key={stage} count={1} rows="right" out={stage === 1} />
                <Stem />
                <div className="relative mx-auto h-[560px] w-[262px]">
                    <Phone className="inset-0">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={stage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="h-full text-left text-[13px] leading-[18px] text-ink">
                                {stage === 1 ? <Message onOpen={() => go(2)} /> : stage === 3 ? <Ordered /> : <ShopCheckout back={stage === 2} onOrder={() => go(3)} />}
                            </motion.div>
                        </AnimatePresence>
                    </Phone>
                </div>
            </div>
        </div>
    )
}

const Clock = () => <p className="pt-3 text-center text-[12px] font-semibold">11:24</p>

function Message({ onOpen }: { onOpen: () => void }) {
    return (
        <div className="flex h-full flex-col bg-[#efeae2]">
            <div className="bg-white pb-2.5">
                <Clock />
                <p className="flex items-center gap-2.5 px-4 pt-2.5">
                    <Image src="/integrations/marks/whatsapp.svg" alt="" width={30} height={30} />
                    <span>
                        <b className="block text-[14px] font-semibold">Mehr Studio</b>
                        <span className="text-[12px] text-ink-subtle">WhatsApp</span>
                    </span>
                </p>
            </div>
            <div className="p-3">
                <p className="rounded-[13px] rounded-tl-[3px] bg-white px-3 py-2.5 text-[14px] leading-[20px]">
                    Hi Bilal, you left some items in your cart at Mehr Studio. You can complete your order here:{" "}
                    <button type="button" onClick={onOpen} className="break-all text-left text-[#0b63ce] underline underline-offset-2">
                        mehrstudio.seltrax.com/checkout/recover/7f3a…
                    </button>
                </p>
            </div>
            <button type="button" onClick={onOpen} className="mx-3 mb-6 mt-auto h-11 rounded-[12px] bg-ink text-[14px] font-semibold text-white hover:bg-black">
                Open the link
            </button>
        </div>
    )
}

const fields = [
    ["Phone number", "0300 1234567"],
    ["Name", "Bilal Ahmed"],
    ["Address", "House 8, Block 5, Clifton"],
    ["City", "Karachi"],
]

function ShopCheckout({ back, onOrder }: { back: boolean; onOrder: () => void }) {
    return (
        <div className={cn("flex h-full flex-col", !back && "opacity-60")}>
            <Clock />
            <p className="border-b border-line-soft px-4 pb-2.5 pt-2.5 text-[15px] font-semibold">Mehr Studio</p>
            <div className="flex flex-1 flex-col px-4 pb-6 pt-3.5">
                <p className="flex items-center gap-3">
                    <span className="relative h-[90px] w-[72px] shrink-0 overflow-hidden rounded-[10px]">
                        <Image src="/photos/velvet-suit.jpg" alt="" fill sizes="72px" className="object-cover" />
                    </span>
                    <span>
                        <b className="block text-[14px] font-semibold">Velvet suit</b>
                        <span className="block text-ink-subtle">Purple, medium</span>
                        <span className="block text-ink-subtle">1 × Rs 4,999</span>
                    </span>
                </p>
                <dl className="mt-3.5 space-y-1.5">
                    {fields.map(([k, v]) => (
                        <div key={k} className="rounded-[10px] border border-line px-3 py-1.5">
                            <dt className="text-[11.5px] leading-[15px] text-ink-subtle">{k}</dt>
                            <dd className="truncate text-[13.5px] font-medium">{v}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-3 flex justify-between font-medium">
                    Cash on delivery <span className="tabular-nums">Rs 4,999</span>
                </p>
                {back ? (
                    <button type="button" onClick={onOrder} className="mt-auto h-11 rounded-[12px] bg-ink text-[14px] font-semibold text-white hover:bg-black">
                        Place order
                    </button>
                ) : (
                    <p className="mt-auto grid h-11 place-items-center rounded-[12px] bg-sunken text-[14px] font-medium">Left an hour ago</p>
                )}
            </div>
        </div>
    )
}

function Ordered() {
    return (
        <div className="flex h-full flex-col items-center px-5 text-center">
            <Clock />
            <span className="relative mt-[62px] block h-[200px] w-[160px]">
                <Image src="/photos/velvet-suit.jpg" alt="" fill sizes="160px" className="rounded-[18px] object-cover" />
                <span className="absolute -bottom-4 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-[3px] border-white bg-[#15803d] text-white">
                    <Check className="h-5 w-5" strokeWidth={2.8} aria-hidden />
                </span>
            </span>
            <b className="mt-8 text-[19px] font-semibold leading-[25px]">Thank you, Bilal</b>
            <p className="mt-1 text-[14px] leading-[20px] text-ink-subtle">
                Your order #1043 is placed.
                <br />
                Rs 4,999, cash on delivery.
            </p>
        </div>
    )
}
