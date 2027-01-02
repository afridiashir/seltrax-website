"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"
import { KurtaArt } from "@/components/home/product-art"

/* The sample shop that changes when Claude is asked to change it. */

export type Change = "banner" | "move" | "colour" | "price"

type Tone = "rose" | "sage" | "teal" | "maroon" | "indigo"
const shelves: Record<"summer" | "winter", { tone: Tone; name: string; price: string }[]> = {
    summer: [
        { tone: "teal", name: "Teal kurta", price: "Rs 4,500" },
        { tone: "rose", name: "Rose kurta", price: "Rs 3,900" },
        { tone: "sage", name: "Sage kurta", price: "Rs 3,900" },
    ],
    winter: [
        { tone: "maroon", name: "Maroon khaddar", price: "Rs 5,200" },
        { tone: "indigo", name: "Indigo khaddar", price: "Rs 5,200" },
        { tone: "teal", name: "Teal khaddar", price: "Rs 5,400" },
    ],
}
const move = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }

export function StoreView({ changes, className }: { changes: readonly Change[]; className?: string }) {
    const has = (c: Change) => changes.includes(c)
    const order: ("summer" | "winter")[] = has("move") ? ["winter", "summer"] : ["summer", "winter"]
    return (
        <div className={cn("flex h-full flex-col bg-white text-ink", className)}>
            <AnimatePresence initial={false}>
                {has("banner") && (
                    <motion.p initial={{ height: 0 }} animate={{ height: 34 }} exit={{ height: 0 }} transition={move} className="flex shrink-0 items-center justify-center overflow-hidden bg-[#84344A] text-[12.5px] font-medium text-white">
                        Winter sale, 20% off
                    </motion.p>
                )}
            </AnimatePresence>
            <p className="flex h-[46px] shrink-0 items-center gap-4 border-b border-line-soft px-4 text-[12.5px] sm:px-5">
                <b className="mr-auto text-[15px] font-semibold">Mehr Studio</b>
                <span>Shop</span>
                <span>Sale</span>
                <ShoppingBag className="h-4 w-4" aria-hidden />
            </p>
            <div className="flex min-h-0 flex-1 flex-col gap-4 px-4 py-4 sm:px-5">
                {order.map((shelf) => (
                    <motion.div layout="position" key={shelf} transition={move}>
                        <p className="mb-2.5 flex items-center justify-between gap-2">
                            <b className="text-[15px] font-semibold leading-[20px]">{shelf === "summer" ? "Summer kurtas" : has("move") ? "New for winter" : "Winter khaddar"}</b>
                            <span className="rounded-[7px] px-2.5 py-1 text-[11.5px] font-medium text-white transition-colors duration-500" style={{ backgroundColor: has("colour") ? "#84344A" : "#242424" }}>
                                Shop all
                            </span>
                        </p>
                        <ul className="grid grid-cols-3 gap-2.5">
                            {shelves[shelf].map((p) => {
                                const sale = has("price") && p.name === "Teal kurta"
                                return (
                                    <li key={p.name} className="min-w-0 text-[11.5px] leading-[16px] sm:text-[12.5px]">
                                        <span className="relative block rounded-[10px] bg-[#f4f2ef] py-2">
                                            <KurtaArt tone={p.tone} className="mx-auto h-[92px] sm:h-[104px]" />
                                            {sale && <span className="absolute left-1.5 top-1.5 rounded-full bg-[#84344A] px-1.5 text-[10px] font-medium leading-[16px] text-white">Sale</span>}
                                        </span>
                                        <span className="mt-1.5 block truncate">{p.name}</span>
                                        <b className="block font-semibold tabular-nums">
                                            {sale ? "Rs 4,000" : p.price}
                                            {sale && <s className="ml-1 font-normal text-ink-subtle max-sm:hidden">4,500</s>}
                                        </b>
                                    </li>
                                )
                            })}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
