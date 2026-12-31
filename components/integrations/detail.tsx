"use client"

import Link from "next/link"
import { AlertTriangle, ArrowLeft, ArrowUpRight, Check, Info, Lightbulb, Truck, Zap } from "lucide-react"
import { REGISTER_URL } from "@/lib/config"
import { HomeNavbar } from "@/components/home/navbar"
import { HeroBackdrop, ACCENT, Container, Reveal, Display, h2Class, SectionBadge } from "@/components/home/ui"
import {
    bookingAutofill,
    bookingSteps,
    bySlug,
    categoryName,
    courierLimits,
    courierNotes,
    type Integration,
    type Note,
} from "./data"
import { IntegrationLogo } from "./logo"

const DEMO_URL = "https://calendar.app.google/gBGzD46JoktRZFa78"

const NOTE_STYLES = {
    note: { border: "#CFE0FF", bg: "#F5F9FF", fg: ACCENT, Icon: Info },
    tip: { border: "#CFE0FF", bg: "#F5F9FF", fg: ACCENT, Icon: Lightbulb },
    warn: { border: "#F5D9B0", bg: "#FFF8EE", fg: "#B25E09", Icon: AlertTriangle },
} as const

function Callout({ note }: { note: Note }) {
    const s = NOTE_STYLES[note.tone]
    return (
        <div className="flex gap-3 rounded-xl border p-4" style={{ borderColor: s.border, background: s.bg }}>
            <s.Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: s.fg }} />
            <p className="text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">{note.text}</p>
        </div>
    )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
    return <p className="text-[13px] font-semibold text-ink-subtle">{children}</p>
}

/* Numbered steps, used for "How to connect" and for the shared courier flow. */
function Steps({ items }: { items: string[] }) {
    return (
        <ol className="relative mt-4">
            <span className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-[2px] bg-line-soft" />
            {items.map((s, i) => (
                <li key={s} className="relative flex gap-4 pb-4 last:pb-0">
                    <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-[12px] font-semibold text-white">{i + 1}</span>
                    <p className="pt-1.5 text-[14px] leading-relaxed lg:text-[15px]">{s}</p>
                </li>
            ))}
        </ol>
    )
}

export function IntegrationDetail({ slug }: { slug: string }) {
    const item = bySlug(slug) as Integration
    const related = item.related.map(bySlug).filter(Boolean) as Integration[]
    const isCourier = item.category === "shipping"
    const showWhere = !!item.settings?.some((f) => f.where)

    return (
        <>
            <header className="relative">
                <HeroBackdrop />
                <div className="relative z-30">
                    <HomeNavbar />
                    <Container className="pb-10 pt-6 lg:pb-16 lg:pt-10">
                        <Link href={`/integrations#${item.category}`} className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-[11px] font-medium backdrop-blur hover:bg-white lg:text-[12px]">
                            <ArrowLeft className="h-3 w-3" /> All integrations
                        </Link>
                        <Reveal className="mt-6 flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-8">
                            <div className="rounded-full bg-white p-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)]">
                                <IntegrationLogo item={item} size={88} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-medium text-white lg:text-[11px]">{categoryName(item.category)}</span>
                                    <span className="rounded-full bg-[#E6F4EC] px-2.5 py-0.5 text-[10px] font-semibold text-[#0F7A44] lg:text-[11px]">Included on every plan</span>
                                </div>
                                <h1 className="mt-3 text-[32px] font-semibold leading-[1.05] tracking-[-0.01em] lg:text-[52px]">
                                    {item.name} <Display className="text-ink-muted">for Seltrax</Display>
                                </h1>
                                <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-ink-soft lg:text-[16px]">{item.tagline}</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Link href={REGISTER_URL} className="inline-flex items-center gap-1 rounded-lg bg-ink px-5 py-2.5 text-[14px] font-medium text-white hover:bg-black shadow-button">
                                    Connect {item.name.split(" ")[0]} <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </Reveal>
                    </Container>
                </div>
            </header>

            <Container>
                <div className="grid grid-cols-1 gap-8 pb-6 pt-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:pt-8">
                    <div>
                        <Reveal>
                            <p className="text-[13px] font-semibold text-ink-subtle">Overview</p>
                            <p className="mt-3 text-[14px] leading-relaxed text-ink-soft lg:text-[17px]">{item.overview}</p>
                        </Reveal>

                        <Reveal className="mt-10">
                            <p className="text-[13px] font-semibold text-ink-subtle">What you get</p>
                            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {item.features.map((f) => (
                                    <div key={f.title} className="rounded-2xl border border-line bg-white p-5">
                                        <span className="grid h-8 w-8 place-items-center rounded-lg text-white" style={{ background: ACCENT }}><Check className="h-4 w-4" /></span>
                                        <p className="mt-3 text-[13px] font-semibold lg:text-[15px]">{f.title}</p>
                                        <p className="mt-1 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{f.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal className="mt-10">
                            <SectionLabel>How to connect</SectionLabel>
                            <p className="mt-2 text-[12px] text-ink-muted lg:text-[13px]">
                                Admin → Integrations → <span className="font-medium text-ink">Connect</span> on the {item.name} card → fill in the settings → Save.
                            </p>
                            <Steps items={item.setup} />
                        </Reveal>

                        {item.settings && item.settings.length > 0 && (
                            <Reveal className="mt-10">
                                <SectionLabel>What to fill in</SectionLabel>
                                <p className="mt-2 text-[12px] text-ink-muted lg:text-[13px]">
                                    Every field has a short explanation under it in the admin too.
                                </p>
                                <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                                    <table className="w-full min-w-[560px] border-collapse text-left">
                                        <thead>
                                            <tr className="bg-surface">
                                                <th className="px-4 py-2.5 text-[13px] font-semibold text-ink-muted">Setting</th>
                                                <th className="px-4 py-2.5 text-[13px] font-semibold text-ink-muted">What to enter</th>
                                                {showWhere && (
                                                    <th className="px-4 py-2.5 text-[13px] font-semibold text-ink-muted">Where to find it</th>
                                                )}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {item.settings.map((f) => (
                                                <tr key={f.name} className="border-t border-line-soft align-top">
                                                    <td className="px-4 py-3 text-[12px] font-medium lg:text-[13px]">
                                                        {f.name}
                                                        {f.required && (
                                                            <span className="ml-1.5 whitespace-nowrap rounded bg-[#FFF1F0] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#B42318]">required</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">{f.enter}</td>
                                                    {showWhere && (
                                                        <td className="px-4 py-3 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{f.where ?? "—"}</td>
                                                    )}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </Reveal>
                        )}

                        {item.code && (
                            <Reveal className="mt-8">
                                <SectionLabel>{item.code.caption}</SectionLabel>
                                <pre dir="ltr" className="mt-3 overflow-x-auto rounded-xl bg-ink p-4 text-[14px] leading-relaxed text-line lg:text-[15px]">
                                    <code>{item.code.body}</code>
                                </pre>
                            </Reveal>
                        )}

                        {item.notes && item.notes.length > 0 && (
                            <Reveal className="mt-8">
                                <div className="space-y-3">
                                    {item.notes.map((n) => (
                                        <Callout key={n.text} note={n} />
                                    ))}
                                </div>
                            </Reveal>
                        )}

                        {isCourier && (
                            <>
                                <Reveal className="mt-12">
                                    <div className="flex items-center gap-2">
                                        <Truck className="h-4 w-4" style={{ color: ACCENT }} />
                                        <SectionLabel>How booking works</SectionLabel>
                                    </div>
                                    <p className="mt-2 text-[12px] text-ink-muted lg:text-[13px]">
                                        The same for every courier you connect.
                                    </p>
                                    <Steps items={bookingSteps} />
                                    <div className="mt-2 rounded-2xl border border-line bg-white p-4 lg:p-5">
                                        <p className="text-[12px] font-semibold lg:text-[13.5px]">How the form fills itself in</p>
                                        <dl className="mt-2">
                                            {bookingAutofill.map((a) => (
                                                <div key={a.k} className="border-t border-line py-2 first:border-t-0">
                                                    <dt className="text-[11.5px] font-medium lg:text-[12.5px]">{a.k}</dt>
                                                    <dd className="text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{a.v}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                    <div className="mt-3 space-y-3">
                                        {courierNotes.map((n) => (
                                            <Callout key={n.text} note={n} />
                                        ))}
                                    </div>
                                </Reveal>

                                <Reveal className="mt-10">
                                    <SectionLabel>Done by hand, for now</SectionLabel>
                                    <ul className="mt-3 space-y-2">
                                        {courierLimits.map((l) => (
                                            <li key={l} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint" />
                                                {l}
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                            </>
                        )}
                    </div>

                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <Reveal>
                            <div className="rounded-2xl border border-line bg-white p-5">
                                <p className="text-[13px] font-semibold text-ink-subtle">Details</p>
                                <dl className="mt-2">
                                    <div className="flex items-baseline justify-between gap-3 border-b border-line-soft py-2.5 text-[11px] lg:text-[12.5px]">
                                        <dt className="shrink-0 text-ink-subtle">Category</dt>
                                        <dd className="text-right font-medium">{categoryName(item.category)}</dd>
                                    </div>
                                    {item.specs.map((s) => (
                                        <div key={s.k} className="flex items-baseline justify-between gap-3 border-b border-line-soft py-2.5 text-[11px] last:border-b-0 lg:text-[12.5px]">
                                            <dt className="shrink-0 text-ink-subtle">{s.k}</dt>
                                            <dd className="text-right font-medium">{s.v}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <div className="mt-4 flex items-start gap-2 rounded-xl bg-surface p-3 text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
                                    <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
                                    Integrations load after your page is usable, so connecting one never costs you speed.
                                </div>
                                <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-1 rounded-full border border-line-strong py-2 text-[12px] font-medium hover:bg-sunken">
                                    Need help setting it up? <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </Reveal>
                    </aside>
                </div>

                {related.length > 0 && (
                    <section className="pb-16 pt-12 lg:pb-24 lg:pt-16">
                        <Reveal>
                            <SectionBadge>Works well with</SectionBadge>
                            <h2 className={h2Class}>Related integrations</h2>
                        </Reveal>
                        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-10 lg:gap-4">
                            {related.map((r, i) => (
                                <Reveal key={r.slug} delay={i * 0.06}>
                                    <li>
                                        <Link href={`/integrations/${r.slug}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.25)]">
                                            <IntegrationLogo item={r} size={44} />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-[13px] font-semibold lg:text-[14px]">{r.name}</p>
                                                <p className="truncate text-[10.5px] text-ink-subtle lg:text-[11.5px]">{r.tagline}</p>
                                            </div>
                                            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                        </Link>
                                    </li>
                                </Reveal>
                            ))}
                        </ul>
                    </section>
                )}
            </Container>
        </>
    )
}
