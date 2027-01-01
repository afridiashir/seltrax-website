"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { Check, PackageX, RotateCw, Truck, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { ConfirmScreen, LockScreen, RefusedScreen } from "./app-screens"
import { Phone } from "./phone"
import { Container, Reveal, sectionClass, titleClass } from "./ui"

/* `soon` marks what the Seltrax app does not do yet. Take it off when the feature ships. */
const steps = [
    { title: "Confirm it before you ship", desc: "See the items, address and total, then message the customer on WhatsApp or call them.", soon: false, Screen: ConfirmScreen },
    { title: "Refused? Your phone tells you", desc: "You'll get a notification, so you know before you open any courier portal.", soon: true, Screen: LockScreen },
    { title: "Try again, or bring it back", desc: "You'll ask for another delivery attempt or reject it from Seltrax, without opening another portal.", soon: true, Screen: RefusedScreen },
]

/* The same order from start to end: which step, how far into it, how many
   stages of the bar are done, and for how long. */
const frames = [
    { step: 0, beat: 0, done: 0, ms: 3200 },
    { step: 0, beat: 1, done: 0, ms: 300 },
    { step: 0, beat: 2, done: 0, ms: 2600 },
    { step: 0, beat: 3, done: 0, ms: 1700 },
    { step: 0, beat: 4, done: 1, ms: 1800 },
    { step: 0, beat: 5, done: 1, ms: 1400 },
    { step: 1, beat: 0, done: 2, ms: 1300 },
    { step: 1, beat: 1, done: 3, ms: 3200 },
    { step: 1, beat: 2, done: 3, ms: 300 },
    { step: 2, beat: 0, done: 3, ms: 2800 },
    { step: 2, beat: 1, done: 3, ms: 300 },
    { step: 2, beat: 2, done: 4, ms: 3600 },
]
/* Where each step comes to rest. */
const rest = [5, 7, 11]

export function AfterOrder() {
    const panel = useRef<HTMLDivElement>(null)
    const visible = useInView(panel, { amount: 0.35 })
    const [n, setN] = useState(rest[0])
    // Plays by itself until the visitor picks a step; then it stays on that one.
    const [picked, setPicked] = useState(false)
    const { step, beat, done } = frames[n]
    const { Screen } = steps[step]

    useEffect(() => {
        if (!visible || (picked && n === rest[step]) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const timer = setTimeout(() => setN((n + 1) % frames.length), frames[n].ms)
        return () => clearTimeout(timer)
    }, [n, step, picked, visible])

    const pick = (i: number) => {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        setPicked(true)
        setN(calm ? rest[i] : frames.findIndex((f) => f.step === i))
    }

    return (
        <section id="how-it-works" className={cn(sectionClass, "lg:pt-[262px]")}>
            <Container className="grid gap-10 lg:grid-cols-2 lg:gap-x-[58px]">
                <Reveal className="lg:pt-[86px]">
                    <h2 className={titleClass}>
                        When a customer
                        <br />
                        refuses a parcel,
                        <br />
                        you hear about it first.
                    </h2>
                    <div className="mt-8 space-y-[7px]">
                        {steps.map((s, i) => {
                            const active = i === step
                            return (
                                <button
                                    key={s.title}
                                    type="button"
                                    aria-expanded={active}
                                    onClick={() => pick(i)}
                                    className={cn(
                                        "block w-full rounded-[20px] border px-[22px] text-left transition-colors",
                                        active ? "border-line border-t-[#cfd2d8] border-t-[3px] bg-white pb-[15px] pt-[13px]" : "border-transparent bg-sunken py-4 text-ink-subtle hover:text-ink",
                                    )}
                                >
                                    <span className="flex flex-wrap items-center gap-x-2.5 text-[18px] font-semibold leading-[28px] lg:text-[20px]">
                                        {s.title}
                                        {s.soon && <span className="rounded-[6px] bg-line px-2 py-0.5 text-[11.5px] font-medium leading-[16px] text-ink-muted">Coming soon</span>}
                                    </span>
                                    {active && <span className="mt-1.5 block min-h-[42px] text-pretty text-[14px] text-ink-subtle">{s.desc}</span>}
                                </button>
                            )
                        })}
                    </div>
                    <p className="mt-8 max-w-[400px] text-[14px] leading-[19px] text-ink-soft lg:mt-9">
                        <b className="font-semibold text-ink">Apna Time Watches</b> keeps the order, the courier booking and the tracking number in one place.
                    </p>
                </Reveal>

                <Reveal delay={0.08}>
                    <div ref={panel} aria-hidden className="relative h-[660px] select-none overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#eaf3ff,#a9ccff)] text-[12px]">
                        {/* Waves, as from a phone that just buzzed. */}
                        {[420, 620, 840, 1080].map((size) => (
                            <span key={size} className="absolute left-1/2 top-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25" style={{ width: size, height: size }} />
                        ))}
                        <Progress done={done} />
                        <Phone className="left-1/2 top-[90px] h-[552px] w-[270px] -translate-x-1/2">
                            <div key={step} className={cn("h-full", step === 2 ? "motion-safe:animate-[app-open_0.4s_ease-out]" : "motion-safe:animate-[card-in_0.35s_ease-out]")}>
                                <Screen beat={beat} />
                            </div>
                        </Phone>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

const stages: { label: string; icon: LucideIcon; tone: string }[] = [
    { label: "Confirmed", icon: Check, tone: "bg-[#3B82F6]" },
    { label: "Shipped", icon: Truck, tone: "bg-[#06B6D4]" },
    { label: "Refused", icon: PackageX, tone: "bg-[#F97316]" },
    { label: "Reattempt", icon: RotateCw, tone: "bg-ink" },
]

/* The order on its way: stays put while the phone below changes. */
function Progress({ done }: { done: number }) {
    return (
        <ol className="absolute inset-x-3 top-3 grid grid-cols-4 rounded-[16px] bg-white px-2 pb-2 pt-2.5 sm:inset-x-[18px] sm:top-[14px]">
            {stages.map(({ label, icon: Icon, tone }, i) => (
                <li key={label} className="relative flex flex-col items-center gap-1 text-[11px] leading-[14px]">
                    {i > 0 && (
                        <span className="absolute right-[calc(50%+14px)] top-[10px] h-[2px] w-[calc(100%-28px)] overflow-hidden rounded-full bg-line">
                            <span className={cn("block h-full origin-left bg-ink transition-transform duration-500", i >= done && "scale-x-0")} />
                        </span>
                    )}
                    <span className={cn("grid h-[22px] w-[22px] place-items-center rounded-full transition-colors duration-500", i < done ? cn(tone, "text-white") : "bg-sunken text-ink-faint")}>
                        <Icon className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <span className={cn("transition-colors duration-500", i < done ? "font-medium text-ink" : "text-ink-subtle")}>{label}</span>
                </li>
            ))}
        </ol>
    )
}
