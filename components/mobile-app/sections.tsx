"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Bell, Boxes, ChartNoAxesColumn, Fingerprint, MapPinned, Minus, Monitor, Moon, Newspaper, PackageSearch, Plus, Shapes, ShoppingCart, Star, Store, TicketPercent, Truck, Undo2, UserRound, Undo } from "lucide-react"
import { cn } from "@/lib/utils"
import { AppDemo, type AppPage } from "@/components/home/app-demo"
import { Chat, LockScreen } from "@/components/home/app-screens"
import { HomeNavbar } from "@/components/home/navbar"
import { Phone } from "@/components/home/phone"
import { ButtonLink, Container, Photo, Reveal, SectionBadge, h2Class, leadClass, sectionClass, titleClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { AndroidButton } from "./android-button"
import { CheckoutsScreen, CouponsScreen, CustomerScreen, DeliveredScreen, InventoryScreen, LiveScreen, ShipScreen } from "./screens"

/* ---- Hero: a working phone, joined to the parts of the app -------------- */

type Part = { id: string; title: string; desc: string; icon: React.ElementType; screen?: React.ReactNode; page?: AppPage }

const left: Part[] = [
    { id: "home", title: "Today's sales", desc: "Sales, visitors and average order", icon: ChartNoAxesColumn, page: "home" },
    { id: "orders", title: "Orders", desc: "Open, edit, confirm or refund", icon: ShoppingCart, page: "orders" },
    { id: "ship", title: "Courier booking", desc: "The tracking number comes back by itself", icon: Truck, screen: <ShipScreen /> },
    { id: "live", title: "Live View", desc: "Who is in your store right now", icon: MapPinned, screen: <LiveScreen /> },
]
const right: Part[] = [
    { id: "stock", title: "Stock", desc: "What's low and what's sold out", icon: Boxes, screen: <InventoryScreen /> },
    { id: "customers", title: "Customers", desc: "Call or WhatsApp in one tap", icon: UserRound, screen: <CustomerScreen /> },
    { id: "checkouts", title: "Left without buying", desc: "Send them their cart on WhatsApp", icon: Undo2, screen: <CheckoutsScreen /> },
    { id: "coupons", title: "Coupons", desc: "Codes, offers and free shipping", icon: TicketPercent, screen: <CouponsScreen /> },
]
const parts = [...left, ...right]

export function AppHero() {
    const [id, setId] = React.useState("home")
    const [page, setPage] = React.useState<AppPage>("home")
    const [confirmed, setConfirmed] = React.useState(false)
    const current = parts.find((p) => p.id === id)!

    const open = (p: Part) => {
        setId(p.id)
        if (p.page) setPage(p.page)
    }
    // Moving around inside the phone moves the picked part with it.
    const go = (to: AppPage) => {
        setPage(to)
        setId(to === "orders" || to === "order" ? "orders" : "home")
    }

    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        Your whole shop,
                        <br />
                        in your hand.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[560px] text-balance")}>Orders, couriers, stock and customers, all from your phone. Pick a part and it opens.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <AndroidButton className="h-10 rounded-[11px]" />
                        <ButtonLink href="#one-order" light className="lg:h-10">
                            See an order on it
                        </ButtonLink>
                    </div>
                </div>

                {/* Phones and tablets: the parts as a row above the phone. */}
                <div className="mt-9 lg:hidden">
                    <div role="group" aria-label="Parts of the app" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
                        {parts.map((p) => (
                            <button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => open(p)} className={cn("inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors", p.id === id ? "border-ink bg-ink text-white" : "border-line bg-white")}>
                                <p.icon className="h-4 w-4" aria-hidden /> {p.title}
                            </button>
                        ))}
                    </div>
                    <p className="mt-3 text-center text-[14px] text-ink-subtle">{current.desc}</p>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_66px_270px_66px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_106px_270px_106px_minmax(0,1fr)]">
                    <PartList items={left} picked={id} onPick={open} />
                    <Wires count={4} rows="left" picked={left.findIndex((p) => p.id === id)} />
                    <div className="relative mx-auto h-[560px] w-[270px]">
                        <Phone className="w-[270px]">
                            <div key={current.page ? "demo" : id} className="h-full motion-safe:animate-[card-in_0.3s_ease-out]">
                                {current.screen ?? <AppDemo page={page} onPage={go} confirmed={confirmed} onConfirm={() => setConfirmed(true)} stock={3} />}
                            </div>
                        </Phone>
                    </div>
                    <Wires count={4} rows="right" picked={right.findIndex((p) => p.id === id)} />
                    <PartList items={right} picked={id} onPick={open} />
                </div>
                <p className="mt-6 text-center text-[13px] text-ink-subtle">A sample shop. The screens work, so tap around.</p>
            </Container>
        </section>
    )
}

function PartList({ items, picked, onPick }: { items: Part[]; picked: string; onPick: (p: Part) => void }) {
    return (
        <ul className="hidden auto-rows-fr lg:grid">
            {items.map((p) => {
                const on = p.id === picked
                return (
                    <li key={p.id} className="flex items-center">
                        <button type="button" aria-pressed={on} onClick={() => onPick(p)} className={cn("flex w-full items-center gap-3.5 rounded-[18px] border bg-white p-4 text-left shadow-key transition-colors", on ? "border-ink" : "border-line hover:border-[#a9adb6]")}>
                            <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-[11px] transition-colors", on ? "bg-ink text-white" : "bg-sunken text-ink")}>
                                <p.icon className="h-[19px] w-[19px]" aria-hidden />
                            </span>
                            <span className="min-w-0">
                                <span className="block text-[16px] font-semibold leading-[22px]">{p.title}</span>
                                <span className="block text-[13px] leading-[17px] text-ink-subtle">{p.desc}</span>
                            </span>
                        </button>
                    </li>
                )
            })}
        </ul>
    )
}

/* ---- One order, all of it on the phone ----------------------------------- */

const newOrder = { time: "10:21", date: "Sat, Dec 12", title: "New order received", body: "Order #1042, Rs 4,999." }

const steps: { at: string; title: string; desc: string; screen: React.ReactNode }[] = [
    { at: "10:21", title: "Your phone rings with a new order", desc: "Orders have their own sound, so you know what it is without looking. Tap the alert and the order opens.", screen: <LockScreen beat={1} notice={newOrder} /> },
    { at: "10:24", title: "You check with Hina on WhatsApp", desc: "Her number is on the order, with a call and a WhatsApp button beside it. She says yes, and you tap Confirm Order.", screen: <Chat answered /> },
    { at: "10:26", title: "You book the courier", desc: "Choose TCS or any courier you've connected. The address is already filled in, and the tracking number is saved on the order.", screen: <ShipScreen start /> },
    { at: "Two days later", title: "It reaches her", desc: "The order keeps its full history, so you can always see what happened and when.", screen: <DeliveredScreen /> },
]

export function OneOrder() {
    const [step, setStep] = React.useState(0)
    return (
        <section id="one-order" className={cn(sectionClass, "scroll-mt-10")}>
            <Container>
                <Reveal>
                    <SectionBadge>Order #1042</SectionBadge>
                    <h2 className={h2Class}>
                        A whole order,
                        <br />
                        without a laptop.
                    </h2>
                </Reveal>
                <div className="mt-10 grid grid-cols-1 lg:mt-[60px] lg:grid-cols-2 lg:gap-[58px]">
                    <ol className="relative">
                        <span aria-hidden className="absolute bottom-0 left-[17px] top-4 w-[2px] -translate-x-1/2 bg-line lg:bottom-[215px] lg:top-[215px]" />
                        {steps.map((s, i) => (
                            <motion.li
                                key={s.title}
                                onViewportEnter={() => setStep(i)}
                                viewport={{ margin: "-50% 0px -50% 0px" }}
                                className="relative pb-12 pl-[56px] last:pb-0 lg:flex lg:h-[430px] lg:flex-col lg:justify-center lg:pb-0"
                            >
                                <span aria-hidden className={cn("absolute left-0 top-0 grid h-[34px] w-[34px] place-items-center rounded-full bg-ink text-[14px] font-semibold text-white ring-[6px] ring-canvas transition-colors duration-300 lg:top-1/2 lg:-translate-y-1/2", i > step && "lg:bg-line lg:text-ink-subtle")}>
                                    {i + 1}
                                </span>
                                <div className={cn("transition-opacity duration-300", i !== step && "lg:opacity-40")}>
                                    <p className="pt-1 text-[14px] font-medium text-mark lg:pt-0">{s.at}</p>
                                    <h3 className="mt-1 text-balance text-[22px] leading-[28px] lg:text-[30px] lg:leading-[36px]">{s.title}</h3>
                                    <p className="mt-2.5 max-w-[440px] text-[15px] leading-[22px] text-ink-soft lg:text-[17px] lg:leading-[25px]">{s.desc}</p>
                                </div>
                                <div aria-hidden inert className="relative mt-5 h-[400px] overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#eaf3ff,#a9ccff)] lg:hidden">
                                    <Phone className="left-1/2 top-7 w-[270px] -translate-x-1/2 max-[380px]:scale-[0.94]">{s.screen}</Phone>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                    <div className="hidden lg:block">
                        <div aria-hidden inert className="sticky top-[100px] h-[660px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#eaf3ff,#a9ccff)]">
                            {[420, 620, 840, 1080].map((size) => (
                                <span key={size} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25" style={{ width: size, height: size }} />
                            ))}
                            <Phone className="left-1/2 top-[50px] w-[270px] -translate-x-1/2">
                                <AnimatePresence mode="popLayout" initial={false}>
                                    <motion.div key={step} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="h-full w-full">
                                        {steps[step].screen}
                                    </motion.div>
                                </AnimatePresence>
                            </Phone>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

/* ---- One change, everywhere ------------------------------------------------ */

export function InStep() {
    const [stock, setStock] = React.useState(3)
    const out = stock === 0
    const change = (by: number) => setStock((n) => Math.max(0, Math.min(20, n + by)))
    const shown = (
        <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={stock} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="inline-block tabular-nums">
                {stock}
            </motion.span>
        </AnimatePresence>
    )

    const places = [
        {
            icon: Store,
            name: "Your online store",
            body: (
                <span className={cn("grid h-10 w-[132px] place-items-center rounded-[9px] text-[14px] font-semibold transition-colors", out ? "bg-line text-ink-subtle" : "bg-ink text-white")}>{out ? "Sold out" : "Add to cart"}</span>
            ),
            note: out ? "Nobody can order what you don't have" : "Customers can order it",
        },
        {
            icon: Monitor,
            name: "Your computer",
            body: <span className="text-[22px] font-semibold leading-[28px]">{shown} in stock</span>,
            note: "The same number in the dashboard",
        },
        {
            icon: UserRound,
            name: "Your team's phones",
            body: <span className="text-[22px] font-semibold leading-[28px]">{shown} in stock</span>,
            note: "Each person signs in with their own login",
        },
    ]

    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <SectionBadge>One shop</SectionBadge>
                    <h2 className={h2Class}>
                        Change it on your phone.
                        <br />
                        It changes everywhere.
                    </h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[560px] text-balance text-center")}>Try it: sell the last shawls and watch your store.</p>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[400px_110px_minmax(0,1fr)]">
                    <div className="self-center rounded-[26px] border border-ink bg-white p-5 shadow-float sm:p-6">
                        <p className="text-[14px] text-ink-subtle">In the app</p>
                        <p className="text-[19px] font-semibold leading-[26px]">Update stock</p>
                        <div className="mt-4 flex items-center gap-3.5 rounded-[16px] bg-sunken p-3">
                            <Image src="/photos/shawl.jpg" alt="" width={60} height={60} className="h-[60px] w-[60px] rounded-[12px] object-cover" />
                            <span>
                                <b className="block text-[16px] font-semibold leading-[22px]">Handwoven shawl</b>
                                <span className="text-[14px] text-ink-subtle">Maroon, Rs 4,999</span>
                            </span>
                        </div>
                        <div className="mt-5 flex items-center justify-between">
                            <button type="button" aria-label="One less" disabled={out} onClick={() => change(-1)} className="grid h-14 w-14 place-items-center rounded-[16px] border border-line shadow-key transition-colors hover:bg-surface disabled:opacity-40">
                                <Minus className="h-5 w-5" />
                            </button>
                            <span aria-live="polite" className="font-heading text-[56px] leading-[64px]">{shown}</span>
                            <button type="button" aria-label="One more" onClick={() => change(1)} className="grid h-14 w-14 place-items-center rounded-[16px] border border-line shadow-key transition-colors hover:bg-surface">
                                <Plus className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                    <Wires key={stock} count={3} rows="right" out />
                    <span aria-hidden className="mx-auto h-8 w-[2px] bg-ink lg:hidden" />
                    <ul className="grid auto-rows-fr grid-cols-1 gap-2 lg:gap-0">
                        {places.map((p) => (
                            <li key={p.name} className="lg:py-[6px]">
                                <div className="flex h-full min-h-[112px] items-center gap-4 rounded-[20px] border border-line bg-white px-5 py-4 shadow-key max-sm:flex-wrap sm:px-6">
                                    <p.icon className="h-6 w-6 shrink-0" strokeWidth={1.7} aria-hidden />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[17px] font-semibold leading-[23px]">{p.name}</p>
                                        <p className="text-[13px] leading-[18px] text-ink-subtle">{p.note}</p>
                                    </div>
                                    <div className="shrink-0 text-right">{p.body}</div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- The rest of the app ---------------------------------------------------- */

const more: { icon: React.ElementType; title: string; desc: string }[] = [
    { icon: PackageSearch, title: "Products", desc: "Add photos from your phone, set sizes, colours and prices, and publish." },
    { icon: Shapes, title: "Collections", desc: "Choose the products yourself, or set a rule and let it fill." },
    { icon: Star, title: "Reviews", desc: "Approve or reject a review before it goes on your store." },
    { icon: Newspaper, title: "Blog", desc: "Write a post, save it as a draft and publish it when it's ready." },
    { icon: Undo, title: "Returns and refunds", desc: "Enter the courier's return charge and put the item back in stock." },
    { icon: Store, title: "More than one store", desc: "Keep them in one account and switch from your profile." },
    { icon: Fingerprint, title: "Fingerprint sign-in", desc: "Open the app with your fingerprint or face instead of a password." },
    { icon: Moon, title: "Dark mode", desc: "For the orders that come in after midnight." },
]

export function AppMore() {
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <h2 className={h2Class}>Also in the app</h2>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 overflow-hidden rounded-[28px] border border-line lg:mt-[50px]">
                    <ul className="-mb-px -mr-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        {more.map((m) => (
                            <li key={m.title} className="border-b border-r border-line p-5 sm:p-6">
                                <m.icon className="h-[22px] w-[22px]" strokeWidth={1.7} aria-hidden />
                                <h3 className="mt-4 text-[17px] leading-[23px]">{m.title}</h3>
                                <p className="mt-1 text-[14px] leading-[20px] text-ink-subtle">{m.desc}</p>
                            </li>
                        ))}
                    </ul>
                </Reveal>
                <p className="mx-auto mt-5 max-w-[640px] text-balance text-center text-[14px] leading-[20px] text-ink-subtle">
                    You still design pages, read <Link href="/analytics" className="text-ink underline underline-offset-2">reports</Link> and change most settings on a computer, at admin.seltrax.com.
                </p>
            </Container>
        </section>
    )
}

/* ---- Get it ------------------------------------------------------------------ */

const start = [
    { title: "Install the app", desc: "It's called Seltrax on Google Play." },
    { title: "Sign in", desc: "Use the same account as your dashboard." },
    { title: "Allow notifications", desc: "The next order rings your phone." },
]

export function GetApp() {
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal className="grid grid-cols-1 gap-3 rounded-[28px] border border-line p-[11px] lg:grid-cols-2">
                    <div className="flex flex-col justify-center px-3 py-7 sm:px-8 lg:py-10">
                        <h2 className={titleClass}>Three steps to the first ring.</h2>
                        <ol className="relative mt-7 space-y-5">
                            <span aria-hidden className="absolute bottom-6 left-[17px] top-4 w-[2px] -translate-x-1/2 bg-line" />
                            {start.map((s, i) => (
                                <li key={s.title} className="relative flex gap-4">
                                    <span aria-hidden className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-ink text-[14px] font-semibold text-white ring-4 ring-white">
                                        {i === 2 ? <Bell className="h-4 w-4" /> : i + 1}
                                    </span>
                                    <span>
                                        <b className="block text-[17px] font-semibold leading-[23px]">{s.title}</b>
                                        <span className="text-[15px] leading-[21px] text-ink-subtle">{s.desc}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-7 flex flex-wrap items-center gap-2">
                            <AndroidButton className="h-10 rounded-[11px]" />
                        </div>
                    </div>
                    <div className="relative grid h-[380px] place-items-center overflow-hidden rounded-[18px] max-lg:hidden lg:h-[480px]">
                        <Photo src="/photos/lake.jpg" sizes="(min-width: 1024px) 580px, 100vw" />
                        <div className="relative rounded-[26px] bg-white p-6 text-center shadow-float">
                            <Image src="/screens/play-store-qr.svg" alt="QR code that opens Seltrax on Google Play" width={210} height={210} unoptimized className="mx-auto" />
                            <p className="mt-4 text-[17px] font-semibold leading-[23px]">Scan with your phone</p>
                            <p className="text-[14px] text-ink-subtle">It opens Google Play</p>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- FAQ ---------------------------------------------------------------------- */

const faqs = [
    { q: "Is there an app for iPhone?", a: "Not yet, the app is for Android. On an iPhone, open admin.seltrax.com in your browser. The dashboard fits a phone screen." },
    { q: "Does the app cost extra?", a: "No. It's part of the one Seltrax plan, for you and everyone on your team." },
    { q: "Can my staff use it?", a: "Yes. Each person signs in with their own account and sees the stores you've added them to." },
    { q: "Which couriers can I book from the app?", a: "The ones you've connected in your dashboard, such as TCS, Leopards or M&P. If you booked somewhere else, you can type in the courier and tracking number yourself." },
    { q: "Why don't I hear new orders?", a: "Check that notifications are allowed for Seltrax in your phone's settings, and that the phone isn't on silent." },
]

export function AppFAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 lg:pb-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>Questions about the app</h2>
                    <ul className="mt-8 rounded-2xl border border-line bg-white px-5 shadow-card lg:px-7">
                        {faqs.map((f, i) => {
                            const on = open === i
                            return (
                                <li key={f.q} className={cn(i > 0 && "border-t border-line-soft")}>
                                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-start gap-3 py-4 text-left text-[15px] font-medium transition-colors hover:text-ink-muted">
                                        <span className="flex-1">{f.q}</span>
                                        <span aria-hidden className="mt-0.5 text-[18px] leading-none text-ink-subtle transition-transform" style={{ transform: on ? "rotate(45deg)" : "none" }}>+</span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                                                <p className="pb-5 pr-6 text-[15px] leading-relaxed text-ink-muted">{f.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            )
                        })}
                    </ul>
                </Reveal>
            </section>
        </Container>
    )
}
