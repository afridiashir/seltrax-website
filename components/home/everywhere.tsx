"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { APP_URL, PLAY_STORE_URL, REGISTER_URL } from "@/lib/config"
import { AdminDemo, type AdminPage } from "./admin-demo"
import { AppDemo, type AppPage } from "./app-demo"
import { BrowserWindow } from "./browser-window"
import { Phone } from "./phone"
import { StoreDemo, type ShopPage } from "./store-demo"
import { Badge, ButtonLink, Container, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const places = [
    { label: "Dashboard", caption: "Sales, orders and stock on your laptop." },
    { label: "Mobile app", caption: "Check sales and confirm orders from your phone." },
    { label: "Online store", caption: "What your customers open. It loads on mobile data." },
]

const DASHBOARD = 0
const APP = 1
const STORE = 2

const fullLink = "font-semibold text-ink underline underline-offset-4 hover:no-underline"
const phoneClass = "left-1/2 top-7 h-[560px] w-[270px] -translate-x-1/2"

/* One sample store, usable in all three places: an order placed in the store is
   in the dashboard and the app, and confirming it in one confirms it in both. */
export function Everywhere() {
    const [active, setActive] = React.useState(1)
    const tabs = React.useRef<(HTMLButtonElement | null)[]>([])
    const { caption } = places[active]

    const [confirmed, setConfirmed] = React.useState(false)
    const [ordered, setOrdered] = React.useState(false)
    const [adminPage, setAdminPage] = React.useState<AdminPage>("7d")
    const [appPage, setAppPage] = React.useState<AppPage>("home")
    const [shopPage, setShopPage] = React.useState<ShopPage>("home")
    const stock = ordered ? 11 : 12

    const openApp = (page: AppPage) => {
        setAppPage(page)
        setActive(APP)
    }
    const openDashboard = () => {
        setAdminPage("order")
        setActive(DASHBOARD)
    }
    const openStore = () => {
        setShopPage("home")
        setActive(STORE)
    }
    const order = () => {
        setOrdered(true)
        setConfirmed(false)
        setShopPage("done")
    }

    /* What to try next, and the way to the same order somewhere else. */
    let tip: { text: string; link?: string; go?: () => void }
    if (active === STORE) {
        tip =
            shopPage === "done"
                ? { text: "It’s already in your app.", link: "See it there", go: () => openApp("orders") }
                : { text: { home: "Buy something, as a customer would.", product: "Tap “Order now”.", checkout: "Place the order." }[shopPage] }
    } else if (confirmed) {
        const open = active === APP ? appPage === "order" : adminPage === "order"
        if (!open) tip = { text: "Order #1042 is confirmed.", link: "Place a new one", go: openStore }
        else if (active === APP) tip = { text: "Confirmed in the dashboard too.", link: "See it there", go: openDashboard }
        else tip = { text: "Confirmed in the app too.", link: "See it there", go: () => openApp("order") }
    } else {
        const page = active === APP ? appPage : adminPage
        tip = { text: page === "order" ? "Confirm the order." : page === "orders" ? "Open order #1042." : "Try it: a new order is waiting in Orders." }
    }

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
                        <div className="relative mt-5 h-[668px] overflow-hidden rounded-[26px] border border-[#e8eaed] bg-sunken">
                            {active === DASHBOARD && (
                                <BrowserWindow title={adminPage === "orders" ? "Orders - Seltrax" : adminPage === "order" ? "#1042 - Seltrax" : "Home - Seltrax"} address={adminPage === "orders" || adminPage === "order" ? "admin.seltrax.com/orders" : "admin.seltrax.com/home"} className="absolute inset-x-3 bottom-[78px] top-6 sm:inset-x-8 lg:inset-x-[114px] lg:top-[34px]">
                                    <AdminDemo page={adminPage} onPage={setAdminPage} confirmed={confirmed} onConfirm={() => setConfirmed(true)} />
                                </BrowserWindow>
                            )}
                            {active === APP && (
                                <Phone className={phoneClass}>
                                    <AppDemo page={appPage} onPage={setAppPage} confirmed={confirmed} onConfirm={() => setConfirmed(true)} stock={stock} />
                                </Phone>
                            )}
                            {active === STORE && (
                                <Phone className={phoneClass}>
                                    <StoreDemo page={shopPage} onPage={setShopPage} onOrder={order} stock={stock} />
                                </Phone>
                            )}
                            <p role="status" className="absolute bottom-5 left-1/2 flex h-10 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 text-[12px] sm:px-4 sm:text-[13px] text-ink-soft shadow-card">
                                {tip.text}
                                {tip.link && (
                                    <button type="button" onClick={tip.go} className="inline-flex h-10 items-center gap-1 font-semibold text-ink">
                                        {tip.link} <ArrowRight className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </p>
                            {active === APP && <PlayBadge className="absolute bottom-5 right-5 max-md:hidden lg:bottom-7 lg:right-7" />}
                        </div>
                        {active !== STORE && (
                            <div className="mt-4 flex items-center justify-between gap-4 text-[14px] text-ink-soft md:justify-center">
                                <p>
                                    For the full experience,{" "}
                                    {active === APP ? (
                                        <Link href="/mobile-app" className={fullLink}>
                                            see the mobile app
                                        </Link>
                                    ) : (
                                        <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={fullLink}>
                                            open the admin
                                        </a>
                                    )}
                                </p>
                                {active === APP && <PlayBadge className="shrink-0 md:hidden" />}
                            </div>
                        )}
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

function PlayBadge({ className }: { className?: string }) {
    return (
        <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download the Seltrax app on Google Play"
            className={cn("flex h-[52px] items-center gap-2.5 rounded-[12px] bg-ink pl-3 pr-4 text-white shadow-button transition-colors hover:bg-black", className)}
        >
            <svg viewBox="0 0 24 26" className="h-[26px] w-6" aria-hidden>
                <path d="M1 1.2v23.6L13 13Z" fill="#00c3ff" />
                <path d="M1 1.2 13 13l4-4L2.6.7C1.900.3 1 .5 1 1.200Z" fill="#00e676" />
                <path d="M1 24.800 13 13l4 4L2.600 25.300c-.7.4-1.600.2-1.600-.5Z" fill="#ff3a44" />
                <path d="m17 9-4 4 4 4 5.200-3c.9-.5.9-1.500 0-2Z" fill="#ffd500" />
            </svg>
            <span>
                <span className="block text-[10px] leading-[13px] text-white/75">Download on</span>
                <span className="block text-[17px] font-semibold leading-[20px]">Google Play</span>
            </span>
        </a>
    )
}
