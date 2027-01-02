"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Boxes, ChartNoAxesColumn, Check, ClipboardList, MapPinned, Printer, Truck, Undo2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { rs } from "@/components/analytics/chart"
import { HomeNavbar } from "@/components/home/navbar"
import { ButtonLink, Container, Reveal, SectionBadge, h2Class, leadClass, sectionClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { Board } from "./board"

/* ---- Hero ---------------------------------------------------------------- */

export function CODHero() {
    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        From &ldquo;yes, send it&rdquo;
                        <br />
                        to cash in hand.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance")}>Confirm the order, book the courier, follow the parcel and see what&apos;s left to collect. One screen, no courier portals.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="#confirm" light>
                            See each step
                        </ButtonLink>
                    </div>
                </div>
                <div className="mt-11 lg:mt-14">
                    <Board />
                </div>
            </Container>
        </section>
    )
}

/* ---- Small shared pieces --------------------------------------------------- */

function Heading({ badge, lines, children }: { badge: string; lines: [string, string]; children?: React.ReactNode }) {
    return (
        <Reveal>
            <SectionBadge>{badge}</SectionBadge>
            <h2 className={h2Class}>
                {lines[0]}
                <br />
                {lines[1]}
            </h2>
            {children && <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance text-center")}>{children}</p>}
        </Reveal>
    )
}

const Stem = () => <span aria-hidden className="mx-auto h-8 w-[2px] bg-ink lg:hidden" />

/* Text that slides when it changes. */
function Swap({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
    return (
        <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className={cn("block", className)}>
                {children}
            </motion.span>
        </AnimatePresence>
    )
}

type Tone = "good" | "bad" | "wait"
const tones: Record<Tone, string> = { good: "text-[#0b6b3a]", bad: "text-[#c0362c]", wait: "text-[#a35b00]" }

function Results({ items }: { items: { icon: React.ElementType; name: string; value: string; note: string; tone: Tone }[] }) {
    return (
        <ul className="grid auto-rows-fr grid-cols-1 gap-2 lg:gap-0">
            {items.map((r) => (
                <li key={r.name} className="lg:py-[6px]">
                    <div className="flex h-full min-h-[112px] items-center gap-4 rounded-[20px] border border-line bg-white px-5 py-4 shadow-key sm:px-6">
                        <r.icon className="h-6 w-6 shrink-0" strokeWidth={1.7} aria-hidden />
                        <div className="min-w-0 flex-1" aria-live="polite">
                            <p className="text-[14px] leading-[19px] text-ink-subtle">{r.name}</p>
                            <Swap id={r.value}>
                                <b className={cn("block text-[19px] font-semibold leading-[26px]", tones[r.tone])}>{r.value}</b>
                                <span className="block text-[14px] leading-[19px] text-ink-subtle">{r.note}</span>
                            </Swap>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    )
}

/* ---- Ask before you ship --------------------------------------------------- */

type Reply = "yes" | "no" | "none"
const replies: Record<Reply, { pick: string; text?: string; results: [string, string, Tone][] }> = {
    yes: {
        pick: "Yes",
        text: "Yes, please send it.",
        results: [["Confirmed", "It moves to To ship", "good"], ["Kept for Hina", "Nobody else can buy this one", "good"], ["Ready to book", "You ship what people really want", "good"]],
    },
    no: {
        pick: "No",
        text: "Sorry, I changed my mind.",
        results: [["Cancelled", "Before it cost you anything", "bad"], ["Back on sale", "The shawl can be ordered again", "good"], ["Nothing booked", "No delivery charge, no return charge", "good"]],
    },
    none: {
        pick: "No answer",
        results: [["Still New", "After 2 days it's marked as waiting", "wait"], ["Kept for now", "Until you confirm or cancel", "wait"], ["Not booked", "Call from the order and ask again", "wait"]],
    },
}
const resultNames = [
    { icon: ClipboardList, name: "The order" },
    { icon: Boxes, name: "Your stock" },
    { icon: Truck, name: "The courier" },
]

export function Ask() {
    const [reply, setReply] = React.useState<Reply>("yes")
    const r = replies[reply]
    return (
        <section id="confirm" className={cn(sectionClass, "scroll-mt-10")}>
            <Container>
                <Heading badge="Confirm" lines={["Ask first.", "Ship second."]}>
                    Every order has a WhatsApp button, with the customer&apos;s name and order number already typed.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <div className="self-center overflow-hidden rounded-[26px] border border-ink bg-white shadow-float">
                        <p className="flex items-center gap-3 border-b border-line px-5 py-4">
                            <Image src="/integrations/marks/whatsapp.svg" alt="" width={28} height={28} />
                            <span>
                                <b className="block text-[16px] font-semibold leading-[21px]">Hina Raza</b>
                                <span className="text-[13px] text-ink-subtle">Order #1042, her first</span>
                            </span>
                        </p>
                        <div className="flex h-[190px] flex-col gap-2.5 bg-[#efeae2] p-4 text-[15px] leading-[21px]">
                            <p className="ml-auto max-w-[86%] rounded-[13px] rounded-tr-[3px] bg-[#d9fdd3] px-3.5 py-2.5">Hi Hina, this is Mehr Studio about your order #1042. Shall we send it to Gulberg, Lahore?</p>
                            <Swap id={reply}>
                                {r.text ? <span className="inline-block max-w-[86%] rounded-[13px] rounded-tl-[3px] bg-white px-3.5 py-2.5">{r.text}</span> : <span className="block pt-3 text-center text-[13px] text-[#667781]">No reply yet</span>}
                            </Swap>
                        </div>
                        <div className="p-4">
                            <p className="mb-2 text-center text-[13px] text-ink-subtle">What does she say?</p>
                            <div role="group" aria-label="Hina's answer" className="grid grid-cols-3 rounded-[13px] bg-sunken p-1">
                                {(Object.keys(replies) as Reply[]).map((k) => (
                                    <button key={k} type="button" aria-pressed={k === reply} onClick={() => setReply(k)} className={cn("relative h-10 rounded-[10px] text-[14px] font-medium", k === reply ? "text-ink" : "text-ink-subtle hover:text-ink")}>
                                        {k === reply && <motion.span layoutId="cod-reply" className="absolute inset-0 rounded-[10px] bg-white shadow-key" transition={{ duration: 0.25 }} />}
                                        <span className="relative">{replies[k].pick}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <Wires key={reply} count={3} rows="right" out />
                    <Stem />
                    <Results items={resultNames.map((n, i) => ({ ...n, value: r.results[i][0], note: r.results[i][1], tone: r.results[i][2] }))} />
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- Book many at once ------------------------------------------------------- */

const couriers = [
    { name: "TCS", logo: "tcs.webp", track: "779 4120 83" },
    { name: "Leopards", logo: "leopards.webp", track: "LE 7730 21" },
    { name: "M&P", logo: "mp.webp", track: "5 0264 11" },
    { name: "Flaship", logo: "flaship.webp", track: "FS 9041 60" },
    { name: "Barq Raftar", track: "BR 3318 47" },
]
const parcels = [
    { no: "#1042", name: "Hina Raza", city: "Lahore", cash: 4999 },
    { no: "#1041", name: "Usman Tariq", city: "Karachi", cash: 4450 },
    { no: "#1040", name: "Maryam Shah", city: "Multan", cash: 2950 },
    { no: "#1039", name: "Bilal Ahmed", city: "Faisalabad", cash: 0 },
    { no: "#1038", name: "Sadia Khan", city: "Peshawar", cash: 3600 },
]

export function BookAll() {
    const [courier, setCourier] = React.useState(0)
    const [off, setOff] = React.useState<string[]>([])
    const [booked, setBooked] = React.useState(0)
    const [busy, setBusy] = React.useState(false)
    const ready = parcels.filter((p) => !off.includes(p.no))
    const done = !busy && booked > 0
    const { name, track } = couriers[courier]

    // One parcel after another, as the real page does it.
    React.useEffect(() => {
        if (!busy) return
        const timer = window.setTimeout(() => {
            setBooked(booked + 1)
            if (booked + 1 >= ready.length) setBusy(false)
        }, 420)
        return () => window.clearTimeout(timer)
    }, [busy, booked, ready.length])

    const choose = (i: number) => {
        setCourier(i)
        setBooked(0)
        setBusy(false)
    }

    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Book" lines={["Today's parcels,", "booked in one go."]}>
                    Tick the orders and pick a courier. Seltrax fills in the addresses and the cash, and brings back the tracking numbers.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[230px_90px_minmax(0,1fr)]">
                    <ul aria-label="Courier" className="max-lg:-mx-4 max-lg:flex max-lg:gap-2 max-lg:overflow-x-auto max-lg:px-4 max-lg:pb-4 max-lg:[scrollbar-width:none] sm:max-lg:mx-0 sm:max-lg:flex-wrap sm:max-lg:justify-center lg:grid lg:auto-rows-fr">
                        {couriers.map((c, i) => (
                            <li key={c.name} className="flex shrink-0 items-center">
                                <button type="button" aria-pressed={i === courier} onClick={() => choose(i)} className={cn("flex w-full items-center gap-3 rounded-[16px] border bg-white px-4 py-3 text-[15px] font-semibold shadow-key transition-colors lg:h-[66px]", i === courier ? "border-ink" : "border-line hover:border-[#a9adb6]")}>
                                    <span className="grid h-8 w-10 shrink-0 place-items-center">{c.logo ? <Image src={`/integrations/marks/${c.logo}`} alt="" width={40} height={26} className="max-h-[26px] w-auto max-w-[40px] object-contain" /> : <Truck className="h-5 w-5" aria-hidden />}</span>
                                    {c.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <Wires count={couriers.length} rows="left" picked={courier} />
                    <div className="flex flex-col overflow-hidden rounded-[26px] border border-ink bg-white shadow-float">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
                            <div>
                                <p className="text-[18px] font-semibold leading-[24px]">Book with courier</p>
                                <p className="text-[14px] text-ink-subtle">
                                    {ready.length} {ready.length === 1 ? "order" : "orders"} with {name}
                                </p>
                            </div>
                            {done ? (
                                <span className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line px-4 text-[14px] font-semibold shadow-key">
                                    <Printer className="h-4 w-4" aria-hidden /> Print {booked} airway {booked === 1 ? "bill" : "bills"}
                                </span>
                            ) : (
                                <button type="button" disabled={busy || ready.length === 0} onClick={() => setBusy(true)} className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#5851ea] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#4a43d6] disabled:opacity-60">
                                    <Truck className="h-4 w-4" aria-hidden /> {busy ? "Booking…" : `Book ${ready.length} ${ready.length === 1 ? "order" : "orders"}`}
                                </button>
                            )}
                        </div>
                        <ul className="grid flex-1 auto-rows-fr text-[14px]">
                            {parcels.map((p) => {
                                const on = !off.includes(p.no)
                                const turn = ready.indexOf(p)
                                const has = on && turn < booked
                                return (
                                    <li key={p.no} className="border-b border-line-soft last:border-b-0">
                                        <label className={cn("flex h-full min-h-[64px] cursor-pointer items-center gap-3 px-4 py-2.5 transition-colors has-[:focus-visible]:bg-surface sm:px-6", !on && "opacity-50")}>
                                            <input
                                                type="checkbox"
                                                className="sr-only"
                                                checked={on}
                                                disabled={busy || done}
                                                onChange={() => setOff((list) => (on ? [...list, p.no] : list.filter((n) => n !== p.no)))}
                                            />
                                            <span aria-hidden className={cn("grid h-[19px] w-[19px] shrink-0 place-items-center rounded-[5px] border", on ? "border-[#5851ea] bg-[#5851ea] text-white" : "border-[#a9adb6]")}>
                                                {on && <Check className="h-3 w-3" strokeWidth={3.2} />}
                                            </span>
                                            <span className="min-w-0 flex-1 leading-[19px]">
                                                <b className="block truncate font-semibold">{p.name}</b>
                                                <span className="block truncate text-[13px] text-ink-subtle">
                                                    {p.no}, {p.city}
                                                </span>
                                            </span>
                                            <span className="shrink-0 text-right leading-[19px]">
                                                <b className="block font-semibold tabular-nums">{p.cash ? rs(p.cash) : "Prepaid"}</b>
                                                <span className={cn("block text-[13px] tabular-nums", has ? "font-medium text-[#0b6b3a]" : "text-ink-subtle")}>{has ? `${track}${turn + 31}` : p.cash ? "to collect" : "nothing to collect"}</span>
                                            </span>
                                        </label>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </Reveal>
                <p className="mt-5 text-balance text-center text-[14px] leading-[20px] text-ink-subtle">You use your own courier account, at your own rates. If you booked somewhere else, type the tracking number in yourself.</p>
            </Container>
        </section>
    )
}

/* ---- The courier says it, the order follows --------------------------------- */

const news: { says: string; at: string; results: [string, string, Tone][] }[] = [
    { says: "Delivered", at: "Hina took the parcel and paid", results: [["Delivered", "Rs 4,999 waits under To collect", "good"], ["Shows Delivered", "On your store's tracking page", "good"], ["A delivered sale", "With the profit on it", "good"]] },
    { says: "On its way back", at: "Nobody took the parcel", results: [["Returning", "It moves to Returns", "wait"], ["Shows it's coming back", "On your store's tracking page", "wait"], ["Still a sale for now", "Until the parcel is back with you", "wait"]] },
    { says: "Returned to you", at: "The parcel is at your door", results: [["Returned", "Add the courier's charge, put it back in stock", "bad"], ["Shows Returned", "On your store's tracking page", "bad"], ["Taken off your sales", "With the return charge counted", "bad"]] },
]
const followers = [
    { icon: ClipboardList, name: "Your order" },
    { icon: MapPinned, name: "What the customer sees" },
    { icon: ChartNoAxesColumn, name: "Your reports" },
]

export function Follows() {
    const [i, setI] = React.useState(0)
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Follow" lines={["The courier updates it.", "So does your order."]}>
                    Seltrax checks your booked parcels with the courier every couple of hours.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[400px_110px_minmax(0,1fr)]">
                    <div className="self-center rounded-[26px] border border-ink bg-white p-4 shadow-float sm:p-5">
                        <p className="flex items-center gap-3 px-1.5 pb-4">
                            <Image src="/integrations/marks/tcs.webp" alt="" width={44} height={26} className="h-auto w-[44px]" />
                            <span>
                                <b className="block text-[16px] font-semibold leading-[21px]">TCS says</b>
                                <span className="text-[13px] tabular-nums text-ink-subtle">779 4120 8365</span>
                            </span>
                        </p>
                        <div role="group" aria-label="What the courier says" className="space-y-2">
                            {news.map((n, k) => (
                                <button key={n.says} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={cn("flex w-full items-center gap-3 rounded-[16px] border px-4 py-3.5 text-left transition-colors", k === i ? "border-ink bg-surface" : "border-line hover:border-[#a9adb6]")}>
                                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors", k === i ? "bg-ink text-white" : "bg-sunken")}>{k === 0 ? <Check className="h-4 w-4" strokeWidth={2.6} aria-hidden /> : <Undo2 className="h-4 w-4" aria-hidden />}</span>
                                    <span>
                                        <b className="block text-[16px] font-semibold leading-[21px]">{n.says}</b>
                                        <span className="block text-[14px] leading-[19px] text-ink-subtle">{n.at}</span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <Wires key={i} count={3} rows="right" out />
                    <Stem />
                    <Results items={followers.map((f, k) => ({ ...f, value: news[i].results[k][0], note: news[i].results[k][1], tone: news[i].results[k][2] }))} />
                </Reveal>
                {/* Take this out when refusal alerts and reattempts ship. */}
                <p className="mx-auto mt-6 flex max-w-[760px] flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-balance text-center text-[14px] leading-[20px] text-ink-subtle">
                    <span className="rounded-[6px] bg-line px-2 py-0.5 text-[12px] font-medium text-ink-muted">Coming soon</span>
                    An alert when a customer refuses, and another delivery attempt without leaving Seltrax.
                </p>
            </Container>
        </section>
    )
}

/* ---- What's left to collect --------------------------------------------------- */

const owed = [
    { no: "#1042", name: "Hina Raza", courier: 0, cash: 4999 },
    { no: "#1031", name: "Saima Noor", courier: 0, cash: 4999 },
    { no: "#1029", name: "Ahmed Jan", courier: 0, cash: 2750 },
    { no: "#1028", name: "Junaid Butt", courier: 1, cash: 5200 },
    { no: "#1026", name: "Zoya Mir", courier: 1, cash: 3100 },
    { no: "#1033", name: "Kamran Ali", courier: 2, cash: 4450 },
    { no: "#1024", name: "Fatima Zia", courier: 2, cash: 1950 },
]

export function Collect() {
    const [courier, setCourier] = React.useState(0)
    const [paid, setPaid] = React.useState<string[]>([])
    const left = (c: number) => owed.filter((o) => o.courier === c && !paid.includes(o.no)).reduce((sum, o) => sum + o.cash, 0)
    const total = left(courier)

    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Collect" lines={["Delivered isn't paid.", "So you see both."]}>
                    Filter your delivered orders by courier to see the cash that hasn&apos;t reached you yet.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[330px_100px_minmax(0,1fr)]">
                    <ul aria-label="Courier" className="grid grid-cols-3 gap-2 max-lg:pb-3 lg:auto-rows-fr lg:grid-cols-1 lg:gap-0">
                        {couriers.slice(0, 3).map((c, i) => (
                            <li key={c.name} className="flex items-center">
                                <button type="button" aria-pressed={i === courier} onClick={() => setCourier(i)} className={cn("flex w-full items-center gap-4 rounded-[18px] border bg-white px-3 py-3.5 text-left shadow-key transition-colors max-lg:flex-col max-lg:gap-1.5 max-lg:text-center lg:px-5 lg:py-5", i === courier ? "border-ink" : "border-line hover:border-[#a9adb6]")}>
                                    <Image src={`/integrations/marks/${c.logo}`} alt="" width={48} height={30} className="h-[30px] w-[48px] object-contain" />
                                    <span>
                                        <b className="block text-[14px] font-semibold leading-[19px] lg:text-[17px] lg:leading-[23px]">{c.name}</b>
                                        <span className={cn("block text-[13px] tabular-nums lg:text-[15px]", left(i) ? "text-[#a35b00]" : "text-[#0b6b3a]")}>{left(i) ? rs(left(i)) : "All paid"}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <Wires count={3} rows="left" picked={courier} />
                    <div className="rounded-[26px] border border-ink bg-white p-4 shadow-float sm:p-6">
                        <p className="text-[14px] text-ink-subtle">Delivered by {couriers[courier].name}, still to collect</p>
                        <p aria-live="polite" className="font-heading text-[42px] leading-[52px] tabular-nums sm:text-[52px] sm:leading-[62px]">
                            <Swap id={`${courier}-${total}`}>{rs(total)}</Swap>
                        </p>
                        <ul className="mt-3 min-h-[186px] border-t border-line text-[15px]">
                            {owed
                                .filter((o) => o.courier === courier)
                                .map((o) => {
                                    const got = paid.includes(o.no)
                                    return (
                                        <li key={o.no} className="flex min-h-[62px] items-center gap-3 border-b border-line-soft last:border-b-0">
                                            <span className="min-w-0 flex-1 leading-[19px]">
                                                <b className="block truncate font-semibold">{o.name}</b>
                                                <span className="block text-[13px] tabular-nums text-ink-subtle">
                                                    {o.no}, {rs(o.cash)}
                                                </span>
                                            </span>
                                            <button type="button" aria-pressed={got} onClick={() => setPaid((list) => (got ? list.filter((n) => n !== o.no) : [...list, o.no]))} className={cn("inline-flex h-9 w-[124px] shrink-0 items-center justify-center gap-1.5 rounded-[10px] text-[14px] font-medium transition-colors", got ? "bg-[#e7f6ec] text-[#0b6b3a]" : "border border-line shadow-key hover:bg-surface")}>
                                                {got && <Check className="h-4 w-4" strokeWidth={2.6} aria-hidden />} {got ? "Paid" : "Mark as paid"}
                                            </button>
                                        </li>
                                    )
                                })}
                        </ul>
                    </div>
                </Reveal>
                <p className="mx-auto mt-5 max-w-[640px] text-balance text-center text-[14px] leading-[20px] text-ink-subtle">The courier pays you directly, and Seltrax takes no cut. You mark an order as paid when the money reaches you.</p>
            </Container>
        </section>
    )
}

/* ---- FAQ ---------------------------------------------------------------------- */

const faqs = [
    { q: "Which couriers can I book with?", a: "TCS, Leopards, M&P, Flaship and Barq Raftar. You connect your own courier account once, on the Integrations page. With any other courier, type the tracking number in yourself." },
    { q: "Do I have to confirm every order?", a: "No, it's your choice. Nothing goes to a courier until you book it, so you can confirm every order, only the first-time customers, or none." },
    { q: "Does Seltrax collect the cash for me?", a: "No. Your courier collects it and pays you, the same as now. Seltrax tells the courier how much to collect, and shows you which delivered orders you haven't been paid for." },
    { q: "Can customers pay online as well?", a: "Yes. You can offer cash on delivery, a bank deposit and online payments side by side. A paid order goes to the courier with nothing to collect." },
    { q: "What happens when a parcel comes back?", a: "The order moves to Returns. Enter what the courier charged and choose whether the items go back in stock. The charge is taken off your profit." },
    { q: "Does it cost extra?", a: "No. All of it is part of the one Seltrax plan. You pay your courier their own delivery rates." },
]

export function CODFAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 lg:pb-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>Questions about cash on delivery</h2>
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
