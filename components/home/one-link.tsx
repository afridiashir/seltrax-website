"use client"

import * as React from "react"
import { ChevronRight, CircleCheck, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { KurtaArt } from "./product-art"
import { Container, Photo, Reveal, sectionClass, titleClass } from "./ui"

const steps = [
    { title: "Stop taking orders in the DMs", desc: "Prices, sizes and addresses don't get lost in a chat.", Card: Messages },
    { title: "Send one link to your store", desc: "Put it in your bio, your status and every reply.", Card: ProductLink },
    { title: "Let them check out themselves", desc: "One short page, with cash on delivery already selected.", Card: OrderIn },
]

export function OneLink() {
    const [open, setOpen] = React.useState(2)
    const { Card } = steps[open]

    return (
        <section id="how-it-works" className={cn(sectionClass, "lg:pt-[262px]")}>
            <Container className="grid gap-10 lg:grid-cols-2 lg:gap-x-[58px]">
                <Reveal className="lg:pt-[86px]">
                    <h2 className={titleClass}>
                        One order used
                        <br />
                        to take ten messages.
                        <br />
                        Now it takes one link.
                    </h2>
                    <div className="mt-8 space-y-[7px]">
                        {steps.map((s, i) => {
                            const active = i === open
                            return (
                                <button
                                    key={s.title}
                                    type="button"
                                    aria-expanded={active}
                                    onClick={() => setOpen(i)}
                                    className={cn(
                                        "block w-full rounded-[20px] border px-[22px] text-left transition-colors",
                                        active ? "border-line border-t-[#cfd2d8] border-t-[3px] bg-white pb-[15px] pt-[13px]" : "border-transparent bg-sunken py-4 text-ink-subtle hover:text-ink",
                                    )}
                                >
                                    <span className="block text-[18px] font-semibold leading-[28px] lg:text-[20px]">{s.title}</span>
                                    {active && <span className="mt-1.5 block text-pretty text-[14px] text-ink-subtle">{s.desc}</span>}
                                </button>
                            )
                        })}
                    </div>
                    <p className="mt-8 max-w-[400px] text-[14px] leading-[19px] text-ink-soft lg:mt-9">
                        <b className="font-semibold text-ink">Apna Time Watches</b> keeps the order, the courier booking and the tracking number in one place.
                    </p>
                </Reveal>

                <Reveal delay={0.08} className="relative flex h-[520px] flex-col justify-end overflow-hidden rounded-[20px] p-[18px] sm:h-[600px] lg:h-[660px]">
                    <Photo src="/photos/rail.jpg" sizes="(min-width: 1024px) 560px, 100vw" />
                    <div key={open} className="relative rounded-[18px] bg-white text-[13px] motion-safe:animate-[card-in_0.35s_ease-out]">
                        <Card />
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

function CardHead({ children }: { children: React.ReactNode }) {
    return (
        <p className="flex h-9 items-center gap-1.5 border-b border-line px-4 font-semibold">
            <Zap className="h-3.5 w-3.5" color="#2B7FFF" fill="#2B7FFF" />
            {children}
        </p>
    )
}

const bubble = "w-fit rounded-[9px] bg-sunken px-3 py-2.5"

function Messages() {
    return (
        <>
            <CardHead>Messages</CardHead>
            <div className="space-y-1.5 p-3.5">
                <p className={bubble}>Price please?</p>
                <p className={bubble}>Is medium available?</p>
                <p className={bubble}>Which account do I send it to?</p>
                <p className="px-1 pt-1 text-[12px] text-ink-subtle">And seven more before the address.</p>
            </div>
        </>
    )
}

function ProductLink() {
    return (
        <>
            <CardHead>yourshop.seltrax.com</CardHead>
            <div className="flex items-center gap-4 p-3.5">
                <span className="grid h-[104px] w-[104px] shrink-0 place-items-center rounded-[12px] bg-sunken">
                    <KurtaArt tone="indigo" className="h-[92px] w-[92px]" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold">Embroidered kurta</span>
                    <span className="mt-0.5 block text-ink-subtle">Rs 4,999</span>
                    <span className="mt-2 flex gap-1.5">
                        {["S", "M", "L", "XL"].map((s) => (
                            <span key={s} className={cn("grid h-6 min-w-6 place-items-center rounded-md border border-line px-1.5 text-[11px]", s === "M" && "border-ink bg-ink text-white")}>
                                {s}
                            </span>
                        ))}
                    </span>
                </span>
                <span className="hidden h-9 items-center rounded-[10px] bg-ink px-4 font-medium text-white sm:flex">Buy now</span>
            </div>
        </>
    )
}

function OrderIn() {
    return (
        <>
            <CardHead>New order</CardHead>
            <div className="p-3.5">
                <p className={cn(bubble, "ml-auto")}>Did the kurta sell?</p>
                <p className="mt-3 flex items-center gap-1.5 text-[12px] text-ink-subtle">
                    <CircleCheck className="h-3.5 w-3.5" /> Checked out on a phone <ChevronRight className="h-3 w-3" />
                </p>
                <p className="mt-2.5">
                    Yes. Hina Raza ordered a <b className="font-semibold">medium for Rs 4,999</b>, cash on delivery.
                </p>
                <p className="mt-2.5 rounded-[10px] border border-line px-2.5 py-2 text-[12px] leading-[15px]">
                    Order #1042, Embroidered kurta
                    <span className="block text-ink-subtle">Lahore, not booked yet</span>
                </p>
            </div>
        </>
    )
}
