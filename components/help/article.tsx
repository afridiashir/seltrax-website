"use client"

import * as React from "react"
import Link from "next/link"
import { AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, Clock, Copy, Lightbulb } from "lucide-react"
import { ACCENT } from "@/components/home/ui"
import { bySlug, headingId, ordered, sectionOf, type Article, type Block } from "./docs"
import { DocsShell } from "./shell"

const DEMO_URL = "https://calendar.app.google/gBGzD46JoktRZFa78"

/* Accepts "yourstore.com", "https://yourstore.com/anything" etc. and returns
   just the host, or "" when it doesn't look like an address. */
function parseHost(value: string) {
    const v = value.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#]/)[0]
    return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(v) ? v : ""
}

function FeedLink({ path }: { path: string }) {
    const [value, setValue] = React.useState("")
    const [copied, setCopied] = React.useState(false)
    const host = parseHost(value)
    const link = `https://${host || "yourstore.com"}${path}`
    const hint = copied
        ? "Copied"
        : host
          ? "This is your feed link."
          : value.trim()
            ? "Type the address only, like yourstore.com."
            : "Example shown until you type your address."

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(link)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    return (
        <div className="mt-5 rounded-xl border border-line bg-surface p-4">
            <label htmlFor="feed-address" className="text-[12.5px] font-medium">Your store address</label>
            <input
                id="feed-address"
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                value={value}
                onChange={(e) => { setValue(e.target.value); setCopied(false) }}
                placeholder="yourstore.com or yourstore.seltrax.com"
                className="mt-2 w-full rounded-lg border border-line-strong bg-white px-3 py-2 text-[13.5px] outline-none focus:border-ink"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <code className="min-w-0 flex-1 basis-[240px] break-all rounded-lg bg-white px-3 py-2 text-[12.5px] text-ink ring-1 ring-line">{link}</code>
                <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[14px] font-medium text-white hover:bg-black shadow-button">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy link"}
                </button>
            </div>
            <p className="mt-2 text-[11.5px] text-ink-subtle" aria-live="polite">{hint}</p>
        </div>
    )
}

function Render({ block }: { block: Block }) {
    switch (block.type) {
        case "h2":
            return (
                <h2 id={headingId(block.text)} className="mt-9 scroll-mt-6 text-[19px] font-semibold tracking-[-0.01em] lg:text-[22px]">
                    {block.text}
                </h2>
            )
        case "p":
            return <p className="mt-3 text-[13.5px] leading-[1.75] text-ink-soft lg:text-[15px]">{block.text}</p>
        case "list":
            return (
                <ul className="mt-3 space-y-2">
                    {block.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} />
                            {it}
                        </li>
                    ))}
                </ul>
            )
        case "steps":
            return (
                <ol className="relative mt-4 space-y-3">
                    {block.items.map((it, i) => (
                        <li key={it} className="flex gap-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white">{i + 1}</span>
                            <p className="pt-0.5 text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">{it}</p>
                        </li>
                    ))}
                </ol>
            )
        case "video":
            return (
                <div className="mt-5 aspect-video overflow-hidden rounded-xl border border-line bg-sunken">
                    <iframe
                        src={`https://www.youtube.com/embed/${block.id}`}
                        title={block.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="h-full w-full border-0"
                    />
                </div>
            )
        case "feedlink":
            return <FeedLink path={block.path} />
        case "note": {
            const tip = block.tone === "tip"
            const Icon = tip ? Lightbulb : AlertTriangle
            return (
                <div className={`mt-5 flex gap-3 rounded-xl border p-4 ${tip ? "border-[#CFE0FF] bg-[#F5F9FF]" : "border-[#F5D9B0] bg-[#FFF8EE]"}`}>
                    <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: tip ? ACCENT : "#B25E09" }} />
                    <p className="text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">{block.text}</p>
                </div>
            )
        }
    }
}

export function HelpArticle({ slug }: { slug: string }) {
    const a = bySlug(slug) as Article
    const section = sectionOf(slug)
    const i = ordered.findIndex((x) => x.slug === slug)
    const prev = i > 0 ? ordered[i - 1] : null
    const next = i < ordered.length - 1 ? ordered[i + 1] : null
    const toc = a.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2")

    return (
        <DocsShell active={slug}>
            <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
                <article className="min-w-0 max-w-[720px]">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[11.5px] text-ink-subtle lg:text-[12px]">
                        <Link href="/help" className="hover:text-ink">Help</Link>
                        <ChevronRight className="h-3 w-3" />
                        <span>{section?.title}</span>
                    </nav>
                    <h1 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] lg:text-[38px]">{a.title}</h1>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink-muted lg:text-[16px]">{a.summary}</p>
                    <p className="mt-3 inline-flex items-center gap-1 text-[11.5px] text-ink-subtle"><Clock className="h-3 w-3" /> {a.minutes} min read</p>

                    <div className="mt-4 border-t border-line-soft pt-2">
                        {a.body.map((b, k) => <Render key={k} block={b} />)}
                    </div>

                    {a.related && (
                        <Link href={a.related.href} className="mt-8 flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[13px] font-medium hover:bg-sunken">
                            <span><span className="text-ink-subtle">Learn more: </span>{a.related.label}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </Link>
                    )}

                    <div className="mt-10 grid grid-cols-1 gap-3 border-t border-line-soft pt-6 sm:grid-cols-2">
                        {prev ? (
                            <Link href={`/help/${prev.slug}`} className="group rounded-xl border border-line bg-white p-4 hover:bg-surface">
                                <span className="inline-flex items-center gap-1 text-[11px] text-ink-subtle"><ArrowLeft className="h-3 w-3" /> Previous</span>
                                <span className="mt-1 block text-[13.5px] font-medium">{prev.title}</span>
                            </Link>
                        ) : <span />}
                        {next && (
                            <Link href={`/help/${next.slug}`} className="group rounded-xl border border-line bg-white p-4 text-right hover:bg-surface">
                                <span className="inline-flex items-center gap-1 text-[11px] text-ink-subtle">Next <ArrowRight className="h-3 w-3" /></span>
                                <span className="mt-1 block text-[13.5px] font-medium">{next.title}</span>
                            </Link>
                        )}
                    </div>

                    <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl bg-ink p-5 text-white sm:flex-row sm:items-center">
                        <p className="text-[13px]">Still stuck? The team can walk you through it.</p>
                        <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-3.5 py-1.5 text-[12px] font-medium text-ink hover:bg-sunken">
                            Book a demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </article>

                {toc.length > 0 && (
                    <aside className="hidden xl:block">
                        <div className="sticky top-24">
                            <p className="text-[13px] font-semibold text-ink-subtle">On this page</p>
                            <ul className="mt-3 space-y-2 border-l border-line-soft">
                                {toc.map((h) => (
                                    <li key={h.text}>
                                        <a href={`#${headingId(h.text)}`} className="-ml-px block border-l border-transparent pl-3 text-[12.5px] text-ink-muted hover:border-ink hover:text-ink">
                                            {h.text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                )}
            </div>
        </DocsShell>
    )
}
