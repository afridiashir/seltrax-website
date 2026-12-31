"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import {
    ArrowUpRight,
    Banknote,
    Check,
    CreditCard,
    Eye,
    EyeOff,
    Gauge,
    Keyboard,
    Languages,
    ListChecks,
    Lock,
    MapPin,
    Minus,
    Phone,
    Receipt,
    RotateCcw,
    ShieldCheck,
    Smartphone,
    Timer,
    UserRound,
    X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { HomeNavbar } from "@/components/home/navbar"
import { HeroBackdrop, ACCENT, Container, Flag, Reveal, Display, h2Class, SectionBadge } from "@/components/home/ui"

const DEMO_URL = "https://calendar.app.google/gBGzD46JoktRZFa78"
const ease = [0.22, 1, 0.36, 1] as const
const float = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
})

/* ---- Field configurator ------------------------------------------------ */

type Mode = "required" | "optional" | "hidden"
type Field = { key: string; label: string; placeholder: string; mode: Mode; locked?: boolean; seconds: number; kind?: "tel" | "email" | "select" | "textarea" | "text" }

const defaults: Field[] = [
    { key: "name", label: "Full name", placeholder: "Hira Malik", mode: "required", locked: true, seconds: 5, kind: "text" },
    { key: "phone", label: "Phone number", placeholder: "03XX XXXXXXX", mode: "required", locked: true, seconds: 6, kind: "tel" },
    { key: "city", label: "City", placeholder: "Lahore", mode: "required", seconds: 3, kind: "select" },
    { key: "address", label: "Address", placeholder: "House, street, area", mode: "required", seconds: 9, kind: "text" },
    { key: "email", label: "Email", placeholder: "you@example.com", mode: "optional", seconds: 7, kind: "email" },
    { key: "alt", label: "Alternate phone", placeholder: "03XX XXXXXXX", mode: "hidden", seconds: 6, kind: "tel" },
    { key: "postal", label: "Postal code", placeholder: "54000", mode: "hidden", seconds: 4, kind: "text" },
    { key: "landmark", label: "Nearby landmark", placeholder: "Opposite Al-Fatah", mode: "hidden", seconds: 6, kind: "text" },
    { key: "note", label: "Order note", placeholder: "Call before delivery", mode: "optional", seconds: 5, kind: "textarea" },
    { key: "whatsapp", label: "Order updates on WhatsApp", placeholder: "", mode: "optional", seconds: 1, kind: "text" },
]

const modeMeta: Record<Mode, { label: string; icon: React.ElementType }> = {
    required: { label: "Required", icon: Check },
    optional: { label: "Optional", icon: Minus },
    hidden: { label: "Hidden", icon: EyeOff },
}

export function CheckoutHero() {
    return (
        <section className="relative">
            <HeroBackdrop />
            <div className="relative z-30">
                <HomeNavbar />
                <Container className="pb-10 pt-10 text-center lg:pb-16 lg:pt-16">
                    <motion.span {...float(0)} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[11px] font-medium text-ink-soft lg:text-[12px]">
                        <ShieldCheck className="h-3 w-3" style={{ color: ACCENT }} />
                        Checkout
                    </motion.span>
                    <motion.h1 {...float(0.05)} className="mx-auto mt-4 max-w-[820px] text-[36px] font-semibold leading-[1.08] tracking-[-0.01em] sm:text-[50px] lg:text-[64px]">
                        Frictionless
                        <br />
                        <Display>checkout</Display>
                    </motion.h1>
                    <motion.p {...float(0.1)} className="mx-auto mt-4 max-w-[560px] text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
                        One page. A phone number and an address. Cash on delivery already selected. Everything else is a field
                        you decide to require, make optional, or hide — because every extra field on a phone screen is a
                        customer who doesn&apos;t finish.
                    </motion.p>
                    <motion.div {...float(0.15)} className="mt-6 flex flex-wrap items-center justify-center gap-2">
                        <Link href={REGISTER_URL} className="inline-flex items-center gap-1 rounded-lg bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-black shadow-button">
                            Start free trial <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <a href="#fields" className="inline-flex items-center gap-1 rounded-lg border border-line-strong bg-white px-4 py-2.5 text-[14px] font-medium transition-colors hover:bg-surface lg:px-5">
                            Configure the fields
                        </a>
                    </motion.div>
                    <motion.div {...float(0.2)} className="mx-auto mt-8 grid max-w-[640px] grid-cols-3 gap-3">
                        {[
                            ["1", "page, no steps"],
                            ["4", "fields by default"],
                            ["0", "accounts to create"],
                        ].map(([n, l]) => (
                            <div key={l}>
                                <Display className="block text-[34px] leading-none lg:text-[44px]">{n}</Display>
                                <p className="mt-1 text-[10px] text-ink-muted lg:text-[12px]">{l}</p>
                            </div>
                        ))}
                    </motion.div>
                </Container>
            </div>
        </section>
    )
}

export function FieldConfigurator() {
    const [fields, setFields] = React.useState<Field[]>(defaults)
    const setMode = (key: string, mode: Mode) => setFields((f) => f.map((x) => (x.key === key ? { ...x, mode } : x)))
    const reset = () => setFields(defaults)
    const visible = fields.filter((f) => f.mode !== "hidden")
    const required = fields.filter((f) => f.mode === "required")
    const seconds = visible.reduce((a, f) => a + (f.mode === "required" ? f.seconds : Math.round(f.seconds * 0.35)), 0) + 6 // + tap to place order

    return (
        <Container>
            <section id="fields" className="scroll-mt-6 pb-6 pt-12 lg:pt-20">
                <Reveal>
                    <SectionBadge>Your checkout, your fields</SectionBadge>
                    <h2 className={h2Class}>Require it, make it optional, or hide it</h2>
                    <p className="mx-auto mt-3 max-w-[560px] text-center text-[11px] text-ink-muted lg:text-[13px]">
                        Flip any field and watch the checkout change. Name and phone stay — a COD order can&apos;t be delivered without them.
                    </p>
                </Reveal>

                <Reveal className="mt-8 lg:mt-12">
                    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-white p-3 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-6 lg:p-5">
                        {/* Settings */}
                        <div className="rounded-xl border border-line-soft bg-surface p-3 lg:p-4">
                            <div className="flex items-center justify-between px-1">
                                <p className="text-[13px] font-semibold text-ink-subtle">Checkout fields</p>
                                <button type="button" onClick={reset} className="inline-flex items-center gap-1 rounded-lg border border-line-strong px-2.5 py-1 text-[10px] font-medium transition-colors hover:bg-sunken">
                                    <RotateCcw className="h-3 w-3" /> Defaults
                                </button>
                            </div>
                            <ul className="mt-2 divide-y divide-line-soft">
                                {fields.map((f) => (
                                    <li key={f.key} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                                        <div className="min-w-0">
                                            <p className="text-[12px] font-medium lg:text-[13px]">
                                                {f.label}
                                                {f.locked && <span className="ml-1.5 inline-flex items-center gap-0.5 rounded-full bg-sunken px-1.5 py-0.5 text-[9px] font-medium text-ink-subtle"><Lock className="h-2.5 w-2.5" /> always</span>}
                                            </p>
                                        </div>
                                        <div role="radiogroup" aria-label={`${f.label} mode`} className="flex rounded-lg bg-sunken p-0.5">
                                            {(Object.keys(modeMeta) as Mode[]).map((m) => {
                                                const on = f.mode === m
                                                const disabled = !!f.locked && m !== "required"
                                                const M = modeMeta[m]
                                                return (
                                                    <button key={m} type="button" role="radio" aria-checked={on} disabled={disabled} onClick={() => setMode(f.key, m)} className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors lg:text-[11px]", on ? "bg-ink text-white" : "text-ink-subtle hover:text-ink", disabled && "cursor-not-allowed opacity-40 hover:text-ink-subtle")}>
                                                        <M.icon className="h-3 w-3" /> {M.label}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-3 grid grid-cols-3 gap-2">
                                {[
                                    { l: "Fields shown", v: String(visible.length) },
                                    { l: "Required", v: String(required.length) },
                                    { l: "Est. time to order", v: `~${seconds}s`, hot: true },
                                ].map((s) => (
                                    <div key={s.l} className={cn("rounded-lg p-2.5 lg:p-3", s.hot ? "text-white" : "bg-surface")} style={s.hot ? { background: ACCENT } : undefined}>
                                        <p className={cn("text-[9px] lg:text-[10px]", s.hot ? "text-white/70" : "text-ink-subtle")}>{s.l}</p>
                                        <AnimatePresence mode="popLayout" initial={false}>
                                            <motion.p key={s.v} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18 }} className="text-[16px] font-semibold tabular-nums lg:text-[20px]">
                                                {s.v}
                                            </motion.p>
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-2 px-1 text-[14px] leading-relaxed text-ink-subtle lg:text-[15px]">
                                Time estimate is illustrative — typical thumb-typing on a phone, with numeric keyboards for numbers and a picker for city.
                            </p>
                        </div>

                        {/* Live preview */}
                        <div className="flex justify-center rounded-xl border border-line-soft bg-surface p-4">
                            <div className="w-full max-w-[280px]">
                                <p className="mb-3 text-center text-[13px] font-semibold text-ink-subtle">Live preview</p>
                                <div className="overflow-hidden rounded-[26px] border-[5px] border-ink bg-surface shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)]">
                                    <div className="mx-auto mt-1.5 h-3 w-12 rounded-full bg-ink" />
                                    <div className="px-3 pb-4 pt-3">
                                        <div className="flex items-center justify-between text-[9px]">
                                            <span className="font-semibold">Checkout</span>
                                            <span className="inline-flex items-center gap-1 text-ink-subtle"><Lock className="h-2.5 w-2.5" /> Secure</span>
                                        </div>
                                        <div className="mt-2 flex items-center justify-between rounded-lg bg-white px-2.5 py-2 text-[9px] ring-1 ring-line-soft">
                                            <span className="flex items-center gap-1.5"><span className="h-5 w-5 rounded bg-[#1F3A5F]" /> Cotton Kurta — Navy · M</span>
                                            <span className="font-semibold">Rs 2,450</span>
                                        </div>
                                        <motion.div layout className="mt-2 space-y-1.5">
                                            <AnimatePresence initial={false}>
                                                {visible.map((f) => (
                                                    <motion.div key={f.key} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease }} className="overflow-hidden">
                                                        {f.key === "whatsapp" ? (
                                                            <label className="flex items-center gap-2 px-0.5 py-1 text-[8.5px]">
                                                                <span className="grid h-3.5 w-3.5 place-items-center rounded border border-line-strong bg-white"><Check className="h-2.5 w-2.5" style={{ color: ACCENT }} /></span>
                                                                Send order updates on WhatsApp <span className="text-ink-subtle">(optional)</span>
                                                            </label>
                                                        ) : (
                                                            <div className={cn("rounded-lg bg-white px-2.5 ring-1 ring-line-soft", f.kind === "textarea" ? "py-2" : "py-1.5")}>
                                                                <p className="text-[7.5px] text-ink-subtle">
                                                                    {f.label} {f.mode === "optional" && <span>(optional)</span>}
                                                                </p>
                                                                <div className="flex items-center justify-between">
                                                                    <p className={cn("text-[9px]", f.kind === "textarea" && "pb-2")} style={{ color: "#A3A3A3" }}>{f.placeholder}</p>
                                                                    {f.kind === "tel" && <Keyboard className="h-2.5 w-2.5 text-ink-faint" />}
                                                                    {f.kind === "select" && <MapPin className="h-2.5 w-2.5 text-ink-faint" />}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </motion.div>
                                                ))}
                                            </AnimatePresence>
                                        </motion.div>
                                        <div className="mt-2 space-y-1">
                                            <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[8.5px] text-white" style={{ background: ACCENT }}>
                                                <span className="inline-flex items-center gap-1 font-medium"><Banknote className="h-3 w-3" /> Cash on Delivery</span>
                                                <span className="grid h-3 w-3 place-items-center rounded-full bg-white"><Check className="h-2 w-2" style={{ color: ACCENT }} /></span>
                                            </div>
                                            <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[8.5px] ring-1 ring-line-soft">
                                                <span className="inline-flex items-center gap-1 text-ink-muted"><CreditCard className="h-3 w-3" /> Pay online</span>
                                                <span className="h-3 w-3 rounded-full border border-line-strong" />
                                            </div>
                                        </div>
                                        <div className="mt-2 flex justify-between text-[8.5px] text-ink-muted"><span>Delivery</span><span>Rs 150</span></div>
                                        <div className="mt-0.5 flex justify-between text-[9px] font-semibold"><span>Total</span><span>Rs 2,600</span></div>
                                        <div className="mt-2 rounded-lg bg-ink py-2 text-center text-[9px] font-semibold text-white">Place order · Rs 2,600</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>
        </Container>
    )
}

/* ---- Why it's fast ------------------------------------------------------ */

const fast = [
    { icon: ListChecks, title: "One page, no steps", desc: "Contact, address, payment and the order summary on a single screen. No 'continue to shipping', no progress bar, no second load." },
    { icon: Phone, title: "Phone number first", desc: "The first thing we ask for is the one thing a COD delivery can't happen without. Everything else follows." },
    { icon: Keyboard, title: "The right keyboard, every time", desc: "Numeric keypads for phone and postcode, a city picker instead of free text, address fields that autofill." },
    { icon: UserRound, title: "Returning customers, remembered", desc: "Enter the phone number and the last address fills in. Two taps to reorder." },
    { icon: Banknote, title: "COD already selected", desc: "No payment decision to make. Online payment is there for those who want it, one tap away." },
    { icon: Receipt, title: "Fees shown before the tap", desc: "Delivery and COD charges appear in the total up front — no surprise on the confirmation, no refused parcel later." },
    { icon: Timer, title: "Fast on the slowest phone", desc: "Tiny page, no scripts from apps, inline errors — it works on a budget Android on 3G." },
    { icon: Languages, title: "Urdu or English", desc: "Labels and messages in the language your customers actually read." },
]

export function WhyFast() {
    return (
        <Container>
            <section className="pb-6 pt-14 lg:pt-24">
                <Reveal>
                    <SectionBadge>Every second counts</SectionBadge>
                    <h2 className={h2Class}>Why it converts</h2>
                    <p className="mx-auto mt-4 max-w-[560px] text-center text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">
                        The checkout is where most stores lose the sale they already made. Ours is designed to be finished with one thumb, in under a minute, with nothing to think about.
                    </p>
                </Reveal>
                <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-4">
                    {fast.map((f, i) => (
                        <Reveal key={f.title} delay={i * 0.05}>
                            <div className="h-full rounded-2xl border border-line bg-white p-5 transition-colors hover:border-line-strong">
                                <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-white"><f.icon className="h-4 w-4" /></span>
                                <p className="mt-4 text-[13px] font-semibold lg:text-[15px]">{f.title}</p>
                                <p className="mt-1 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{f.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
        </Container>
    )
}

/* ---- Per-field controls --------------------------------------------------- */

const controls: { icon: React.ElementType; title: string; items: string[] }[] = [
    { icon: Eye, title: "Visibility", items: ["Required, optional or hidden — per field", "Name and phone always required (COD needs them)", "Add custom fields: text, dropdown, checkbox", "Show a field only for certain cities or products"] },
    { icon: ListChecks, title: "Order & labels", items: ["Reorder fields by drag", "Rename any label and placeholder", "Helper text under a field", "Group fields: Contact · Delivery · Notes"] },
    { icon: ShieldCheck, title: "Validation", items: ["Pakistani mobile format enforced", "City picker limited to courier coverage", "Minimum address length", "Inline errors before the tap, not after"] },
    { icon: Banknote, title: "Payment & fees", items: ["COD default, online optional — or online only", "COD fee flat or per city", "Delivery fee per city / weight / free above Rs X", "Fees itemised in the summary"] },
    { icon: Gauge, title: "Behaviour", items: ["Remember returning customers by phone", "Auto-fill city from phone prefix", "Minimum / maximum order value", "Quantity limits per product"] },
    { icon: Smartphone, title: "Confirmation", items: ["Thank-you page with order number", "SMS / WhatsApp confirmation", "One-tap 'confirm my order' link", "Tracking link once dispatched"] },
]

export function FieldControls() {
    return (
        <Container>
            <section className="pb-6 pt-14 lg:pt-24">
                <Reveal>
                    <SectionBadge>Every field, every rule</SectionBadge>
                    <h2 className={h2Class}>What you can change</h2>
                </Reveal>
                <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-4">
                    {controls.map((c, i) => (
                        <Reveal key={c.title} delay={i * 0.04}>
                            <div className="h-full rounded-2xl border border-line bg-white p-5 lg:p-6">
                                <div className="flex items-center gap-2.5">
                                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-white"><c.icon className="h-4 w-4" /></span>
                                    <p className="text-[13px] font-semibold lg:text-[15px]">{c.title}</p>
                                </div>
                                <ul className="mt-3 space-y-1.5">
                                    {c.items.map((it) => (
                                        <li key={it} className="flex items-start gap-2 text-[10.5px] leading-snug text-ink-soft lg:text-[12.5px]">
                                            <Check className="mt-0.5 h-3 w-3 shrink-0" style={{ color: ACCENT }} /> {it}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
        </Container>
    )
}

/* ---- Spec sheet + comparison --------------------------------------------- */

const sheet = [
    ["Pages", "1"],
    ["Default fields", "Name · phone · city · address (4)"],
    ["Always required", "Name, phone"],
    ["Field modes", "Required · optional · hidden, per field"],
    ["Custom fields", "Text, dropdown, checkbox — unlimited"],
    ["Account", "Guest checkout; no password ever"],
    ["Phone input", "inputmode=tel, PK format validated"],
    ["City", "Picker, limited to courier coverage"],
    ["Autofill", "autocomplete attributes on every field"],
    ["Returning customers", "Recognised by phone; address pre-filled"],
    ["Default payment", "Cash on Delivery"],
    ["Online payment", "Optional, alongside COD"],
    ["Fees", "COD & delivery, flat or per city, shown in total"],
    ["Input size", "16px minimum — no zoom on focus"],
    ["Errors", "Inline, per field, before submit"],
    ["Confirmation", "Thank-you page + SMS / WhatsApp"],
    ["Languages", "English, Urdu"],
]

export function CheckoutSpec() {
    return (
        <Container>
            <section className="pb-6 pt-14 lg:pt-24">
                <Reveal>
                    <SectionBadge>Spec sheet</SectionBadge>
                    <h2 className={h2Class}>The checkout, itemised</h2>
                </Reveal>
                <Reveal className="mt-8 lg:mt-12">
                    <div className="overflow-hidden rounded-2xl border border-line bg-white">
                        <table className="w-full border-collapse text-[11px] lg:text-[13px]">
                            <tbody>
                                {sheet.map(([k, v], i) => (
                                    <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-surface"}>
                                        <th scope="row" className="w-1/2 px-4 py-3 text-left font-medium text-ink-muted lg:px-6">{k}</th>
                                        <td className="px-4 py-3 font-medium lg:px-6">{v}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Reveal>
            </section>
        </Container>
    )
}

type Cell = "yes" | "no" | "partial"
const rows: { row: string; s: Cell; sh: Cell; w: Cell }[] = [
    { row: "Single-page checkout", s: "yes", sh: "yes", w: "partial" },
    { row: "Require / optional / hide any field, no plugin", s: "yes", sh: "no", w: "partial" },
    { row: "Custom fields without an app", s: "yes", sh: "no", w: "no" },
    { row: "Phone-first, COD selected by default", s: "yes", sh: "no", w: "partial" },
    { row: "City picker tied to courier coverage", s: "yes", sh: "no", w: "no" },
    { row: "Returning customer recognised by phone", s: "yes", sh: "partial", w: "no" },
    { row: "COD / delivery fees per city, shown up front", s: "yes", sh: "partial", w: "partial" },
    { row: "Checkout edits available on every plan", s: "yes", sh: "no", w: "yes" },
]
function CellIcon({ v }: { v: Cell }) {
    if (v === "yes") return <span className="inline-grid h-6 w-6 place-items-center rounded-full text-white" style={{ background: ACCENT }}><Check className="h-3.5 w-3.5" /></span>
    if (v === "partial") return <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-line text-ink-muted"><Minus className="h-3.5 w-3.5" /></span>
    return <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-sunken text-ink-subtle"><X className="h-3.5 w-3.5" /></span>
}

export function CheckoutComparison() {
    return (
        <Container>
            <section className="pb-6 pt-14 lg:pt-24">
                <Reveal>
                    <SectionBadge>Side by side</SectionBadge>
                    <h2 className={h2Class}>Checkout on Seltrax vs elsewhere</h2>
                </Reveal>
                <Reveal className="mt-8 lg:mt-12">
                    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
                        <table className="w-full sm:min-w-[560px] border-collapse text-[11px] lg:text-[13px]">
                            <thead>
                                <tr className="border-b border-line bg-surface">
                                    <th className="py-3 pl-4 pr-1.5 text-left font-medium text-ink-subtle sm:px-4 lg:px-6">Checkout</th>
                                    <th className="px-1.5 py-3 text-center font-semibold sm:px-4 lg:px-6">Seltrax</th>
                                    <th className="px-1.5 py-3 text-center font-medium text-ink-subtle sm:px-4 lg:px-6">Shopify</th>
                                    <th className="px-1.5 py-3 text-center font-medium text-ink-subtle sm:px-4 lg:px-6">WooCommerce</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r) => (
                                    <tr key={r.row} className="border-b border-line-soft last:border-b-0">
                                        <td className="py-3 pl-4 pr-1.5 sm:px-4 lg:px-6">{r.row}</td>
                                        <td className="px-1.5 py-3 text-center sm:px-4 lg:px-6"><CellIcon v={r.s} /></td>
                                        <td className="px-1.5 py-3 text-center sm:px-4 lg:px-6"><CellIcon v={r.sh} /></td>
                                        <td className="px-1.5 py-3 text-center sm:px-4 lg:px-6"><CellIcon v={r.w} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Reveal>
            </section>
        </Container>
    )
}

/* ---- FAQ ------------------------------------------------------------------ */

const faqs = [
    { q: "Can I remove the email field completely?", a: "Yes — set it to Hidden and it's gone from the checkout. Name and phone are the only fields that can't be hidden, because a cash-on-delivery order can't be delivered without them." },
    { q: "Can I add my own fields?", a: "Yes. Add a text field, a dropdown or a checkbox — a delivery time slot, a gift message, a 'how did you hear about us' — and mark each one required or optional. They show on the order and in exports." },
    { q: "Do customers need an account?", a: "No. Checkout is guest-only by default. Returning customers are recognised by their phone number and their last address is pre-filled." },
    { q: "Can I turn on online payment?", a: "Yes, alongside COD or instead of it. COD stays selected by default unless you change that." },
    { q: "Can I charge different delivery fees by city?", a: "Yes. Set a flat fee, per-city fees, free delivery above an order value, or a separate COD fee — all shown in the total before the customer places the order." },
]

export function CheckoutFAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 pt-14 lg:pb-24 lg:pt-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>Questions about the checkout</h2>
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
                            Set up your checkout <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link href="/cash-on-delivery" className="inline-flex items-center gap-1 rounded-lg border border-line-strong px-4 py-2 text-[14px] font-medium transition-colors hover:bg-sunken bg-white">
                            <Flag code="pk" size={14} /> How COD works after the order
                        </Link>
                        <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[12px] font-medium text-ink-muted hover:text-ink">
                            Book a demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </Reveal>
            </section>
        </Container>
    )
}
