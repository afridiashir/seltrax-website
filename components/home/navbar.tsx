"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ChevronDown, Menu, Phone, X, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { LOGIN_URL, REGISTER_URL } from "@/lib/config"
import { DEMO_URL, NAV, type NavGroup, type NavItem, type NavLink } from "./nav-data"
import { Logo, primaryButton, secondaryButton } from "./ui"

const ease = [0.22, 1, 0.36, 1] as const
const CLOSE_DELAY = 160

export function HomeNavbar() {
    const [open, setOpen] = React.useState<string | null>(null)
    const [mobile, setMobile] = React.useState(false)
    const header = React.useRef<HTMLElement>(null)
    const hovering = React.useRef(false)
    const closeTimer = React.useRef<number | null>(null)

    const cancelClose = () => {
        if (closeTimer.current) window.clearTimeout(closeTimer.current)
        closeTimer.current = null
    }
    const scheduleClose = () => {
        cancelClose()
        closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY)
    }
    const show = (label: string) => {
        cancelClose()
        setOpen(label)
    }

    React.useEffect(() => {
        const close = () => {
            setOpen(null)
            setMobile(false)
        }
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return
            // Don't lose the keyboard's place when the menu it was in goes away.
            if (header.current?.contains(document.activeElement)) header.current.querySelector<HTMLElement>("[aria-expanded=true]")?.focus()
            close()
        }
        const onPointerDown = (e: PointerEvent) => !header.current?.contains(e.target as Node) && close()
        window.addEventListener("keydown", onKey)
        window.addEventListener("pointerdown", onPointerDown)
        return () => {
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("pointerdown", onPointerDown)
        }
    }, [])

    return (
        // The spacer keeps the fixed bar from covering the hero.
        <div className="h-20 lg:h-24">
            <header
                ref={header}
                onMouseLeave={scheduleClose}
                onMouseEnter={cancelClose}
                onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
                className="fixed inset-x-0 top-0 z-50 px-2 pt-[7px] sm:px-3 lg:px-5"
            >
                <div className="relative mx-auto max-w-[1203px]">
                    <div className="flex h-[58px] items-center rounded-[18px] bg-[#f7f7f7]/95 pl-3 pr-3 text-[13px] font-medium backdrop-blur">
                        <Link href="/" aria-label="Seltrax home" onClick={() => setOpen(null)} className="shrink-0">
                            <Logo />
                        </Link>

                        <nav className="ml-6 hidden items-center lg:flex xl:ml-9" aria-label="Main">
                            {NAV.map((item) =>
                                item.kind === "link" ? (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onMouseEnter={() => show("")}
                                        className="whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors hover:bg-black/5 xl:px-[15px]"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <React.Fragment key={item.label}>
                                        {/* A mouse opens the menu by hovering, so its click must not close it
                                            again. A tap or the Enter key toggles it. */}
                                        <button
                                            type="button"
                                            aria-expanded={open === item.label}
                                            onPointerEnter={(e) => {
                                                hovering.current = e.pointerType === "mouse"
                                                if (hovering.current) show(item.label)
                                            }}
                                            onPointerLeave={() => {
                                                hovering.current = false
                                            }}
                                            onClick={() => (hovering.current ? show(item.label) : setOpen((o) => (o === item.label ? null : item.label)))}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors hover:bg-black/5 xl:px-[15px]",
                                                open === item.label && "bg-black/5",
                                            )}
                                        >
                                            {item.label}
                                            <ChevronDown className={cn("h-3 w-3 text-ink-subtle transition-transform duration-200", open === item.label && "rotate-180")} />
                                        </button>
                                        {/* Follows its button, so Tab goes from one to the other. */}
                                        <AnimatePresence>
                                            {open === item.label && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -6 }}
                                                    transition={{ duration: 0.22, ease }}
                                                    className="absolute inset-x-0 top-full pt-2 font-normal"
                                                >
                                                    <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-float">
                                                        {item.kind === "mega" ? <MegaPanel item={item} onNavigate={() => setOpen(null)} /> : <ListPanel links={item.links} onNavigate={() => setOpen(null)} />}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
                                ),
                            )}
                        </nav>

                        <div className="ml-auto flex items-center">
                            <a
                                href={DEMO_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hidden items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2 transition-colors hover:bg-black/5 lg:inline-flex xl:px-[15px]"
                            >
                                <span aria-hidden className="hidden -space-x-1 xl:flex">
                                    <span className="z-10 grid h-[22px] w-[22px] place-items-center rounded-full bg-ink ring-2 ring-[#f7f7f7]">
                                        <Zap className="h-3 w-3" color="#fff" fill="#fff" />
                                    </span>
                                    <span className="grid h-[22px] w-[22px] place-items-center rounded-full border border-line bg-white">
                                        <Phone className="h-3 w-3" />
                                    </span>
                                </span>
                                Book a demo
                            </a>
                            <Link href={LOGIN_URL} className="hidden whitespace-nowrap rounded-lg px-3 py-2 transition-colors hover:bg-black/5 sm:block lg:px-2.5 xl:px-[15px]">
                                Sign in
                            </Link>
                            <Link href={REGISTER_URL} className={cn(primaryButton, "ml-2")}>
                                Get started
                            </Link>
                            <button
                                type="button"
                                aria-label="Toggle menu"
                                aria-expanded={mobile}
                                onClick={() => setMobile((o) => !o)}
                                className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-line bg-white lg:hidden"
                            >
                                {mobile ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {mobile && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2, ease }}
                                className="absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[18px] border border-line bg-white p-3 shadow-float lg:hidden"
                            >
                                <MobileMenu onNavigate={() => setMobile(false)} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </header>
        </div>
    )
}

/* ---- Mega panel: every category shown at once as a column of links ------ */

function MegaPanel({ item, onNavigate }: { item: Extract<NavItem, { kind: "mega" }>; onNavigate: () => void }) {
    return (
        <div>
            <div
                className="grid gap-x-4 gap-y-6 p-5 lg:p-6"
                style={{ gridTemplateColumns: `repeat(${item.groups.length}, minmax(0, 1fr))` }}
            >
                {item.groups.map((g: NavGroup) => (
                    <div key={g.label} className="min-w-0">
                        <p className="px-3 text-[13px] font-semibold text-ink-subtle">{g.label}</p>
                        <ul className="mt-2 space-y-0.5">
                            {g.links.map((l) => (
                                <li key={l.title}>
                                    <NavLinkRow link={l} onNavigate={onNavigate} />
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* CTA strip */}
            <div className="flex items-center justify-between gap-6 border-t border-line bg-surface px-8 py-4 lg:px-9">
                <p className="text-[14px] text-ink-muted">
                    <span className="font-medium text-ink">{item.cta.title}{item.cta.title.endsWith("?") ? "" : "."}</span> {item.cta.desc}
                </p>
                <a href={item.cta.href} onClick={onNavigate} className={cn(secondaryButton, "shrink-0")}>
                    {item.cta.label} <ArrowRight className="h-3.5 w-3.5" />
                </a>
            </div>
        </div>
    )
}

function ListPanel({ links, onNavigate }: { links: NavLink[]; onNavigate: () => void }) {
    return (
        <ul className="grid grid-cols-2 gap-1 p-4 lg:grid-cols-4 lg:p-5">
            {links.map((l) => (
                <li key={l.title}>
                    <NavLinkRow link={l} onNavigate={onNavigate} />
                </li>
            ))}
        </ul>
    )
}

function NavLinkRow({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
    return (
        <a
            href={link.href}
            onClick={onNavigate}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
        >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sunken text-ink transition-colors group-hover:bg-white group-hover:ring-1 group-hover:ring-line">
                <link.icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
                <span className="flex items-center gap-1 text-[14px] font-medium">
                    {link.title}
                    <ArrowRight className="h-3 w-3 -translate-x-1 text-ink-subtle opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-ink-muted">{link.desc}</span>
            </span>
        </a>
    )
}

/* ---- Mobile: grouped accordion ---------------------------------------- */

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
    const [openItem, setOpenItem] = React.useState<string | null>(null)

    return (
        <div>
            {NAV.map((item) =>
                item.kind === "link" ? (
                    <a key={item.label} href={item.href} onClick={onNavigate} className="block rounded-lg px-3 py-2.5 text-[14px] font-medium hover:bg-sunken">
                        {item.label}
                    </a>
                ) : (
                    <div key={item.label} className="border-b border-line-soft last:border-b-0">
                        <button
                            type="button"
                            aria-expanded={openItem === item.label}
                            onClick={() => setOpenItem((o) => (o === item.label ? null : item.label))}
                            className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[14px] font-medium hover:bg-sunken"
                        >
                            {item.label}
                            <ChevronDown className={cn("h-4 w-4 transition-transform", openItem === item.label && "rotate-180")} />
                        </button>
                        <AnimatePresence initial={false}>
                            {openItem === item.label && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.22, ease }}
                                    className="overflow-hidden"
                                >
                                    <div className="pb-2">
                                        {(item.kind === "mega" ? item.groups : [{ label: "", blurb: "", links: item.links }]).map((g) => (
                                            <div key={g.label || item.label} className="px-1 pt-1">
                                                {g.label && <p className="px-2 pb-1 pt-2 text-[13px] font-semibold text-ink-subtle">{g.label}</p>}
                                                {g.links.map((l) => (
                                                    <a
                                                        key={l.title}
                                                        href={l.href}
                                                        onClick={onNavigate}
                                                        target={l.external ? "_blank" : undefined}
                                                        rel={l.external ? "noopener noreferrer" : undefined}
                                                        className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-[13px] hover:bg-sunken"
                                                    >
                                                        <l.icon className="h-4 w-4 text-ink-muted" />
                                                        {l.title}
                                                    </a>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ),
            )}
            <div className="mt-3 grid grid-cols-2 gap-2">
                <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className={cn(secondaryButton, "h-11")}>
                    Book a demo
                </a>
                <Link href={LOGIN_URL} className={cn(secondaryButton, "h-11")}>
                    Sign in
                </Link>
            </div>
        </div>
    )
}
