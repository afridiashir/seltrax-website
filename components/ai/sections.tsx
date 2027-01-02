"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUp, Check, CircleCheck, ClipboardList, Copy, FolderOpen, History, ImageIcon, LoaderCircle, Lock, Menu, Package, Palette, Settings, Truck, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { BrowserWindow } from "@/components/home/browser-window"
import { FAQ, Heading, Results, Stem, Swap } from "@/components/home/connected"
import { HomeNavbar } from "@/components/home/navbar"
import { KurtaArt } from "@/components/home/product-art"
import { ButtonLink, Container, Reveal, leadClass, sectionClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { StoreView, type Change } from "./store-view"

const CONNECTOR_URL = "https://api.seltrax.com/mcp"

const ClaudeMark = ({ size }: { size: number }) => <Image src="/integrations/marks/claude.svg" alt="" width={size} height={size} style={{ width: size, height: size }} className="shrink-0" />

/* ---- Hero ------------------------------------------------------------------- */

export function AIHero() {
    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        Ask Claude.
                        <br />
                        Your store changes.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance")}>Connect your store to Claude and say what you want in your own words. It changes the page, the price or the menu for you.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="#connect" light>
                            See how to connect
                        </ButtonLink>
                    </div>
                </div>
                <div className="mt-11 lg:mt-14">
                    <AskAndSee />
                </div>
            </Container>
        </section>
    )
}

const asks: { id: Change; pick: string; text: string; steps: string[]; reply: string }[] = [
    { id: "banner", pick: "Add a sale banner", text: "Put a banner at the top of my home page: Winter sale, 20% off.", steps: ["Added the banner", "Moved it to the top"], reply: "Done. The banner is the first thing people see." },
    { id: "move", pick: "Move winter to the top", text: "Show my winter collection first, and call it New for winter.", steps: ["Moved the collection up", "Changed the heading"], reply: "Done. New for winter now comes before the summer kurtas." },
    { id: "price", pick: "Cut a price", text: "Teal kurte par 500 rupay kam kar do.", steps: ["Found the teal kurta", "Set the sale price to Rs 4,000"], reply: "Ho gaya. Teal kurta ab Rs 4,000 ka hai, pehle Rs 4,500 ka tha." },
    { id: "colour", pick: "Change the button colour", text: "Make all my buttons maroon.", steps: ["Read your colours", "Changed the main colour"], reply: "Done. Every button in your store is maroon now." },
]
const BACKUP = "Saved a copy of your design"

function AskAndSee() {
    const [run, setRun] = React.useState<{ ask: (typeof asks)[number]; steps: string[]; at: number } | null>(null)
    const [done, setDone] = React.useState<Change[]>([])
    const busy = !!run && run.at < run.steps.length

    // The first request plays by itself, then the visitor takes over.
    React.useEffect(() => {
        const timer = window.setTimeout(() => setRun((r) => r ?? { ask: asks[0], steps: [BACKUP, ...asks[0].steps], at: 0 }), 1300)
        return () => window.clearTimeout(timer)
    }, [])

    React.useEffect(() => {
        if (!run || run.at >= run.steps.length) return
        const timer = window.setTimeout(() => {
            const at = run.at + 1
            setRun({ ...run, at })
            if (at === run.steps.length) setDone((d) => (d.includes(run.ask.id) ? d : [...d, run.ask.id]))
        }, 750)
        return () => window.clearTimeout(timer)
    }, [run])

    const pick = (ask: (typeof asks)[number]) => {
        // The copy is saved once, before the first design change. Prices aren't design.
        const first = ask.id !== "price" && !done.some((d) => d !== "price")
        const steps = first ? [BACKUP, ...ask.steps] : ask.steps
        setRun({ ask, steps, at: done.includes(ask.id) ? steps.length : 0 })
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[400px_90px_minmax(0,1fr)]">
            <div className="flex flex-col overflow-hidden rounded-[26px] border border-ink bg-white shadow-float">
                <p className="flex items-center gap-3 border-b border-line px-5 py-4">
                    <ClaudeMark size={28} />
                    <span>
                        <b className="block text-[16px] font-semibold leading-[21px]">Claude</b>
                        <span className="flex items-center gap-1.5 text-[13px] text-ink-subtle">
                            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#0F9D58]" /> Connected to Mehr Studio
                        </span>
                    </span>
                </p>
                <div aria-live="polite" className="flex min-h-[262px] flex-1 flex-col p-4 text-[15px] leading-[21px] sm:px-5">
                    {run ? (
                        <Swap id={run.ask.id}>
                            <span className="ml-auto block w-fit max-w-[88%] rounded-[14px] rounded-br-[4px] bg-sunken px-3.5 py-2.5">{run.ask.text}</span>
                            <span className="mt-4 block space-y-1.5 text-[14px] text-ink-subtle">
                                {run.steps.slice(0, run.at + 1).map((s, i) => (
                                    <span key={s} className="flex items-center gap-2">
                                        {i < run.at ? <CircleCheck className="h-4 w-4 shrink-0 text-[#0b6b3a]" aria-hidden /> : <LoaderCircle className="h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden />} {s}
                                    </span>
                                ))}
                            </span>
                            {!busy && <span className="mt-4 block transition-opacity duration-300 starting:opacity-0">{run.ask.reply}</span>}
                        </Swap>
                    ) : (
                        <span className="m-auto text-center text-ink-subtle">What should change in your store?</span>
                    )}
                </div>
                <div className="border-t border-line p-3 sm:p-4">
                    <p className="mb-2 flex items-center justify-between px-1 text-[13px] text-ink-subtle">
                        Pick something to ask
                        {done.length > 0 && !busy && (
                            <button
                                type="button"
                                onClick={() => {
                                    setDone([])
                                    setRun(null)
                                }}
                                className="underline underline-offset-2 hover:text-ink"
                            >
                                Start again
                            </button>
                        )}
                    </p>
                    <div className="space-y-1.5">
                        {asks.map((a) => {
                            const on = run?.ask.id === a.id
                            return (
                                <button key={a.id} type="button" disabled={busy} aria-pressed={on} onClick={() => pick(a)} className={cn("flex h-11 w-full items-center gap-3 rounded-[13px] border px-3.5 text-left text-[15px] font-medium transition-colors", on ? "border-ink bg-surface" : "border-line enabled:hover:border-[#a9adb6]")}>
                                    {a.pick}
                                    <span aria-hidden className={cn("ml-auto grid h-6 w-6 place-items-center rounded-full", done.includes(a.id) ? "bg-[#e5f4eb] text-[#0b6b3a]" : "bg-ink text-white")}>
                                        {done.includes(a.id) ? <Check className="h-3.5 w-3.5" strokeWidth={2.8} /> : <ArrowUp className="h-3.5 w-3.5" />}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>
            <Wires count={1} rows="right" out />
            <Stem />
            <BrowserWindow title="Mehr Studio" address="mehrstudio.seltrax.com" className="h-[530px] sm:h-[590px] lg:h-auto lg:min-h-[590px]">
                <StoreView changes={done} />
            </BrowserWindow>
        </div>
    )
}

/* ---- What to ask, and where it lands ------------------------------------------ */

const areas: { icon: React.ElementType; name: string; ask: string; title: string; status: string; rows: [string, string][]; note: string }[] = [
    { icon: Package, name: "Products", ask: "Add a maroon kurta for Rs 4,200 in small, medium and large, 10 of each.", title: "Maroon kurta", status: "Draft", rows: [["Price", "Rs 4,200"], ["Sizes", "Small, Medium, Large"], ["Stock", "10 of each, 30 in all"]], note: "A new product is a draft until you put it on sale, or ask Claude to." },
    { icon: FolderOpen, name: "Collections", ask: "Make a collection called Eid, and put the maroon and rose kurtas in it.", title: "Eid", status: "2 products", rows: [["First", "Maroon kurta"], ["Second", "Rose kurta"]], note: "Ask Claude to add or remove products any time." },
    { icon: Palette, name: "Pages and design", ask: "Make an About page that says we've been stitching in Lahore since 2015.", title: "About", status: "Not published", rows: [["Section 1", "Heading and your story"], ["Section 2", "A photo"]], note: "A new page stays hidden until it's published. Changes to your live pages show at once." },
    { icon: Menu, name: "Menus", ask: "Add the Eid collection to my header menu, right after Shop.", title: "Header menu", status: "4 links", rows: [["1", "Shop"], ["2", "Eid"], ["3", "Sale"], ["4", "Contact"]], note: "The same goes for the menu in your footer." },
    { icon: ImageIcon, name: "Photos", ask: "Use the photo at this link for the Eid collection.", title: "eid-collection.jpg", status: "In your media", rows: [["Used on", "Eid collection"], ["Size", "Up to 10 MB"]], note: "Claude copies a photo from a public link. Use photos you have the right to use." },
]
const closed = [
    { icon: ClipboardList, name: "Orders" },
    { icon: Users, name: "Customers" },
    { icon: Truck, name: "Couriers" },
    { icon: Settings, name: "Billing and settings" },
]

export function Lands() {
    const [i, setI] = React.useState(0)
    const a = areas[i]
    return (
        <section className={cn(sectionClass, "scroll-mt-10")}>
            <Container>
                <Heading badge="Ask" lines={["Say it in a chat.", "Find it in your admin."]}>
                    Claude works on the same products and pages you do, so you can carry on by hand at any point.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[250px_90px_minmax(0,1fr)]">
                    <ul aria-label="What Claude can change" className="max-lg:-mx-4 max-lg:flex max-lg:gap-2 max-lg:overflow-x-auto max-lg:px-4 max-lg:pb-4 max-lg:[scrollbar-width:none] sm:max-lg:mx-0 sm:max-lg:flex-wrap sm:max-lg:justify-center sm:max-lg:px-0 lg:grid lg:auto-rows-fr">
                        {areas.map((x, k) => (
                            <li key={x.name} className="flex shrink-0 items-center">
                                <button type="button" aria-pressed={k === i} onClick={() => setI(k)} className={cn("flex w-full items-center gap-3 whitespace-nowrap rounded-[16px] border bg-white px-4 py-3 text-[15px] font-semibold shadow-key transition-colors lg:h-[66px]", k === i ? "border-ink" : "border-line hover:border-[#a9adb6]")}>
                                    <x.icon className="h-5 w-5 shrink-0" strokeWidth={1.8} aria-hidden />
                                    {x.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <Wires count={areas.length} rows="left" picked={i} />
                    <div aria-live="polite" className="flex flex-col overflow-hidden rounded-[26px] border border-ink bg-white shadow-float">
                        <div className="flex min-h-[112px] items-center gap-3 border-b border-line bg-surface px-4 py-4 sm:gap-4 sm:px-6">
                            <ClaudeMark size={28} />
                            <Swap id={a.name} className="text-[17px] leading-[24px]">
                                &ldquo;{a.ask}&rdquo;
                            </Swap>
                        </div>
                        <div className="flex min-h-[300px] flex-1 flex-col px-4 py-5 sm:px-6">
                            <div className="flex items-center gap-3">
                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-sunken">{i === 0 ? <KurtaArt tone="maroon" className="h-10" /> : <a.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />}</span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-[13px] leading-[18px] text-ink-subtle">In your admin, {a.name === "Pages and design" ? "Website" : a.name}</span>
                                    <b className="block truncate text-[18px] font-semibold leading-[24px]">{a.title}</b>
                                </span>
                                <span className="shrink-0 rounded-full bg-sunken px-3 py-1 text-[13px] font-medium">{a.status}</span>
                            </div>
                            <dl className="mt-4 text-[15px]">
                                {a.rows.map(([k, v]) => (
                                    <div key={k} className="flex justify-between gap-4 border-t border-line-soft py-2.5">
                                        <dt className="shrink-0 text-ink-subtle">{k}</dt>
                                        <dd className="text-right font-medium">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-auto border-t border-line-soft pt-3 text-[14px] leading-[20px] text-ink-subtle">{a.note}</p>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={0.08} className="mt-4 rounded-[20px] border border-dashed border-[#c5c9d0] px-4 py-4 sm:px-6 lg:mt-6 lg:flex lg:items-center lg:justify-between lg:gap-6">
                    <p className="flex items-center gap-3 text-[15px] leading-[20px]">
                        <Lock className="h-5 w-5 shrink-0" strokeWidth={1.8} aria-hidden />
                        <span>
                            <b className="font-semibold">Not connected.</b> <span className="text-ink-subtle">Claude can&apos;t see or change these.</span>
                        </span>
                    </p>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[14px] text-ink-muted sm:flex sm:flex-wrap sm:gap-x-6 lg:mt-0">
                        {closed.map((c) => (
                            <li key={c.name} className="flex items-center gap-2">
                                <c.icon className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden /> {c.name}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- Put it back --------------------------------------------------------------- */

const followers = [
    { icon: Palette, name: "Your design" },
    { icon: Package, name: "Your products" },
    { icon: ClipboardList, name: "Your orders" },
]

export function PutBack() {
    const [back, setBack] = React.useState(false)
    const results = back
        ? ([["Back as it was", "Banner gone, summer on top again", "good"], ["Price stays Rs 4,000", "The copy is of your design, so ask Claude to change it back", "wait"], ["Untouched", "Claude has no way into them", "good"]] as const)
        : ([["Changed by Claude", "Banner added, winter moved up", "wait"], ["Teal kurta on sale", "Rs 4,000, it was Rs 4,500", "wait"], ["Untouched", "Claude has no way into them", "good"]] as const)
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Undo" lines={["Changed your mind?", "Put it back."]}>
                    Seltrax saves a copy of your design before Claude&apos;s first design change in each session.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[minmax(0,1fr)_90px_360px]">
                    <div className="overflow-hidden rounded-[26px] border border-ink bg-white shadow-float">
                        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-4 sm:px-6">
                            <History className="h-5 w-5 shrink-0" strokeWidth={1.8} aria-hidden />
                            <span className="min-w-0 flex-1">
                                <b className="block text-[16px] font-semibold leading-[21px]">Restore a previous design</b>
                                <span className="block text-[13px] leading-[18px] text-ink-subtle">In your admin, under Website</span>
                            </span>
                            <button type="button" onClick={() => setBack(!back)} className={cn("h-10 rounded-[10px] px-4 text-[14px] font-semibold transition-colors max-sm:w-full", back ? "border border-line shadow-key hover:bg-surface" : "bg-[#5851ea] text-white hover:bg-[#4a43d6]")}>
                                {back ? "Show Claude's changes" : "Restore"}
                            </button>
                        </div>
                        <StoreView changes={back ? ["price"] : ["banner", "move", "price"]} className="h-[492px] sm:h-[530px]" />
                    </div>
                    <Wires key={String(back)} count={3} rows="right" out />
                    <Stem />
                    <Results items={followers.map((f, k) => ({ ...f, value: results[k][0], note: results[k][1], tone: results[k][2] }))} />
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- Connect ------------------------------------------------------------------- */

const canDo = ["Change your pages, design and menus", "Create and edit products and collections", "Restore a saved design"]
const cardClass = "flex flex-col lg:min-h-[388px] rounded-[26px] border bg-white p-5 transition-[border-color,box-shadow] duration-300"

function Join({ on }: { on: boolean }) {
    return (
        <span aria-hidden className="relative mx-auto h-8 w-[2px] self-center overflow-hidden bg-[#cfd2d8] lg:h-[2px] lg:w-full">
            <motion.span initial={false} animate={{ scaleX: on ? 1 : 0, scaleY: on ? 1 : 0 }} transition={{ duration: 0.45 }} className="absolute inset-0 origin-top-left bg-ink" />
        </span>
    )
}

function Step({ n, title }: { n: number; title: string }) {
    return (
        <h3 className="mb-4 flex items-center gap-2.5 text-[18px] leading-[24px]">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">{n}</span>
            {title}
        </h3>
    )
}

export function Connect() {
    const [copied, setCopied] = React.useState(false)
    const [stage, setStage] = React.useState(0) // 0 add, 1 allow, 2 connected
    const [store, setStore] = React.useState("Mehr Studio")

    const copy = async () => {
        setStage((s) => Math.max(s, 1))
        try {
            await navigator.clipboard.writeText(CONNECTOR_URL)
        } catch {
            return // clipboard blocked: the address can still be selected
        }
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
    }

    return (
        <section id="connect" className={cn(sectionClass, "scroll-mt-10 pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Connect" lines={["Connected in", "three steps."]}>
                    No code and nothing to install. You need a Seltrax store and a Claude account.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)_44px_minmax(0,1fr)]">
                    <div className={cn(cardClass, stage === 0 ? "border-ink shadow-float" : "border-line shadow-key")}>
                        <Step n={1} title="Add it in Claude" />
                        <ol className="space-y-2.5 text-[15px] leading-[21px] text-ink-muted">
                            <li>
                                Open <b className="font-semibold text-ink">Settings</b>, then <b className="font-semibold text-ink">Connectors</b>.
                            </li>
                            <li>
                                Choose <b className="font-semibold text-ink">Add custom connector</b>.
                            </li>
                            <li>Name it Seltrax and paste this address:</li>
                        </ol>
                        <p className="mt-4 select-all break-all rounded-[12px] border border-line bg-surface px-3.5 py-3 font-mono text-[13px] leading-[18px]">{CONNECTOR_URL}</p>
                        <button type="button" onClick={copy} className="mt-5 flex h-11 items-center lg:mt-auto justify-center gap-2 rounded-[12px] bg-ink text-[15px] font-semibold text-white transition-colors hover:bg-black">
                            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                            <span aria-live="polite">{copied ? "Copied" : "Copy the address"}</span>
                        </button>
                    </div>
                    <Join on={stage > 0} />
                    <div className={cn(cardClass, stage === 1 ? "border-ink shadow-float" : "border-line shadow-key")}>
                        <Step n={2} title="Allow one store" />
                        <p className="text-[15px] leading-[21px] text-ink-muted">Press Connect in Claude, sign in to Seltrax and choose the store.</p>
                        <div role="group" aria-label="Store" className="mt-3 space-y-1.5">
                            {["Mehr Studio", "Mehr Home"].map((s) => (
                                <button key={s} type="button" aria-pressed={s === store} disabled={stage === 2} onClick={() => setStore(s)} className={cn("flex h-10 w-full items-center gap-3 rounded-[10px] border px-3 text-left text-[14px] font-medium", s === store ? "border-[#5851ea]" : "border-line")}>
                                    <span aria-hidden className={cn("h-4 w-4 rounded-full border", s === store ? "border-[5px] border-[#5851ea]" : "border-[#a9adb6]")} />
                                    {s}
                                    <span className="ml-auto text-[13px] font-normal text-ink-subtle">Owner</span>
                                </button>
                            ))}
                        </div>
                        <ul className="mb-4 mt-4 space-y-1.5 text-[14px] leading-[19px] text-ink-muted">
                            {canDo.map((c) => (
                                <li key={c} className="flex gap-2">
                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0b6b3a]" aria-hidden /> {c}
                                </li>
                            ))}
                        </ul>
                        <button type="button" disabled={stage === 2} onClick={() => setStage(2)} className={cn("mt-auto h-11 rounded-[12px] text-[15px] font-semibold transition-colors", stage === 2 ? "bg-[#e5f4eb] text-[#0b6b3a]" : "bg-[#5851ea] text-white hover:bg-[#4a43d6]")}>
                            {stage === 2 ? "Allowed" : "Allow access"}
                        </button>
                    </div>
                    <Join on={stage === 2} />
                    <div className={cn(cardClass, stage === 2 ? "border-ink shadow-float" : "border-line shadow-key")}>
                        <Step n={3} title="Start asking" />
                        <p className="text-[15px] leading-[21px] text-ink-muted">Claude shows up in your admin, in Settings under Connected apps.</p>
                        <div aria-live="polite" className="my-4 flex flex-1 flex-col justify-center rounded-[14px] border border-line p-4">
                            {stage === 2 ? (
                                <>
                                    <p className="flex items-center gap-3">
                                        <ClaudeMark size={32} />
                                        <span>
                                            <b className="block text-[16px] font-semibold leading-[21px]">Claude</b>
                                            <span className="block text-[13px] leading-[18px] text-ink-subtle">Connected to {store}</span>
                                        </span>
                                    </p>
                                    <p className="mt-4 rounded-[12px] bg-sunken px-3.5 py-2.5 text-[14px] leading-[20px]">&ldquo;What&apos;s on my home page right now?&rdquo;</p>
                                </>
                            ) : (
                                <p className="text-center text-[14px] text-ink-subtle">No apps connected yet</p>
                            )}
                        </div>
                        <button type="button" disabled={stage !== 2} onClick={() => setStage(0)} className="h-11 rounded-[12px] border border-line text-[15px] font-semibold shadow-key transition-colors enabled:hover:bg-surface disabled:text-ink-subtle">
                            Disconnect
                        </button>
                    </div>
                </Reveal>
                <p className="mx-auto mt-5 max-w-[700px] text-balance text-center text-[14px] leading-[20px] text-ink-subtle">
                    Only the store&apos;s owner and admins can connect it, one store at a time, and you can disconnect whenever you like. Using another AI?{" "}
                    <Link href="/#connect-ai" className="font-medium text-ink underline underline-offset-4 hover:no-underline">
                        See the steps for other apps
                    </Link>
                </p>
            </Container>
        </section>
    )
}

/* ---- FAQ ------------------------------------------------------------------------ */

const faqs = [
    { q: "Do my customers see the changes straight away?", a: "Yes, a change to a page that's already live shows at once. New pages start unpublished, and new products start as drafts unless you ask for them to go on sale." },
    { q: "Can I write in Urdu?", a: "Yes. Claude understands Urdu and Roman Urdu, so write the way you talk. Tell it which language you want on your store." },
    { q: "Can it see my customers or my orders?", a: "No. The connection covers your pages, design, menus, photos, products and collections. Orders, customers, couriers, billing and settings aren't part of it." },
    { q: "Can it delete something by mistake?", a: "It can delete a product or a page if you ask. Seltrax tells it to check with you first, but read before you say yes: a deleted product can't be brought back." },
    { q: "Does it only work with Claude?", a: "We built it for Claude. Other AI apps that accept custom connectors (MCP) can use the same address, and some of them ask for a paid plan." },
    { q: "Does it cost extra?", a: "Seltrax doesn't charge extra for the connection. Claude is a separate app with its own plans and limits." },
]

export function AIFAQ() {
    return <FAQ title="Questions about using AI" items={faqs} />
}
