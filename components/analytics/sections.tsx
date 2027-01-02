"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, Check, Clock3, Undo2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { BrowserWindow } from "@/components/home/browser-window"
import { HomeNavbar } from "@/components/home/navbar"
import { DEMO_URL } from "@/components/home/nav-data"
import { Phone } from "@/components/home/phone"
import { KurtaArt } from "@/components/home/product-art"
import { ButtonLink, Container, Photo, Reveal, SectionBadge, h2Class, leadClass, sectionClass, titleClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { AndroidButton } from "@/components/mobile-app/android-button"
import { ADMIN, Line, rs, series } from "./chart"
import { Dashboard } from "./dashboard"
import { LiveMap } from "./live-map"

/* ---- Hero ---------------------------------------------------------------- */

export function AnalyticsHero() {
    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        From the first visit
                        <br />
                        to the final profit.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance")}>Seltrax follows every order through your shop, so your sales, returns and profit are already worked out.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="#one-order" light>
                            Follow an order
                        </ButtonLink>
                    </div>
                </div>
                <div className="relative mt-10 rounded-[28px] px-2.5 py-5 sm:px-6 sm:py-8 lg:mt-14 lg:px-10 lg:py-12">
                    <Photo src="/photos/desk.jpg" sizes="(min-width: 1242px) 1178px, 100vw" wash priority />
                    <BrowserWindow title="Analytics - Seltrax" address="admin.seltrax.com/analytics" className="relative">
                        <Dashboard />
                    </BrowserWindow>
                </div>
                <p className="mt-4 text-balance text-center text-[13px] text-ink-subtle">Sample figures. Change the dates, or pick a number at the top to see where it comes from.</p>
            </Container>
        </section>
    )
}

/* ---- One order through the analytics ------------------------------------- */

const panel = "w-full rounded-[14px] border border-line bg-white shadow-key"

const stops: { where: string; title: string; desc: string; also: string[]; art: React.ReactNode }[] = [
    {
        where: "Live View",
        title: "Hina opens your store in Lahore",
        desc: "She shows up on the map the moment she arrives. You see who is browsing, who has a full cart and who is checking out.",
        also: ["Visitors right now", "Active carts", "Top pages", "Live activity"],
        art: <Live />,
    },
    {
        where: "Traffic",
        title: "You know what brought her",
        desc: "An Instagram post, a Google search or a link from a friend. See which ones send you buyers.",
        also: ["Referrers", "Campaigns", "Cities", "Pages", "Devices"],
        art: <Sources />,
    },
    {
        where: "Dashboard",
        title: "She orders, and it waits for your yes",
        desc: "A cash on delivery order isn't a sale yet. It stays out of your sales until you confirm it.",
        also: ["Awaiting confirmation", "Value of pending orders"],
        art: <Waiting />,
    },
    {
        where: "Dashboard",
        title: "You confirm, and it counts",
        desc: "Now Rs 4,999 is added to sales, to the product's total and to your average order value.",
        also: ["Gross and net sales", "Top products", "Average order value"],
        art: <Counts />,
    },
    {
        where: "Reports",
        title: "It's delivered, and you see what you made",
        desc: "Add a cost price to your product once. Every order then shows its own profit.",
        also: ["Profit by order", "Profit", "Margin"],
        art: <Made />,
    },
]

function Live() {
    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 py-4 lg:flex-row lg:gap-4">
            <div className="h-[170px] min-h-0 w-full min-w-0 lg:h-full lg:flex-1">
                <LiveMap className="mx-auto" />
            </div>
            <div className="w-full max-w-[250px] space-y-2 text-[12.5px] lg:max-w-[215px]">
                <div className={cn(panel, "px-3 py-2.5 max-lg:absolute max-lg:left-3 max-lg:top-3 max-lg:w-[104px] max-lg:leading-[16px]")}>
                    <p className="flex items-center gap-1.5 text-ink-subtle">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#0F9D58]" /> Visitors right now
                    </p>
                    <p className="text-[24px] font-semibold leading-[30px]">27</p>
                </div>
                <div className={cn(panel, "hidden grid-cols-3 gap-1 p-2 text-center lg:grid text-[10.5px] leading-[13px] text-ink-subtle")}>
                    {[["6", "Active carts"], ["3", "Checking out"], ["2", "Purchased"]].map(([n, l]) => (
                        <span key={l}>
                            <b className="block text-[16px] font-semibold leading-[22px] text-ink">{n}</b>
                            {l}
                        </span>
                    ))}
                </div>
                <div className={cn(panel, "divide-y divide-line px-3 leading-[17px]")}>
                    <p className="py-2">Someone from Lahore viewed <b className="font-semibold">Embroidered kurta</b></p>
                    <p className="py-2">Someone from Multan added to cart <b className="font-semibold">Khaddar shawl</b></p>
                </div>
            </div>
        </div>
    )
}

const sources = {
    Referrers: [["Instagram", 1840], ["Facebook", 1210], ["Google", 960], ["Direct", 540], ["TikTok", 270]],
    Cities: [["Karachi", 1390], ["Lahore", 1275], ["Islamabad", 610], ["Faisalabad", 455], ["Multan", 330]],
    Devices: [["Mobile", 4190], ["Desktop", 540], ["Tablet", 90]],
} as const

function Sources() {
    const [tab, setTab] = React.useState<keyof typeof sources>("Referrers")
    const rows = sources[tab]
    return (
        <div className={cn(panel, "max-w-[350px] p-3")}>
            <div role="group" aria-label="Traffic by" className="flex gap-1">
                {(Object.keys(sources) as (keyof typeof sources)[]).map((t) => (
                    <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)} className={cn("h-8 rounded-[8px] px-2.5 font-medium", t === tab ? "bg-sunken text-ink" : "text-ink-subtle hover:text-ink")}>
                        {t}
                    </button>
                ))}
            </div>
            <ul className="mt-2 min-h-[172px] space-y-1">
                {rows.map(([name, n]) => (
                    <li key={name} className="relative flex h-8 items-center justify-between overflow-hidden rounded-[7px] px-2.5">
                        <motion.span aria-hidden className="absolute inset-y-0 left-0 rounded-[7px]" style={{ background: `${ADMIN}1f` }} initial={{ width: 0 }} whileInView={{ width: `${(n / rows[0][1]) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.5 }} />
                        <span className={cn("relative", name === "Instagram" && "font-semibold")}>{name}</span>
                        <span className="relative tabular-nums text-ink-subtle">{n.toLocaleString("en-PK")}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function OrderRow({ children }: { children: React.ReactNode }) {
    return (
        <p className="flex items-center gap-2.5 border-t border-line px-3 py-2.5">
            <KurtaArt tone="indigo" className="h-9 w-9 shrink-0" />
            <span className="min-w-0 leading-[17px]">
                <b className="block truncate font-semibold">Hina Raza</b>
                <span className="block truncate text-ink-subtle">Order #1042</span>
            </span>
            <span className="ml-auto shrink-0 text-right font-semibold tabular-nums">{children}</span>
        </p>
    )
}

function Waiting() {
    return (
        <div className={cn(panel, "max-w-[330px]")}>
            <div className="px-4 py-3.5">
                <p className="flex items-center gap-1.5 text-ink-soft">
                    <Clock3 className="h-3.5 w-3.5 text-[#b86e00]" /> Awaiting confirmation
                </p>
                <p className="mt-1 text-[26px] font-semibold leading-[32px]">9</p>
                <p className="text-[12px] text-ink-subtle">Rs 28,400 · oldest 3 hours ago</p>
            </div>
            <OrderRow>Rs 4,999</OrderRow>
        </div>
    )
}

const climb = [...series(13, 4, 0.5), 1.55]

function Counts() {
    return (
        <div className={cn(panel, "max-w-[350px] p-4")}>
            <p className="font-medium">Total sales over time</p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 whitespace-nowrap text-[21px] font-semibold tabular-nums">
                Rs 2,543,050 <span className="rounded-full bg-[#E6F4EC] px-2 text-[12px] leading-[20px] text-[#0F7A44]">+ Rs 4,999</span>
            </p>
            <div className="relative mt-4 h-[120px]">
                <Line values={climb} />
                <span aria-hidden className="absolute right-0 top-[14.8%] h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-white" style={{ background: ADMIN }} />
            </div>
        </div>
    )
}

function Made() {
    return (
        <div className={cn(panel, "max-w-[330px]")}>
            <p className="px-3 py-2.5 font-medium">Profit by order</p>
            <OrderRow>
                <span className="inline-flex items-center gap-1 font-medium text-[#0F7A44]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} /> Delivered
                </span>
            </OrderRow>
            {[["Sales", 4999], ["Cost", -2800]].map(([l, n]) => (
                <p key={l} className="flex justify-between border-t border-line px-3 py-2 text-ink-subtle">
                    {l} <span className="tabular-nums text-ink">{rs(Number(n))}</span>
                </p>
            ))}
            <p className="flex justify-between border-t border-line px-3 py-2.5 font-semibold">
                Net profit <span className="tabular-nums text-[#0F7A44]">Rs 2,199 · 44%</span>
            </p>
        </div>
    )
}

export function OneOrder() {
    const list = React.useRef<HTMLOListElement>(null)
    const { scrollYProgress } = useScroll({ target: list, offset: ["start 62%", "end 62%"] })
    const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

    return (
        <section id="one-order" className={cn(sectionClass, "scroll-mt-10")}>
            <Container>
                <Reveal>
                    <SectionBadge>Follow order #1042</SectionBadge>
                    <h2 className={h2Class}>
                        One order, seen
                        <br />
                        from start to finish.
                    </h2>
                </Reveal>
                <ol ref={list} className="relative mt-10 space-y-10 md:space-y-6 lg:mt-[60px]">
                    <span aria-hidden className="absolute bottom-0 left-[17px] top-0 w-[2px] -translate-x-1/2 overflow-hidden rounded-full bg-line md:left-1/2">
                        <motion.span className="block h-full w-full origin-top bg-ink" style={{ scaleY: fill }} />
                    </span>
                    {stops.map((s, i) => (
                        <li key={s.title} className="relative grid grid-cols-1 gap-5 pl-[52px] md:grid-cols-2 md:items-center md:gap-[92px] md:pl-0 lg:gap-[120px]">
                            <span aria-hidden className="absolute left-0 top-0 grid h-[34px] w-[34px] place-items-center rounded-full bg-ink text-[14px] font-semibold text-white ring-[6px] ring-canvas md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                                {i + 1}
                            </span>
                            <Reveal className={cn("min-w-0 pt-1 md:pt-0", i % 2 === 1 && "md:order-2")}>
                                <p className="text-[14px] font-medium text-mark">{s.where}</p>
                                <h3 className="mt-1 text-balance text-[21px] leading-[27px] lg:text-[26px] lg:leading-[32px]">{s.title}</h3>
                                <p className="mt-2 max-w-[420px] text-[15px] leading-[22px] text-ink-soft lg:text-[16px]">{s.desc}</p>
                                <ul aria-label={`Also in ${s.where}`} className="mt-4 flex max-w-[440px] flex-wrap gap-1.5">
                                    {s.also.map((name) => (
                                        <li key={name} className="inline-flex h-[30px] items-center gap-1.5 rounded-full border border-line bg-white px-3 text-[13px] font-medium">
                                            <Check className="h-3 w-3 text-[#0F9D58]" strokeWidth={3} aria-hidden /> {name}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                            <Reveal className="min-w-0">
                                <div className="relative flex min-h-[270px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-[#e8eaed] bg-sunken px-4 text-[13px] md:h-[310px]">{s.art}</div>
                                {i === 0 && <p className="mt-2 text-[11px] leading-[15px] text-ink-subtle">Jammu &amp; Kashmir: disputed territory, final status yet to be decided.</p>}
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    )
}

/* ---- The same order, delivered or returned ------------------------------- */

const outcomes = { delivered: "Delivered", returned: "Returned" } as const
type Outcome = keyof typeof outcomes

const effects: { name: string; where: string; delivered: [string, string]; returned: [string, string] }[] = [
    { name: "Total sales", where: "Dashboard", delivered: ["Rs 2,543,050", "Includes this order"], returned: ["Rs 2,537,801", "Rs 4,999 and the return fee come off"] },
    { name: "Profit by order", where: "Reports", delivered: ["Rs 2,199", "Sales less the cost of the kurta"], returned: ["−Rs 250", "You lost the courier's return charge"] },
    { name: "Return costs", where: "Reports", delivered: ["Rs 10,250", "Nothing added"], returned: ["Rs 10,500", "Rs 250 added for bringing it back"] },
    { name: "Variant stock", where: "Reports", delivered: ["14 left", "Indigo, size M"], returned: ["15 left", "The kurta is back on the shelf"] },
]

export function IfItComesBack() {
    const [outcome, setOutcome] = React.useState<Outcome>("returned")
    const back = outcome === "returned"

    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <SectionBadge>Returns</SectionBadge>
                    <h2 className={h2Class}>
                        And if it comes back?
                        <br />
                        Every number follows.
                    </h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance text-center")}>Enter what the courier charged for the return. Seltrax corrects the rest.</p>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[390px_110px_minmax(0,1fr)]">
                    <div className="self-center rounded-[26px] border border-ink bg-white p-5 shadow-float sm:p-6">
                        <div className="flex items-center gap-3.5">
                            <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[14px] bg-sunken">
                                <KurtaArt tone="indigo" className="h-[60px] w-[60px]" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[18px] font-semibold leading-[24px]">Order #1042</p>
                                <p className="text-[14px] leading-[20px] text-ink-subtle">Hina Raza, Lahore</p>
                                <p className="text-[14px] font-medium leading-[20px]">Rs 4,999</p>
                            </div>
                        </div>
                        <div role="group" aria-label="What happened to the order" className="mt-5 grid grid-cols-2 rounded-[12px] bg-sunken p-1">
                            {(Object.keys(outcomes) as Outcome[]).map((o) => (
                                <button key={o} type="button" aria-pressed={o === outcome} onClick={() => setOutcome(o)} className={cn("relative h-10 rounded-[9px] text-[14px] font-medium", o === outcome ? "text-ink" : "text-ink-subtle hover:text-ink")}>
                                    {o === outcome && <motion.span layoutId="order-outcome" className="absolute inset-0 rounded-[9px] bg-white shadow-key" transition={{ duration: 0.25 }} />}
                                    <span className="relative inline-flex items-center gap-1.5">
                                        {o === "returned" ? <Undo2 className="h-3.5 w-3.5" aria-hidden /> : <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden />}
                                        {outcomes[o]}
                                    </span>
                                </button>
                            ))}
                        </div>
                        <dl className="mt-4 text-[14px]">
                            {[
                                ["Cost of the kurta", "Rs 2,800"],
                                ["Courier's return charge", back ? "Rs 250" : "None"],
                                ["Back in stock", back ? "Yes" : "No"],
                            ].map(([l, v]) => (
                                <div key={l} className="flex justify-between border-t border-line py-2.5">
                                    <dt className="text-ink-subtle">{l}</dt>
                                    <dd className="font-medium tabular-nums">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <Wires key={outcome} count={effects.length} rows="right" out />
                    <span aria-hidden className="mx-auto h-8 w-[2px] bg-ink lg:hidden" />
                    <ul className="grid auto-rows-fr grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0">
                        {effects.map((e) => {
                            const [value, note] = e[outcome]
                            return (
                                <li key={e.name} className="lg:py-[5px]">
                                    <div className="flex h-full flex-col justify-center gap-x-4 gap-y-1.5 rounded-[18px] border border-line bg-white px-5 py-4 shadow-key xl:flex-row xl:items-center xl:justify-between">
                                        <div>
                                            <p className="text-[16px] font-semibold leading-[22px]">{e.name}</p>
                                            <p className="text-[13px] leading-[18px] text-ink-subtle">{e.where}</p>
                                        </div>
                                        <div aria-live="polite" className="xl:text-right">
                                            <AnimatePresence mode="popLayout" initial={false}>
                                                <motion.p key={value} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className={cn("text-[21px] font-semibold leading-[27px] tabular-nums", value.startsWith("−") && "text-[#c0362c]")}>
                                                    {value}
                                                </motion.p>
                                            </AnimatePresence>
                                            <p className="text-[13px] leading-[18px] text-ink-subtle">{note}</p>
                                        </div>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- In the app ----------------------------------------------------------- */

export function OnYourPhone() {
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal className="grid grid-cols-1 gap-3 rounded-[28px] border border-line p-[11px] lg:grid-cols-2">
                    <div className="flex flex-col justify-center px-3 py-7 sm:px-8 lg:py-10">
                        <h2 className={titleClass}>
                            Away from the desk?
                            <br />
                            It&apos;s on your phone.
                        </h2>
                        <p className={cn(leadClass, "mt-4 max-w-[440px]")}>Open Live View in the app to see today&apos;s sales, orders and who is in your store right now.</p>
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <AndroidButton className="h-10" />
                            <ButtonLink href="/mobile-app" light className="lg:h-10">
                                About the app
                            </ButtonLink>
                        </div>
                    </div>
                    <div className="relative h-[430px] overflow-hidden rounded-[18px] sm:h-[500px]">
                        <Photo src="/photos/lake.jpg" sizes="(min-width: 1024px) 580px, 100vw" />
                        <Phone className="left-1/2 top-[88px] hidden -translate-x-[103%] sm:block">
                            <Image src="/screens/app-home.webp" alt="Home in the Seltrax app, with sales and orders" fill sizes="262px" className="object-cover object-top" />
                        </Phone>
                        <Phone className="left-1/2 top-[44px] -translate-x-1/2 sm:translate-x-[3%]">
                            <Image src="/screens/app-live.webp" alt="Live View in the Seltrax app, with today's sales, orders, sessions and visitors" fill sizes="262px" className="object-cover object-top" />
                        </Phone>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- FAQ ------------------------------------------------------------------ */

const faqs = [
    { q: "When does an order count as a sale?", a: "When you confirm it. Until then it's listed under Awaiting confirmation, because many cash on delivery orders are never confirmed. Cancelled orders don't count." },
    { q: "What happens to my sales when a parcel is returned?", a: "The return comes off on the day you receive the parcel, so last month's figures don't change when something comes back this month. If you put the item back in stock, its cost is taken off your costs too." },
    { q: "How does Seltrax know my profit?", a: "It takes the cost price of your products, discounts, tax, refunds and the courier's return charges off your sales. If a product has no cost price, the report tells you that the profit reads high. Costs such as ads, rent and salaries aren't included." },
    { q: "Do I need Google Analytics?", a: "No. Live View, Traffic and every report are already in your dashboard. If you use Google Analytics, the Meta Pixel or the TikTok Pixel, you can connect those as well." },
    { q: "Does it cost extra?", a: "No. All of it is part of the one Seltrax plan." },
]

export function AnalyticsFAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 lg:pb-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>Questions about analytics</h2>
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
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>See your own numbers</ButtonLink>
                        <Link href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1 rounded-[11px] border border-line bg-white px-4 text-[14px] font-medium shadow-key transition-colors hover:bg-surface lg:h-[33px] lg:px-3.5 lg:text-[13px]">
                            Book a demo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                    </div>
                </Reveal>
            </section>
        </Container>
    )
}
