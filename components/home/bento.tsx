import type { ReactNode } from "react"
import { Check, ChevronDown, Clock3, Eye, Gauge, Link2, Pencil, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import { AppIcon } from "./app-screens"
import { KurtaArt } from "./product-art"
import { Container, Face, Reveal, sectionClass, titleClass } from "./ui"

export function Bento() {
    return (
        <section id="features" className={sectionClass}>
            <Container>
                <Reveal>
                    <h2 className={titleClass}>
                        Everything a shop needs,
                        <br />
                        nothing to install.
                    </h2>
                </Reveal>
                <div className="mt-9 grid gap-[15px] md:grid-cols-6 lg:mt-[50px]">
                    <Tile wide title="Products and pages" desc="Add a product, switch it on, and it's in your store.">
                        <Product />
                    </Tile>
                    <Tile title="Checkout" desc="One page, made for a phone. Cash on delivery is already selected.">
                        <Checkout />
                    </Tile>
                    <Tile title="Staff accounts" desc="Everyone gets their own login and sees only their part of the work.">
                        <Staff />
                    </Tile>
                    <Tile wide title="Courier booking" desc="Book TCS, Leopards or M&P from the order. The tracking number comes back to it.">
                        <Courier />
                    </Tile>
                    <Tile
                        wideOnDesktop
                        title="Faster pages"
                        desc={
                            <>
                                A live Seltrax store scored {speed.scores[0][1]} for performance and {speed.scores[1][1]} for SEO on desktop.{" "}
                                <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4 hover:no-underline">
                                    Test your store on Google PageSpeed
                                </a>
                            </>
                        }
                    >
                        <Speed />
                    </Tile>
                    <Tile title="Notified at every step" desc="Your phone tells you when an order comes in, is delivered or comes back, so you can fix a customer's problem early.">
                        <Alerts />
                    </Tile>
                </div>
            </Container>
        </section>
    )
}

/* `wide` tiles take two thirds of a row on desktop and a whole one on a tablet; `wideOnDesktop` ones half a row on a tablet. */
function Tile({ wide, wideOnDesktop, title, desc, children }: { wide?: boolean; wideOnDesktop?: boolean; title: string; desc: ReactNode; children: ReactNode }) {
    return (
        <Reveal className={cn("flex min-w-0 flex-col rounded-[22px] border border-line-soft bg-white p-[7px] lg:min-h-[335px]", wide ? "md:col-span-6" : "md:col-span-3", wide || wideOnDesktop ? "lg:col-span-4" : "lg:col-span-2")}>
            <div aria-hidden className="flex h-[240px] items-center justify-center overflow-hidden rounded-[16px] border border-[#e8eaed] bg-sunken px-4 text-[13px] lg:h-[226px]">
                {children}
            </div>
            <div className="px-[11px] pb-4 pt-[18px]">
                <h3 className="text-[16px] leading-[22px]">{title}</h3>
                <p className={cn("mt-0.5 text-[14px] leading-[19px] text-ink-soft lg:text-[13.5px]", !wide && "max-w-[340px]", wideOnDesktop && "lg:max-w-none")}>{desc}</p>
            </div>
        </Reveal>
    )
}

const panel = "rounded-[14px] border border-line bg-white shadow-key"

function Product() {
    return (
        <div className="w-full max-w-[494px]">
            <div className={cn(panel, "flex items-center gap-3.5 p-3.5")}>
                <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-[10px] bg-sunken">
                    <KurtaArt tone="indigo" className="h-[52px] w-[52px]" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold">Embroidered kurta</span>
                    <span className="block text-ink-subtle">Rs 4,999</span>
                    <span className="mt-1 inline-flex h-[18px] items-center gap-1 rounded-[5px] bg-sunken px-1.5 text-[11px]">
                        <Clock3 className="h-3 w-3" /> Added today
                    </span>
                </span>
                <span className="flex h-[18px] w-[30px] shrink-0 justify-end rounded-full bg-ink p-[2px]">
                    <span className="h-[14px] w-[14px] rounded-full bg-white" />
                </span>
                <span className="hidden shrink-0 divide-x divide-line rounded-[9px] border border-line sm:flex">
                    {[Eye, Link2, Pencil].map((Icon, i) => (
                        <span key={i} className="grid h-7 w-7 place-items-center">
                            <Icon className="h-3.5 w-3.5" />
                        </span>
                    ))}
                </span>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 pl-1">
                <span className="mr-1.5">
                    <b className="font-semibold">Size</b> <span className="text-ink-subtle">in stock</span>
                </span>
                {["S · 4", "M · 6", "L · 6", "XL · 3"].map((s) => (
                    <span key={s} className="flex h-[27px] items-center rounded-[8px] border border-line bg-white px-2.5">
                        {s}
                    </span>
                ))}
            </div>
        </div>
    )
}

export function Checkout() {
    return (
        <div className="w-full max-w-[256px]">
            <div className={cn(panel, "space-y-2 p-3")}>
                <p className="text-[12px] text-ink-subtle">City</p>
                <p className="flex h-8 items-center justify-between rounded-[8px] border border-line px-2.5">
                    Lahore <ChevronDown className="h-3.5 w-3.5 text-ink-subtle" />
                </p>
                <p className="flex h-8 items-center gap-2 rounded-[8px] border border-ink px-2.5 font-medium">
                    <span className="grid h-3.5 w-3.5 place-items-center rounded-full border-[4px] border-ink" /> Cash on delivery
                </p>
            </div>
            <p className="mt-3 flex h-[42px] items-center justify-center rounded-[12px] bg-ink font-medium text-white shadow-button">Place order · Rs 4,999</p>
        </div>
    )
}

const team = [
    { name: "Amna", part: "Confirms orders", src: "/photos/team/amna.jpg" },
    { name: "Danish", part: "Packs them", src: "/photos/team/danish.jpg" },
    { name: "Rashid", part: "Books couriers", src: "/photos/team/rashid.jpg" },
]

function Staff() {
    return (
        <div className="grid w-full max-w-[320px] grid-cols-3 text-center">
            {team.map((t, i) => (
                <span key={t.name}>
                    <span className="relative inline-block">
                        <Face src={t.src} size={58} className={cn("ring-[4px]", i === 0 ? "ring-[#dfe2e7]" : "ring-transparent")} />
                        {i === 0 && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#2B7FFF] ring-2 ring-sunken" />}
                    </span>
                    <span className="mt-1.5 block font-semibold">{t.name}</span>
                    <span className="block text-[12px] text-ink-subtle">{t.part}</span>
                </span>
            ))}
        </div>
    )
}

const stepIcon = "grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[8px] bg-ink text-white"

export function Courier() {
    return (
        <div className="w-full max-w-[292px]">
            <div className={panel}>
                <p className="flex h-[44px] items-center gap-2.5 px-2.5 font-medium">
                    <span className={stepIcon}>
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    Order #1042 confirmed
                </p>
                <p className="border-t border-line px-2.5 py-2 text-[12px] text-ink-subtle">Embroidered kurta, to Hina Raza in Lahore</p>
            </div>
            <span className="mx-auto block h-[18px] w-[1.5px] bg-ink" />
            <div className={panel}>
                <p className="flex h-[44px] items-center gap-2.5 px-2.5 font-medium">
                    <span className={stepIcon}>
                        <Truck className="h-3.5 w-3.5" />
                    </span>
                    Book with TCS
                    <span className="ml-auto inline-flex h-[19px] items-center gap-1 rounded-[6px] bg-sunken px-1.5 text-[11px]">
                        <Check className="h-3 w-3" strokeWidth={2.5} /> Booked
                    </span>
                </p>
                <p className="border-t border-line px-2.5 py-2 text-[12px] leading-[17px] text-ink-subtle">Tracking 7790041242. The airway bill is ready to print.</p>
            </div>
        </div>
    )
}

/* The home page of www.apnatime.store in Lighthouse 13, the tool behind Google PageSpeed:
   desktop, 2 January 2027, two runs with the same scores. Measure again before
   changing a number. The card shows a sample address instead of the store's. */
const speed = {
    store: "yourstore.seltrax.com",
    scores: [
        ["Performance", 94],
        ["SEO", 100],
    ],
    times: [
        ["First content", "1.0 s"],
        ["Main content", "1.4 s"],
        ["Layout shift", "0"],
    ],
} as const

function Speed() {
    return (
        <div className={cn(panel, "w-full max-w-[540px]")}>
            <p className="flex h-10 items-center gap-2 border-b border-line px-3.5">
                <Gauge className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate font-medium">{speed.store}</span>
                <span className="ml-auto inline-flex h-[19px] shrink-0 items-center rounded-[6px] bg-sunken px-1.5 text-[11px]">Desktop</span>
            </p>
            <div className="flex items-center gap-2.5 px-3.5 py-4 lg:gap-8 lg:px-6">
                {speed.scores.map(([name, score]) => (
                    <span key={name} className="shrink-0 text-center">
                        <span className="relative mx-auto grid h-14 w-14 place-items-center text-[18px] lg:h-[72px] lg:w-[72px] lg:text-[22px] font-semibold text-[#0F7A44]">
                            <svg viewBox="0 0 72 72" className="absolute inset-0 -rotate-90">
                                <circle cx="36" cy="36" r="32" fill="#E6F4EC" stroke="#cfe9da" strokeWidth="5" />
                                <circle cx="36" cy="36" r="32" fill="none" stroke="#0F9D58" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray={`${score} 100`} />
                            </svg>
                            <span className="relative">{score}</span>
                        </span>
                        <span className="mt-1.5 block text-[11px] lg:text-[12px]">{name}</span>
                    </span>
                ))}
                <span className="min-w-0 flex-1 divide-y divide-line">
                    {speed.times.map(([name, value]) => (
                        <span key={name} className="flex flex-col py-1 text-[12px] leading-[16px] lg:flex-row lg:justify-between lg:py-2 lg:text-[13px] lg:leading-[19px]">
                            <span className="text-ink-subtle">{name}</span>
                            <span className="font-semibold">{value}</span>
                        </span>
                    ))}
                </span>
            </div>
        </div>
    )
}

/* The three notifications the Seltrax app sends, newest first. */
const alerts = [
    { title: "Order returned", body: "Order #1038 came back to you.", time: "now" },
    { title: "Order delivered", body: "Order #1042 was delivered.", time: "2h" },
    { title: "New order received", body: "Order #1045, Rs 4,999.", time: "3h" },
]

export function Alerts() {
    return (
        <div className="w-full max-w-[290px] space-y-2">
            {alerts.map((a, i) => (
                <div key={a.title} className={cn(panel, "flex items-center gap-2.5 p-2.5", i === 0 && "border-ink")}>
                    <AppIcon className="h-9 w-9 rounded-[10px]" />
                    <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                            <span className="truncate font-semibold">{a.title}</span>
                            <span className="text-[11px] text-ink-subtle">{a.time}</span>
                        </span>
                        <span className="block truncate text-[12px] leading-[17px] text-ink-subtle">{a.body}</span>
                    </span>
                </div>
            ))}
        </div>
    )
}
