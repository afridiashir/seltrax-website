"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowLeft, Check, Menu, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"
import { kurtas } from "./demo-data"
import { KurtaArt } from "./product-art"

/* A sample shop on a customer's phone: look, open the shawl, order it. */
export type ShopPage = "home" | "product" | "checkout" | "done"

const button = "relative flex h-[42px] w-full items-center justify-center rounded-[12px] bg-ink text-[13px] font-medium text-white transition-transform active:scale-[0.98]"

export function StoreDemo({ page, onPage, onOrder, stock }: { page: ShopPage; onPage: (page: ShopPage) => void; onOrder: () => void; stock: number }) {
    const back = page === "product" ? "home" : page === "checkout" ? "product" : null

    return (
        <div className="flex h-full flex-col">
            <p className="flex shrink-0 items-center justify-between px-5 pb-1 pt-3 text-[11px] font-semibold">
                9:41 <span className="absolute left-1/2 top-2 h-[21px] w-[72px] -translate-x-1/2 rounded-full bg-black" /> 5G
            </p>
            <div className="mt-1 flex h-9 shrink-0 items-center justify-between px-4 text-[14px] font-semibold">
                {back ? (
                    <button type="button" aria-label="Back" onClick={() => onPage(back)} className="-ml-2 grid h-9 w-9 place-items-center">
                        <ArrowLeft className="h-4 w-4" />
                    </button>
                ) : (
                    <Menu className="h-4 w-4" />
                )}
                {page === "checkout" ? "Checkout" : "Mehr Studio"}
                <ShoppingBag className="h-4 w-4" />
            </div>
            <div key={page} className="min-h-0 flex-1 motion-safe:animate-[card-in_0.3s_ease-out]">
                {page === "home" && <Home onOpen={() => onPage("product")} />}
                {page === "product" && <Product stock={stock} onBuy={() => onPage("checkout")} />}
                {page === "checkout" && <Checkout onOrder={onOrder} />}
                {page === "done" && <Done onMore={() => onPage("home")} />}
            </div>
        </div>
    )
}

function Home({ onOpen }: { onOpen: () => void }) {
    return (
        <>
            <button type="button" onClick={onOpen} className="relative mt-1 block h-[158px] w-full text-left">
                <Image src="/photos/shawl.jpg" alt="" fill sizes="262px" className="object-cover" />
                <span className="absolute inset-0 bg-black/35" />
                <span className="absolute inset-x-4 bottom-3.5 text-white">
                    <span className="block text-[19px] font-semibold leading-tight">Handwoven shawls</span>
                    <span className="relative mt-2 inline-flex h-7 items-center rounded-full bg-white px-3 text-[11px] font-medium text-ink">
                        Shop now <span className="demo-next" />
                    </span>
                </span>
            </button>
            <div className="grid grid-cols-2 gap-2.5 p-3.5">
                {kurtas.map((p) => (
                    <div key={p.name}>
                        <span className="grid h-[104px] place-items-center rounded-[10px] bg-sunken">
                            <KurtaArt tone={p.tone} className="h-[86%] w-[86%]" />
                        </span>
                        <p className="mt-1.5 truncate text-[11px] font-medium">{p.name}</p>
                        <p className="text-[11px] text-ink-subtle">{p.price}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

function Product({ stock, onBuy }: { stock: number; onBuy: () => void }) {
    return (
        <>
            <div className="relative mt-1 h-[236px]">
                <Image src="/photos/shawl.jpg" alt="A handwoven shawl" fill sizes="262px" className="object-cover" />
            </div>
            <div className="p-4 text-[12px]">
                <p className="text-[17px] font-semibold leading-tight">Handwoven shawl</p>
                <p className="mt-1 text-[15px] font-medium">Rs 4,999</p>
                <p className="mt-2 text-ink-subtle">Free size, in rust. {stock} left in stock.</p>
                <button type="button" onClick={onBuy} className={cn(button, "mt-5")}>
                    Order now <span className="demo-next" />
                </button>
                <p className="mt-2.5 text-center text-[11px] text-ink-subtle">Cash on delivery. Free delivery.</p>
            </div>
        </>
    )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
    return (
        <p className="rounded-[10px] border border-line px-3 py-2">
            <span className="block text-[10px] text-ink-subtle">{label}</span>
            {children}
        </p>
    )
}

function Checkout({ onOrder }: { onOrder: () => void }) {
    return (
        <div className="space-y-2 px-4 pt-2 text-[12px]">
            <Field label="Name">Hina Raza</Field>
            <Field label="Phone">0300 1234567</Field>
            <Field label="Address">House 12, Street 4, Gulberg, Lahore</Field>
            <p className="flex items-center gap-2 rounded-[10px] border border-ink px-3 py-3 font-medium">
                <span className="h-3.5 w-3.5 rounded-full border-4 border-ink" /> Cash on delivery
            </p>
            <div className="space-y-1.5 px-1 py-2">
                <p className="flex justify-between text-ink-subtle">
                    Handwoven shawl × 1 <span>Rs 4,999</span>
                </p>
                <p className="flex justify-between text-ink-subtle">
                    Delivery <span>Free</span>
                </p>
                <p className="flex justify-between border-t border-line pt-2 text-[14px] font-semibold">
                    Total <span>Rs 4,999</span>
                </p>
            </div>
            <button type="button" onClick={onOrder} className={button}>
                Place order <span className="demo-next" />
            </button>
        </div>
    )
}

function Done({ onMore }: { onMore: () => void }) {
    return (
        <div className="flex h-full flex-col items-center justify-center px-6 pb-16 text-center text-[12px]">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-[#10B981] text-white">
                <Check className="h-7 w-7" strokeWidth={2.6} />
            </span>
            <p className="mt-4 text-[18px] font-semibold">Thank you, Hina!</p>
            <p className="mt-1.5 text-ink-subtle">Order #1042 is placed. Pay Rs 4,999 when it arrives.</p>
            <button type="button" onClick={onMore} className="mt-5 font-medium underline underline-offset-4">
                Back to the shop
            </button>
        </div>
    )
}
