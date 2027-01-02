"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, Banknote, Check, Globe, LayoutTemplate, Plus, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { Alerts, Checkout, Courier } from "@/components/home/bento"
import { HomeNavbar } from "@/components/home/navbar"
import { DEMO_URL } from "@/components/home/nav-data"
import { ButtonLink, Container, Face, Photo, Reveal, SectionBadge, h2Class, leadClass, sectionClass } from "@/components/home/ui"

/* Billing: Rs 1,999/month billed monthly, or Rs 1,349/month billed yearly. */
const MONTHLY = 1999
const YEARLY_PER_MONTH = 1349
const YEARLY_TOTAL = YEARLY_PER_MONTH * 12
const YEARLY_SAVING = (MONTHLY - YEARLY_PER_MONTH) * 12
const SAVING_PCT = Math.floor(((MONTHLY - YEARLY_PER_MONTH) / MONTHLY) * 100)
const rs = (n: number) => `Rs ${n.toLocaleString("en-PK")}`
const ease = [0.22, 1, 0.36, 1] as const
type Billing = "monthly" | "yearly"

/* The hero and the bill share the billing period, so changing one changes both. */
export function PricingBody({ designs }: { designs: string[] }) {
    const [billing, setBilling] = React.useState<Billing>("yearly")
    return (
        <>
            <PricingHero billing={billing} onBilling={setBilling} designs={designs} />
            <OneOrder design={designs[0]} />
            <Bill billing={billing} onBilling={setBilling} />
            <YourSum />
        </>
    )
}

function BillingSwitch({ id, billing, onBilling }: { id: string; billing: Billing; onBilling: (b: Billing) => void }) {
    return (
        <div role="group" aria-label="Billing period" className="inline-flex rounded-[10px] bg-sunken p-[3px]">
            {(["monthly", "yearly"] as const).map((p) => (
                <button
                    key={p}
                    type="button"
                    aria-pressed={billing === p}
                    onClick={() => onBilling(p)}
                    className={cn("relative inline-flex h-[30px] items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium", billing === p ? "text-ink" : "text-ink-subtle hover:text-ink")}
                >
                    {billing === p && <motion.span layoutId={id} className="absolute inset-0 rounded-[8px] bg-white shadow-key" transition={{ duration: 0.25, ease }} />}
                    <span className="relative">{p === "monthly" ? "Monthly" : "Yearly"}</span>
                    {p === "yearly" && <span className="relative rounded-full bg-[#E6F4EC] px-1.5 text-[11px] leading-[17px] text-[#0F7A44]">-{SAVING_PCT}%</span>}
                </button>
            ))}
        </div>
    )
}

/* ---- Hero: everything a shop runs on, joined to one price ------------- */

function Marks({ names, wide }: { names: string[]; wide?: boolean }) {
    return (
        <span className="flex -space-x-2">
            {names.map((n) => (
                <span key={n} className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white">
                    <Image src={`/integrations/marks/${n}`} alt="" width={wide ? 26 : 17} height={17} className="object-contain" style={{ width: wide ? 26 : 17, height: 17 }} />
                </span>
            ))}
        </span>
    )
}

const box = "grid h-9 w-9 place-items-center rounded-[10px] bg-ink text-white"

type Part = { title: string; desc: string; href: string; art: React.ReactNode }

function parts(designs: string[]): [Part[], Part[]] {
    return [
        [
            { title: "Your store", desc: "Hosting, SSL and backups", href: "/launch", art: <span className={box}><Globe className="h-[18px] w-[18px]" /></span> },
            {
                title: "Every design",
                desc: "No themes to buy",
                href: "/designs",
                art: designs.length ? (
                    <span className="flex -space-x-5">
                        {designs.slice(0, 3).map((src) => (
                            <span key={src} className="relative h-9 w-[46px] overflow-hidden rounded-[8px] border-2 border-white shadow-key">
                                <Image src={src} alt="" fill sizes="92px" className="object-cover" />
                            </span>
                        ))}
                    </span>
                ) : (
                    <span className={box}><LayoutTemplate className="h-[18px] w-[18px]" /></span>
                ),
            },
            { title: "Checkout", desc: "Cash on delivery first", href: "/checkout", art: <span className={box}><Banknote className="h-[18px] w-[18px]" /></span> },
            { title: "Page builder", desc: "Any page, no code", href: "/page-builder", art: <span className={box}><LayoutTemplate className="h-[18px] w-[18px]" /></span> },
        ],
        [
            { title: "Courier booking", desc: "TCS, Leopards and M&P", href: "/courier-dispatch", art: <Marks wide names={["tcs.webp", "leopards.webp", "mp.webp"]} /> },
            {
                title: "Your whole team",
                desc: "No charge per person",
                href: "/staff-accounts",
                art: (
                    <span className="flex -space-x-2">
                        {["amna", "danish", "rashid"].map((n) => (
                            <Face key={n} src={`/photos/team/${n}.jpg`} size={36} className="ring-2 ring-white" />
                        ))}
                    </span>
                ),
            },
            { title: "Mobile app", desc: "Orders on your phone", href: "/mobile-app", art: <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#E6F4FE]"><Zap className="h-[18px] w-[18px]" color="#2F5FDF" fill="#2F5FDF" /></span> },
            { title: "Ads and analytics", desc: "Google, Meta and TikTok", href: "/integrations", art: <Marks names={["google-analytics.svg", "meta.svg", "tiktok.svg"]} /> },
        ],
    ]
}

function PricingHero({ billing, onBilling, designs }: { billing: Billing; onBilling: (b: Billing) => void; designs: string[] }) {
    const [left, right] = parts(designs)
    const yearly = billing === "yearly"
    const amount = yearly ? YEARLY_PER_MONTH : MONTHLY

    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        One plan.
                        <br />
                        Everything included.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[600px] text-balance")}>All the parts of your shop run on one price in rupees, and it stays the same as you grow.</p>
                </div>

                <div className="mt-10 grid grid-cols-1 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_64px_370px_64px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_104px_390px_104px_minmax(0,1fr)]">
                    <Parts items={left} className="order-3 max-lg:mt-2 lg:order-none" />
                    <Wires count={left.length} side="left" />
                    <div className="order-1 rounded-[26px] border border-ink bg-white p-6 shadow-float sm:p-7 lg:order-none">
                        <div className="flex items-center justify-between gap-3">
                            <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-[#292929]">
                                <Zap className="h-5 w-5" color="#fff" fill="#fff" />
                            </span>
                            <BillingSwitch id="hero-billing" billing={billing} onBilling={onBilling} />
                        </div>
                        <p className="mt-9 flex items-end gap-2">
                            <span className="pb-1.5 text-[18px] font-medium text-ink-muted">Rs</span>
                            <AnimatePresence mode="popLayout" initial={false}>
                                <motion.span key={amount} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }} className="font-heading text-[68px] leading-[0.95] tabular-nums">
                                    {amount.toLocaleString("en-PK")}
                                </motion.span>
                            </AnimatePresence>
                            <span className="pb-1.5 text-[15px] text-ink-subtle">a month</span>
                        </p>
                        <p className="mt-3 min-h-[40px] text-[14px] leading-[20px] text-ink-subtle">
                            {yearly ? (
                                <>
                                    {rs(YEARLY_TOTAL)} once a year. <span className="font-medium text-[#0F7A44]">You save {rs(YEARLY_SAVING)}.</span>
                                </>
                            ) : (
                                <>Paid month by month. Cancel whenever you want.</>
                            )}
                        </p>
                        <Link href={REGISTER_URL} className="mt-6 flex h-[50px] items-center justify-center rounded-[14px] bg-ink text-[16px] font-medium text-white shadow-button transition-colors hover:bg-black">
                            Create your store
                        </Link>
                        <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[14px] text-ink-soft">
                            {["Every feature, from the first day", "No paid apps and no fee for each login", "The same price with 10 orders or 10,000"].map((t) => (
                                <li key={t} className="flex items-center gap-2.5">
                                    <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#eceef1] text-ink">
                                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <span aria-hidden className="order-2 mx-auto h-9 w-[1.5px] bg-ink lg:hidden" />
                    <Wires count={right.length} side="right" />
                    <Parts items={right} className="order-4 max-lg:mt-2 lg:order-none" />
                </div>
            </Container>
        </section>
    )
}

function Parts({ items, className }: { items: Part[]; className?: string }) {
    return (
        <ul className={cn("grid auto-rows-fr grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-0", className)}>
            {items.map((p) => (
                <li key={p.title} className="flex items-center lg:py-[5px]">
                    <Link href={p.href} className="group flex h-full w-full flex-col gap-2.5 rounded-[18px] border border-line bg-white p-3.5 shadow-key transition-colors hover:border-ink lg:h-auto xl:flex-row xl:items-center xl:gap-3.5">
                        <span aria-hidden className="shrink-0">{p.art}</span>
                        <span className="min-w-0">
                            <span className="block text-[15px] font-semibold leading-[20px]">{p.title}</span>
                            <span className="block text-[13px] leading-[17px] text-ink-subtle">{p.desc}</span>
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    )
}

/* Lines from each part to the middle of the plan, with a pulse running along them. */
function Wires({ count, side }: { count: number; side: "left" | "right" }) {
    const mid = count * 50
    const path = (i: number) => (side === "left" ? `M0 ${i * 100 + 50}C60 ${i * 100 + 50} 40 ${mid} 100 ${mid}` : `M100 ${i * 100 + 50}C40 ${i * 100 + 50} 60 ${mid} 0 ${mid}`)
    return (
        <svg aria-hidden viewBox={`0 0 100 ${count * 100}`} preserveAspectRatio="none" fill="none" className="hidden h-full w-full lg:block">
            {Array.from({ length: count }, (_, i) => (
                <React.Fragment key={i}>
                    <path d={path(i)} stroke="#cfd2d8" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
                    <path d={path(i)} className="wire-pulse" style={{ animationDelay: `${i * 0.55 + (side === "right" ? 0.28 : 0)}s` }} stroke="#242424" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </React.Fragment>
            ))}
        </svg>
    )
}

/* ---- One order, and the parts of the plan it uses ---------------------- */

const stops: { title: string; desc: string; uses: [string, string][]; art: (design?: string) => React.ReactNode }[] = [
    {
        title: "A customer opens your store",
        desc: "On your own address, in the design you picked, and quick to load on a phone.",
        uses: [["Designs", "/designs"], ["Page builder", "/page-builder"], ["Page speed", "/page-speed"]],
        art: (design) => (design ? <Image src={design} alt="" fill sizes="(min-width: 768px) 520px, 90vw" className="object-cover object-[14%_50%]" /> : <Photo src="/photos/shop.jpg" sizes="520px" />),
    },
    {
        title: "They order, cash on delivery",
        desc: "One page on their phone. You choose which fields to ask for.",
        uses: [["Checkout", "/checkout"], ["Cash on delivery", "/cash-on-delivery"]],
        art: () => <Checkout />,
    },
    {
        title: "You confirm it and book the courier",
        desc: "From the same order, on your own TCS, Leopards or M&P account.",
        uses: [["Orders", "/orders"], ["Courier dispatch", "/courier-dispatch"], ["Staff accounts", "/staff-accounts"]],
        art: () => <Courier />,
    },
    {
        title: "Your phone keeps you posted",
        desc: "The app tells you when an order comes in, is delivered or comes back.",
        uses: [["Mobile app", "/mobile-app"]],
        art: () => <Alerts />,
    },
    {
        title: "The parcel arrives, and the cash adds up",
        desc: "See what was delivered, and what the courier still has to pay you.",
        uses: [["Analytics", "/analytics"], ["Integrations", "/integrations"]],
        art: () => <Cash />,
    },
]

function OneOrder({ design }: { design?: string }) {
    const list = React.useRef<HTMLOListElement>(null)
    const { scrollYProgress } = useScroll({ target: list, offset: ["start 62%", "end 62%"] })
    const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

    return (
        <section className={sectionClass}>
            <Container>
                <Reveal>
                    <SectionBadge>What you get</SectionBadge>
                    <h2 className={h2Class}>
                        One order uses all of it.
                        <br />
                        None of it costs extra.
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
                                <h3 className="text-balance text-[21px] leading-[27px] lg:text-[26px] lg:leading-[32px]">{s.title}</h3>
                                <p className="mt-2 max-w-[420px] text-[15px] leading-[22px] text-ink-soft lg:text-[16px]">{s.desc}</p>
                                <ul className="mt-4 flex flex-wrap gap-1.5">
                                    {s.uses.map(([name, href]) => (
                                        <li key={href}>
                                            <Link href={href} className="inline-flex h-[30px] items-center gap-1.5 rounded-full border border-line bg-white px-3 text-[13px] font-medium transition-colors hover:border-ink">
                                                <Check className="h-3 w-3 text-[#0F9D58]" strokeWidth={3} /> {name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                            <Reveal className="min-w-0">
                                <div aria-hidden className="relative flex aspect-[16/10] min-h-[262px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-[#e8eaed] bg-sunken px-4 text-[13px] md:aspect-auto md:h-[290px]">
                                    {s.art(design)}
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    )
}

function Cash() {
    return (
        <div className="w-full max-w-[290px] rounded-[14px] border border-line bg-white shadow-key">
            <p className="flex items-center gap-2.5 px-3 py-3 font-medium">
                <span className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-[#0F9D58] text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                Order #1042 delivered <span className="ml-auto text-ink-subtle">Lahore</span>
            </p>
            <p className="flex justify-between border-t border-line px-3 py-2.5 text-ink-subtle">
                Cash collected by TCS <b className="font-semibold text-ink">Rs 4,999</b>
            </p>
            <p className="flex justify-between border-t border-line px-3 py-2.5 text-ink-subtle">
                To be paid to you <b className="font-semibold text-ink">Rs 179,600</b>
            </p>
        </div>
    )
}

/* ---- The bill ------------------------------------------------------------ */

const lines: [string, string][] = [
    ["Store, hosting and backups", "Included"],
    ["Designs and page builder", "Included"],
    ["Checkout and couriers", "Included"],
    ["Analytics and mobile app", "Included"],
    ["Unlimited staff logins", "Included"],
    ["Paid apps and plugins", "None"],
]

const others: [string, string, string][] = [
    ["Deliveries", "Your courier", "At the rate you've agreed with them."],
    ["Online payments", "Your payment gateway", "Only if you turn them on."],
    ["Your own domain", "Your domain provider", "Your seltrax.com address is free."],
    ["SMS and WhatsApp", "The message provider", "Only where they charge for sending."],
]

/* Torn lower edge of a till receipt. */
const torn = "[mask-image:linear-gradient(#000_0_0),conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)] [mask-position:top,bottom] [mask-repeat:no-repeat,repeat-x] [mask-size:100%_calc(100%-8px),16px_8px]"

function Bill({ billing, onBilling }: { billing: Billing; onBilling: (b: Billing) => void }) {
    const yearly = billing === "yearly"
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <SectionBadge>No surprises</SectionBadge>
                    <h2 className={h2Class}>This is the whole bill.</h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[600px] text-balance text-center")}>We also list what other companies charge for, so you know before you start.</p>
                </Reveal>
                <Reveal delay={0.08} className="relative mt-9 overflow-hidden rounded-[28px] px-4 py-8 sm:px-8 lg:mt-[50px] lg:px-12 lg:py-14">
                    <Photo src="/photos/desk.jpg" sizes="(min-width: 1242px) 1178px, 100vw" wash />
                    <div className="relative mx-auto grid max-w-[460px] grid-cols-1 items-center lg:max-w-[960px] lg:grid-cols-[minmax(0,1.12fr)_84px_minmax(0,1fr)]">
                        <div className={cn("bg-white px-5 pb-9 pt-6 sm:px-7", torn)}>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="flex items-center gap-1.5 font-heading text-[20px]">
                                    <Zap className="h-[18px] w-[18px]" color="#2B7FFF" fill="#2B7FFF" /> Seltrax
                                </p>
                                <BillingSwitch id="bill-billing" billing={billing} onBilling={onBilling} />
                            </div>
                            <ul className="mt-5 border-t border-dashed border-line-strong pt-3">
                                {lines.map(([what, cost]) => (
                                    <li key={what} className="flex items-baseline gap-2 py-[7px] text-[14px] leading-[19px]">
                                        {what}
                                        <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-[#c4c6cb]" />
                                        <span className="shrink-0 text-ink-subtle">{cost}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-line-strong pt-4">
                                <p className="text-[14px] leading-[19px]">
                                    <b className="block text-[16px] font-semibold">You pay Seltrax</b>
                                    <span className="text-ink-subtle">{yearly ? `${rs(YEARLY_PER_MONTH)} a month, paid yearly` : "every month"}</span>
                                </p>
                                <p className="whitespace-nowrap font-heading text-[28px] leading-[1] tabular-nums sm:text-[36px]">{rs(yearly ? YEARLY_TOTAL : MONTHLY)}</p>
                            </div>
                        </div>

                        <span aria-hidden className="relative mx-auto grid h-14 w-full place-items-center lg:h-full">
                            <span className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-ink lg:left-0 lg:top-1/2 lg:h-[2px] lg:w-full lg:-translate-y-1/2 lg:translate-x-0" />
                            <span className="relative grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
                                <Plus className="h-4 w-4" strokeWidth={2.5} />
                            </span>
                        </span>

                        <div className={cn("bg-[#fbfaf6] px-5 pb-9 pt-6 sm:px-6", torn)}>
                            <p className="text-[16px] font-semibold">Paid to others, if you use them</p>
                            <ul className="mt-4 border-t border-dashed border-line-strong pt-1">
                                {others.map(([what, who, note]) => (
                                    <li key={what} className="border-b border-dotted border-[#d3d5da] py-3 text-[14px] leading-[19px] last:border-0 last:pb-0">
                                        <span className="flex items-baseline justify-between gap-3">
                                            <span className="font-medium">{what}</span>
                                            <span className="text-right text-ink-subtle">{who}</span>
                                        </span>
                                        <span className="block text-[13px] text-ink-subtle">{note}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- The visitor's own sum ---------------------------------------------- */

const digits = (s: string) => Math.min(Number(s.replace(/\D/g, "")) || 0, 9_999_999)

function Amount({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
    const text = value.toLocaleString("en-PK")
    return (
        <span className="inline-flex items-baseline whitespace-nowrap rounded-t-[6px] border-b-2 border-dashed border-[#a9adb6] bg-line px-1.5 text-ink focus-within:border-solid focus-within:border-ink">
            Rs&nbsp;
            <input aria-label={label} inputMode="numeric" value={text} onChange={(e) => onChange(digits(e.target.value))} className="bg-transparent outline-none" style={{ width: `${text.replaceAll(",", "").length * 0.6 + text.split(",").length * 0.22}em` }} />
        </span>
    )
}

function YourSum() {
    const [plan, setPlan] = React.useState(9000)
    const [apps, setApps] = React.useState(4000)
    const now = (plan + apps) * 12
    const saved = now - YEARLY_TOTAL
    const most = Math.max(now, YEARLY_TOTAL)

    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal className="grid gap-3 rounded-[28px] border border-line p-[11px] lg:grid-cols-2">
                    <div className="flex flex-col px-3 pb-6 pt-6 sm:px-8 lg:py-9">
                        <h2 className="text-[15px] font-medium text-ink-subtle">Already paying for another platform?</h2>
                        <p className="mt-5 text-[25px] font-semibold leading-[1.45] text-lead sm:text-[32px]">
                            I pay <Amount label="What you pay for your plan each month, in rupees" value={plan} onChange={setPlan} /> a month for my plan and <Amount label="What you pay for apps and plugins each month, in rupees" value={apps} onChange={setApps} /> for apps.
                        </p>
                        <p className="mt-6 text-[14px] text-ink-subtle lg:mt-auto">These are sample amounts. Type in your own.</p>
                    </div>
                    <div className="flex flex-col justify-center rounded-[18px] border border-[#e8eaed] bg-sunken px-5 py-7 sm:px-8 lg:min-h-[340px]">
                        <Bar name="What you pay now" total={now} share={now / most} />
                        <Bar name="Seltrax, paid yearly" total={YEARLY_TOTAL} share={YEARLY_TOTAL / most} ours />
                        <p aria-live="polite" className="mt-6 text-[19px] font-semibold leading-[26px] sm:text-[22px]">
                            {saved > 0 ? <>That&apos;s {rs(saved)} left in your shop every year.</> : <>You&apos;re already paying less than Seltrax costs.</>}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            <ButtonLink href="/migrate">How to move</ButtonLink>
                            <ButtonLink href="/compare#cost" light>
                                Compare in detail
                            </ButtonLink>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

function Bar({ name, total, share, ours }: { name: string; total: number; share: number; ours?: boolean }) {
    return (
        <div className="mb-4">
            <p className="flex justify-between text-[14px]">
                <span className={ours ? "font-medium" : "text-ink-subtle"}>{name}</span>
                <span className="font-semibold tabular-nums">{rs(total)} a year</span>
            </p>
            <span className="mt-2 block h-3 rounded-full bg-white">
                <span className={cn("block h-full rounded-full transition-[width] duration-500 ease-out", ours ? "bg-[#2B7FFF]" : "bg-[#b9bdc5]")} style={{ width: `${Math.max(share * 100, 2)}%` }} />
            </span>
        </div>
    )
}

/* ---- FAQ ------------------------------------------------------------------ */

const faqs = [
    { q: "How much does Seltrax cost?", a: `${rs(MONTHLY)} a month billed monthly, or ${rs(YEARLY_PER_MONTH)} a month billed yearly (${rs(YEARLY_TOTAL)} a year). Either way you get the same plan: storefront, designs, checkout, courier integrations, analytics, hosting, security and unlimited staff accounts.` },
    { q: "How much do I save by paying yearly?", a: `Paying yearly brings the price down from ${rs(MONTHLY)} to ${rs(YEARLY_PER_MONTH)} a month — ${rs(YEARLY_SAVING)} saved over the year, about ${SAVING_PCT}% off.` },
    { q: "Do I need a credit card to start?", a: "No. You can create and set up your store without entering card details." },
    { q: "Are there any extra fees?", a: "Not from Seltrax — no per-seat fees, no paid apps and no premium themes. Other providers you choose bill you directly, such as your courier for deliveries or a payment gateway if you turn on online payments." },
    { q: "Does the price go up as my store grows?", a: "No. There's one plan with every feature. Adding products, orders or staff doesn't move you to a more expensive tier." },
    { q: "Why is it priced in rupees?", a: "Because our sellers earn in rupees. A price in dollars changes every time the exchange rate does — yours won't." },
    { q: "Can I cancel anytime?", a: "Monthly plans have no long contract — cancel whenever you want. Yearly plans are paid up front for 12 months at the lower price." },
]

export function PricingFAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 pt-14 lg:pb-24 lg:pt-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>Questions about pricing</h2>
                    <ul className="mt-8 rounded-2xl border border-line bg-white px-5 shadow-card lg:px-7">
                        {faqs.map((f, i) => {
                            const on = open === i
                            return (
                                <li key={f.q} className={cn(i > 0 && "border-t border-line-soft")}>
                                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-start gap-3 py-3.5 text-left text-[12px] font-medium transition-colors hover:text-ink-muted lg:py-4 lg:text-[15px]">
                                        <span className="flex-1">{f.q}</span>
                                        <span className="mt-0.5 text-[14px] leading-none text-ink-subtle transition-transform lg:text-[18px]" style={{ transform: on ? "rotate(45deg)" : "none" }}>+</span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                                                <p className="pb-5 pr-6 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{f.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            )
                        })}
                    </ul>
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                        <Link href={REGISTER_URL} className="inline-flex items-center gap-1 rounded-lg bg-ink px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-black shadow-button">
                            Start selling <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-line-strong px-4 py-2 text-[14px] font-medium transition-colors hover:bg-sunken bg-white">
                            Questions? Book a demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </Reveal>
            </section>
        </Container>
    )
}
