"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowLeft, Check, Lock, Menu, ShoppingBag, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { KurtaArt } from "@/components/home/product-art"

/* What a shopper sees on their phone, from the ad to the order. Each screen's
   main button moves on to the next one. */

const suit = "/photos/velvet-suit.jpg"
const button = "flex h-[42px] w-full items-center justify-center gap-1.5 text-[13px] font-semibold"

const Time = ({ light }: { light?: boolean }) => (
    <p className={cn("relative flex shrink-0 items-center justify-between px-5 pb-1 pt-3 text-[11px] font-semibold", light && "text-white")}>
        9:41 <span aria-hidden className="absolute left-1/2 top-2 h-[21px] w-[72px] -translate-x-1/2 rounded-full bg-black" /> 5G
    </p>
)

const Bar = ({ back }: { back?: boolean }) => (
    <p className="flex h-10 shrink-0 items-center justify-between border-b border-line-soft px-4 text-[14px] font-semibold">
        {back ? <ArrowLeft className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
        Mehr Studio
        <ShoppingBag className="h-4 w-4" aria-hidden />
    </p>
)

export function Journey({ step, onStep }: { step: number; onStep: (step: number) => void }) {
    const next = () => onStep((step + 1) % 4)
    return (
        <div key={step} className="flex h-full flex-col motion-safe:animate-[card-in_0.3s_ease-out]">
            {step === 0 && <Ad onNext={next} />}
            {step === 1 && <Product onNext={next} />}
            {step === 2 && <Form onNext={next} onClose={() => onStep(1)} />}
            {step === 3 && <Thanks onNext={next} />}
        </div>
    )
}

function Ad({ onNext }: { onNext: () => void }) {
    return (
        <>
            <Time />
            <p className="flex items-center gap-2.5 px-3.5 py-2.5 text-[12px] leading-[15px]">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#3b1b57] text-[13px] font-semibold text-white">M</span>
                <span>
                    <b className="block font-semibold">mehr.studio</b>
                    <span className="text-ink-subtle">Sponsored</span>
                </span>
            </p>
            <div className="relative min-h-0 flex-1">
                <Image src={suit} alt="A purple velvet suit with gold embroidery" fill sizes="262px" className="object-cover object-top" priority />
            </div>
            <button type="button" onClick={onNext} className={cn(button, "shrink-0 justify-between bg-[#3b1b57] px-4 text-white")}>
                Shop now <span aria-hidden>›</span>
            </button>
            <p className="shrink-0 px-3.5 pb-6 pt-3 text-[12px] leading-[17px]">
                <b className="font-semibold">mehr.studio</b> Winter velvet is here. Cash on delivery all over Pakistan.
            </p>
        </>
    )
}

const shots = ["object-cover object-top", "object-cover scale-[2.3] origin-[72%_88%]", "object-cover scale-[1.9] origin-[30%_82%]"]

function Product({ onNext }: { onNext: () => void }) {
    const strip = React.useRef<HTMLDivElement>(null)
    const [shot, setShot] = React.useState(0)
    return (
        <>
            <Time />
            <Bar back />
            <div className="relative min-h-0 flex-1">
                <div
                    ref={strip}
                    tabIndex={0}
                    aria-label="Product photos, swipe to see more"
                    onScroll={(e) => setShot(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
                    className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
                >
                    {shots.map((s, i) => (
                        <span key={s} className="relative h-full w-full shrink-0 snap-center overflow-hidden">
                            <Image src={suit} alt={i ? "" : "Velvet suit"} fill sizes="480px" className={s} />
                        </span>
                    ))}
                </div>
                <div className="absolute inset-x-0 bottom-1 flex justify-center">
                    {shots.map((s, i) => (
                        <button key={s} type="button" aria-label={`Photo ${i + 1}`} aria-pressed={i === shot} onClick={() => strip.current?.scrollTo({ left: i * strip.current.clientWidth, behavior: "smooth" })} className="grid h-7 w-6 place-items-center">
                            <span className={cn("h-2 rounded-full bg-white shadow transition-all", i === shot ? "w-4" : "w-2 opacity-70")} />
                        </button>
                    ))}
                </div>
            </div>
            <div className="shrink-0 px-4 pb-5 pt-3 text-[12px]">
                <p className="flex items-baseline justify-between text-[16px] font-semibold">
                    Velvet suit <span className="text-[15px]">Rs 4,999</span>
                </p>
                <p className="mt-2 flex gap-1.5">
                    {["S", "M", "L"].map((s) => (
                        <span key={s} className={cn("grid h-8 w-10 place-items-center border", s === "M" ? "border-ink font-semibold" : "border-line text-ink-subtle")}>
                            {s}
                        </span>
                    ))}
                </p>
                <p className={cn(button, "mt-3 border border-ink")}>Add to cart</p>
                <button type="button" onClick={onNext} className={cn(button, "mt-2 bg-ink text-white")}>
                    Buy now
                </button>
            </div>
        </>
    )
}

const form = [
    ["Name", "Hina Raza"],
    ["Phone", "0300 1234567"],
    ["Address", "House 12, Street 4, Gulberg"],
    ["City", "Lahore"],
]

function Form({ onNext, onClose }: { onNext: () => void; onClose: () => void }) {
    return (
        <div className="relative flex h-full flex-col">
            <Image src={suit} alt="" fill sizes="262px" className="object-cover object-top brightness-[0.35]" />
            <Time light />
            <div className="relative m-auto w-[224px] bg-white p-4 text-[12px]">
                <button type="button" aria-label="Close" onClick={onClose} className="absolute right-1.5 top-1.5 grid h-9 w-9 place-items-center text-ink-subtle">
                    <X className="h-4 w-4" />
                </button>
                <p className="text-[15px] font-semibold">Quick checkout</p>
                <p className="mt-3 flex items-center gap-2.5 border-b border-line-soft pb-3">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden">
                        <Image src={suit} alt="" fill sizes="44px" className="object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1 font-medium">
                        Velvet suit <span className="block font-normal text-ink-subtle">M</span>
                    </span>
                    Rs 4,999
                </p>
                <div className="mt-3 space-y-1.5">
                    {form.map(([k, v]) => (
                        <p key={k} className="truncate border border-line px-2.5 py-[7px]">
                            <span className="sr-only">{k}: </span>
                            {v}
                        </p>
                    ))}
                    <p className="flex items-center gap-2 border border-line px-2.5 py-2 font-medium">
                        <span aria-hidden className="h-3.5 w-3.5 rounded-full border-4 border-ink" /> Cash on delivery
                    </p>
                </div>
                <p className="mt-3 flex justify-between font-semibold">
                    Total <span>Rs 4,999</span>
                </p>
                <button type="button" onClick={onNext} className={cn(button, "mt-3 bg-ink text-white")}>
                    <Lock className="h-3.5 w-3.5" aria-hidden /> Place order
                </button>
            </div>
        </div>
    )
}

function Thanks({ onNext }: { onNext: () => void }) {
    return (
        <>
            <Time />
            <Bar />
            <div className="flex flex-1 flex-col items-center justify-center px-5 pb-8 text-center text-[12px] leading-[17px]">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#10B981] text-white">
                    <Check className="h-7 w-7" strokeWidth={2.6} aria-hidden />
                </span>
                <p className="mt-4 text-[18px] font-semibold">Thank you, Hina!</p>
                <p className="mt-1.5 text-ink-subtle">Order #1042 is confirmed.</p>
                <p className="mt-5 flex w-full items-center gap-3 border border-line p-3 text-left">
                    <span className="relative h-12 w-10 shrink-0 overflow-hidden">
                        <Image src={suit} alt="" fill sizes="40px" className="object-cover object-top" />
                    </span>
                    <span>
                        <b className="block font-semibold">Velvet suit, M</b>
                        Rs 4,999, cash on delivery
                    </span>
                </p>
                <button type="button" onClick={onNext} className="mt-4 h-9 font-medium underline underline-offset-4">
                    See it again
                </button>
            </div>
        </>
    )
}

/* The same shop's home page, drawn with the seller's phone settings. */
const kurtas = [
    { tone: "teal", name: "Teal kurta", price: "Rs 4,500" },
    { tone: "maroon", name: "Maroon kurta", price: "Rs 4,200" },
    { tone: "indigo", name: "Indigo kurta", price: "Rs 3,900" },
    { tone: "rose", name: "Rose kurta", price: "Rs 3,600" },
    { tone: "sage", name: "Sage kurta", price: "Rs 3,800" },
    { tone: "teal", name: "Teal kurta, long", price: "Rs 4,900" },
] as const

export type Look = { photo: "computer" | "phone"; tall: boolean; row: 1 | 2 | 3 }

export function HomeScreen({ photo, tall, row }: Look) {
    return (
        <div className="flex h-full flex-col">
            <Time />
            <Bar />
            <div className="relative shrink-0 overflow-hidden transition-[height] duration-500" style={{ height: tall ? 250 : 150 }}>
                <Image src={suit} alt="" fill sizes="700px" className={cn("object-cover transition-transform duration-500", photo === "phone" ? "object-[50%_12%]" : "origin-[8%_60%] scale-[2.6]")} />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute inset-x-4 bottom-3.5 text-white">
                    <b className="block text-[18px] font-semibold leading-tight">Winter velvet</b>
                    <span className="mt-2 inline-flex h-7 items-center bg-white px-3 text-[11px] font-semibold text-ink">Shop now</span>
                </span>
            </div>
            <div className="grid gap-2.5 p-3.5" style={{ gridTemplateColumns: `repeat(${row}, minmax(0, 1fr))` }}>
                {kurtas.map((k) => (
                    <div key={k.name} className="min-w-0 text-[11px] leading-[15px]">
                        <span className="grid place-items-center bg-sunken py-2">
                            <KurtaArt tone={k.tone} className={row === 1 ? "h-[150px]" : row === 2 ? "h-[88px]" : "h-[58px]"} />
                        </span>
                        <span className="mt-1.5 block truncate font-medium">{k.name}</span>
                        <span className="block text-ink-subtle">{k.price}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
