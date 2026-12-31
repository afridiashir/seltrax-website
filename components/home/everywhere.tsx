"use client"

import * as React from "react"
import Image from "next/image"
import { Menu, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { AdminShell, HomePage } from "./admin-view"
import { BrowserWindow } from "./browser-window"
import { KurtaArt } from "./product-art"
import { Badge, ButtonLink, Container, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const places = [
    { label: "Dashboard", caption: "Sales, orders and stock on your laptop.", View: Dashboard },
    { label: "Mobile app", caption: "Check sales and confirm orders from your phone.", View: App },
    { label: "Online store", caption: "What your customers open. It loads on mobile data.", View: Shop },
]

export function Everywhere() {
    const [active, setActive] = React.useState(1)
    const tabs = React.useRef<(HTMLButtonElement | null)[]>([])
    const { caption, View } = places[active]

    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (active + step + places.length) % places.length
        setActive(next)
        tabs.current[next]?.focus()
    }

    return (
        <section className={sectionClass}>
            <Container>
                <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-x-[58px]">
                    <div>
                        <Badge>Your store</Badge>
                        <h2 className={cn(titleClass, "mt-[21px]")}>
                            One store,
                            <br />
                            wherever you open it.
                        </h2>
                    </div>
                    <div>
                        <p className={leadClass}>
                            Run it from the dashboard, confirm orders on your phone, and let customers buy from theirs. It&apos;s one store, so
                            stock, prices and orders always match.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                            <ButtonLink href="/mobile-app" light>
                                See the app
                            </ButtonLink>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.08} className="mt-10 lg:mt-[60px]">
                    <div role="tablist" aria-label="Where your store runs" onKeyDown={onKeyDown} className="inline-flex h-11 rounded-[12px] bg-sunken p-1 text-[14px] font-medium lg:h-10 lg:text-[13px]">
                        {places.map((p, i) => (
                            <button
                                key={p.label}
                                ref={(el) => {
                                    tabs.current[i] = el
                                }}
                                type="button"
                                role="tab"
                                id={`place-tab-${i}`}
                                aria-controls="place-panel"
                                aria-selected={i === active}
                                tabIndex={i === active ? 0 : -1}
                                onClick={() => setActive(i)}
                                className={cn("rounded-[9px] px-3.5 transition-colors", i === active ? "bg-white ring-2 ring-[#c6c9cf]" : "text-ink-subtle hover:text-ink")}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                    <div id="place-panel" role="tabpanel" aria-labelledby={`place-tab-${active}`}>
                        <p className="mt-6 text-[14px] text-ink-soft">{caption}</p>
                        <div key={active} className="relative mt-5 h-[500px] overflow-hidden rounded-[26px] border border-[#e8eaed] bg-sunken lg:h-[564px]">
                            <View />
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

function Dashboard() {
    return (
        <BrowserWindow title="Home" address="admin.seltrax.com" className="absolute inset-x-3 bottom-6 top-6 sm:inset-x-8 lg:inset-x-[114px] lg:bottom-[34px] lg:top-[34px]">
            <AdminShell page="Home">
                <HomePage />
            </AdminShell>
        </BrowserWindow>
    )
}

function Phone({ children }: { children: React.ReactNode }) {
    return (
        <div className="absolute left-1/2 top-8 h-[560px] w-[262px] -translate-x-1/2 rounded-[42px] bg-[#161616] p-[9px] shadow-[0_24px_60px_-10px_rgba(17,24,39,0.35)] before:absolute before:-left-0.5 before:top-[118px] before:h-11 before:w-1 before:rounded-l before:bg-[#161616] after:absolute after:-right-0.5 after:top-[132px] after:h-[62px] after:w-1 after:rounded-r after:bg-[#161616]">
            <div className="relative h-full overflow-hidden rounded-[33px] bg-white">{children}</div>
        </div>
    )
}

function App() {
    return (
        <Phone>
            <Image src="/mobile-screenshot.jpeg" alt="The Seltrax app showing a store's sales, visitors and conversion for the week" width={738} height={1600} sizes="262px" className="h-auto w-full" />
        </Phone>
    )
}

const shelf = [
    { tone: "indigo", name: "Embroidered kurta", price: "Rs 4,999" },
    { tone: "rose", name: "Rose lawn kurta", price: "Rs 3,850" },
    { tone: "sage", name: "Sage cotton kurta", price: "Rs 3,200" },
    { tone: "maroon", name: "Maroon festive kurta", price: "Rs 6,400" },
] as const

function Shop() {
    return (
        <Phone>
            <div role="img" aria-label="A sample clothing store on a phone" className="flex h-full flex-col">
                <p className="flex items-center justify-between px-5 pb-1 pt-3 text-[11px] font-semibold">
                    9:41 <span className="absolute left-1/2 top-2 h-[21px] w-[72px] -translate-x-1/2 rounded-full bg-black" /> 5G
                </p>
                <p className="mt-2 flex items-center justify-between px-4 text-[14px] font-semibold">
                    <Menu className="h-4 w-4" /> Mehr Studio <ShoppingBag className="h-4 w-4" />
                </p>
                <div className="relative mt-3 h-[150px]">
                    <Image src="/photos/rail.jpg" alt="" fill sizes="262px" className="object-cover object-[50%_40%]" />
                    <span className="absolute inset-0 bg-black/35" />
                    <span className="absolute inset-x-4 bottom-3 text-white">
                        <span className="block text-[19px] font-semibold leading-tight">New for winter</span>
                        <span className="mt-2 inline-flex h-7 items-center rounded-full bg-white px-3 text-[11px] font-medium text-ink">Shop now</span>
                    </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 p-3.5">
                    {shelf.map((p) => (
                        <div key={p.name}>
                            <span className="grid aspect-square place-items-center rounded-[10px] bg-sunken">
                                <KurtaArt tone={p.tone} className="h-[86%] w-[86%]" />
                            </span>
                            <p className="mt-1.5 truncate text-[11px] font-medium">{p.name}</p>
                            <p className="text-[11px] text-ink-subtle">{p.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Phone>
    )
}
