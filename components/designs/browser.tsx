"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Copy, LayoutTemplate, Play, Plus, Rocket } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import type { PublicTemplate } from "@/lib/templates-api"
import { FAQ, Heading, Join, Step, stepCard } from "@/components/home/connected"
import { HomeNavbar } from "@/components/home/navbar"
import { ButtonLink, Container, Reveal, leadClass, sectionClass } from "@/components/home/ui"
import { ALL, allCategory, buildCategories, categorySlug, templatesFor, type Category } from "./data"

type Props = { templates: PublicTemplate[]; apiCategories: string[]; failed: boolean }

export function DesignsBrowser({ templates, apiCategories, failed }: Props) {
    const categories = React.useMemo(() => buildCategories(apiCategories, templates).filter((c) => templatesFor(templates, c.slug).length > 0), [apiCategories, templates])
    const [filter, setFilter] = React.useState(ALL)
    // The steps further down show a design from what is picked here.
    const example = (filter === ALL ? templatesFor(templates, "fashion")[0] : templatesFor(templates, filter)[0]) ?? templates[0]

    // A link such as /designs#watches opens on that category.
    React.useEffect(() => {
        const read = () => {
            const first = templatesFor(templates, window.location.hash.slice(1))[0]
            if (first) setFilter(categorySlug(first))
        }
        read()
        window.addEventListener("hashchange", read)
        return () => window.removeEventListener("hashchange", read)
    }, [templates])

    return (
        <>
            <section>
                <HomeNavbar />
                <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                    <div className="text-center">
                        <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                            Pick a design.
                            <br />
                            Add your products.
                        </h1>
                        <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance")}>Choose what you sell and see the designs made for it. Every one is included in the Seltrax plan.</p>
                        <div className="mt-6 flex justify-center">
                            <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        </div>
                    </div>
                    {example ? <Directory templates={templates} categories={[allCategory, ...categories]} filter={filter} onFilter={setFilter} /> : <Empty failed={failed} />}
                </Container>
            </section>
            {example && <GoLive design={example} />}
            <FAQ title="Questions about designs" items={faqs} />
        </>
    )
}

/* ---- What do you sell? Every design, wired to the kind of shop it's for ------------ */

function Directory({ templates, categories, filter, onFilter }: { templates: PublicTemplate[]; categories: Category[]; filter: string; onFilter: (slug: string) => void }) {
    const items = templatesFor(templates, filter)
    const active = Math.max(0, categories.findIndex((c) => c.slug === filter))
    // One wired row while they fit; with more categories, smaller buttons on several lines.
    const row = categories.length <= 6
    const wire = (i: number) => {
        const x = ((i + 0.5) / categories.length) * 100
        return `M${x} 0C${x} 60 50 40 50 100`
    }
    return (
        <div id="all" className="mt-11 scroll-mt-28 lg:mt-14">
            <p id="sell" className="text-center text-[17px] font-semibold">
                What do you sell?
            </p>
            <div role="group" aria-labelledby="sell" className={cn("mt-4 flex flex-wrap justify-center gap-2", row && "max-sm:mb-5 sm:grid sm:auto-cols-fr sm:grid-flow-col sm:gap-0")}>
                {categories.map((c, i) => (
                    <div key={c.slug} className={cn("flex justify-center", row && "sm:px-[3px]")}>
                        <button
                            type="button"
                            aria-pressed={i === active}
                            onClick={() => onFilter(c.slug)}
                            className={cn("flex h-11 w-full max-w-[210px] items-center gap-2 rounded-[14px] border bg-white px-3 text-[14px] font-medium transition-colors", row && "sm:h-auto sm:flex-col sm:rounded-[16px] sm:py-3", row && categories.length < 6 && "lg:flex-row lg:text-[16px] lg:font-semibold", i === active ? "border-ink shadow-key" : "border-line text-ink-subtle hover:border-[#a9adb6] hover:text-ink")}
                        >
                            <span className={cn("grid shrink-0 place-items-center transition-colors", row && "sm:h-10 sm:w-10 sm:rounded-[11px]", row && (i === active ? "sm:bg-ink sm:text-white" : "sm:bg-sunken"))}>
                                <c.icon className={cn("h-[18px] w-[18px]", row && "sm:h-5 sm:w-5")} strokeWidth={1.8} aria-hidden />
                            </span>
                            {c.name}
                        </button>
                    </div>
                ))}
            </div>
            {!row && <span aria-hidden className="mx-auto mt-3 block h-8 w-[2px] bg-ink" />}
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className={cn("h-10 w-full max-sm:hidden lg:h-14", !row && "hidden")}>
                {categories.map((c, i) => (
                    <path key={c.slug} d={wire(i)} stroke="#cfd2d8" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
                ))}
                <path className="transition-[d] duration-500" d={wire(active)} stroke="#242424" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="rounded-[26px] border border-ink bg-white p-2 shadow-float sm:p-3">
                <ul aria-live="polite" className="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-2">
                    {items.map((t) => (
                        <li key={t.slug} className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-key transition-colors hover:border-[#a9adb6]">
                            <Link href={`/designs/${t.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-video overflow-hidden bg-sunken">
                                {t.previewImages[0] && <Image src={t.previewImages[0]} alt="" fill sizes="(min-width: 768px) 577px, 94vw" className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]" />}
                            </Link>
                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="flex items-center justify-between gap-3 text-[20px] leading-[26px]">
                                    {t.name}
                                    {t.category && <span className="rounded-full bg-sunken px-3 py-1 font-sans text-[13px] font-medium leading-[18px]">{t.category}</span>}
                                </h3>
                                {/* The first sentence says what the design is; the rest is on its own page. */}
                                {t.description && <p className="mt-2 text-[15px] leading-[22px] text-ink-muted">{t.description.split(/(?<=\.)\s/)[0]}</p>}
                                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                                    {t.demoUrl && (
                                        <Link href={`/designs/${t.slug}#try`} aria-label={`Try the ${t.name} store`} className="inline-flex h-10 items-center gap-2 rounded-[11px] bg-ink px-4 text-[14px] font-semibold text-white shadow-button transition-colors hover:bg-black">
                                            <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden /> Try the store
                                        </Link>
                                    )}
                                    <Link href={`/designs/${t.slug}`} aria-label={`What's in ${t.name}`} className="inline-flex h-10 items-center rounded-[11px] border border-line px-4 text-[14px] font-semibold shadow-key transition-colors hover:bg-surface">
                                        What&apos;s in it
                                    </Link>
                                </div>
                            </div>
                        </li>
                    ))}
                    <li className={cn("flex flex-col items-center justify-center rounded-[18px] border border-dashed border-[#c5c9d0] px-6 py-12 text-center", items.length % 2 === 0 && "md:col-span-2")}>
                        <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-sunken">
                            <LayoutTemplate className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                        </span>
                        <h3 className="mt-4 text-[20px] leading-[26px]">Nothing that fits yet?</h3>
                        <p className="mt-2 max-w-[360px] text-balance text-[15px] leading-[22px] text-ink-muted">Start from the closest one and change its colours, fonts and sections in the page builder.</p>
                        <Link href="/page-builder" className="mt-5 inline-flex h-10 items-center gap-2 rounded-[11px] border border-line px-4 text-[14px] font-semibold shadow-key transition-colors hover:bg-surface">
                            <Plus className="h-4 w-4" aria-hidden /> See the page builder
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    )
}

/* ---- From design to store ----------------------------------------------------------- */

const firstProduct: Record<string, [string, string]> = {
    watches: ["Brown leather watch", "Rs 6,500"],
    fragrances: ["Rose attar, 50 ml", "Rs 1,800"],
    jewelry: ["Pearl earrings", "Rs 2,400"],
    fashion: ["Teal kurta", "Rs 4,500"],
}

function GoLive({ design }: { design: PublicTemplate }) {
    const [stage, setStage] = React.useState(0) // 0 design, 1 product, 2 link
    const [samples, setSamples] = React.useState(true)
    const [product, price] = firstProduct[categorySlug(design)] ?? ["Your first product", "Rs 2,500"]
    const image = design.previewImages[0]
    const active = (n: number) => (stage === n ? "border-ink shadow-float" : "border-line shadow-key")
    return (
        <section className={sectionClass}>
            <Container>
                <Heading badge="Set up" lines={["From design to store,", "in three steps."]}>
                    Here&apos;s how it goes with {design.name}. Every design works the same way.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)_44px_minmax(0,1fr)]">
                    <div className={cn(stepCard, active(0))}>
                        <Step n={1} title="Use the design" />
                        <span className="relative block aspect-video overflow-hidden rounded-[14px] bg-sunken">{image && <Image key={image} src={image} alt="" fill sizes="340px" className="object-cover" />}</span>
                        <p className="mt-3 text-[16px] font-semibold">{design.name}</p>
                        {design.sampleProductCount > 0 ? (
                            <label className="mt-2 flex cursor-pointer items-start gap-3 pb-5 text-[14px] leading-[20px] text-ink-muted">
                                <input type="checkbox" checked={samples} disabled={stage > 0} onChange={(e) => setSamples(e.target.checked)} className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#5851ea]" />
                                Add {design.sampleProductCount} sample products, so your store doesn&apos;t start empty
                            </label>
                        ) : (
                            <p className="pb-5 pt-2 text-[14px] leading-[20px] text-ink-muted">In your admin, under Website.</p>
                        )}
                        <button type="button" disabled={stage > 0} onClick={() => setStage(1)} className={cn("mt-auto h-11 rounded-[12px] text-[15px] font-semibold transition-colors", stage > 0 ? "bg-[#e5f4eb] text-[#0b6b3a]" : "bg-[#5851ea] text-white hover:bg-[#4a43d6]")}>
                            {stage > 0 ? "In your store" : "Use this design"}
                        </button>
                    </div>
                    <Join on={stage > 0} />
                    <div className={cn(stepCard, active(1))}>
                        <Step n={2} title="Add your products" />
                        <p className="text-[15px] leading-[21px] text-ink-muted">A photo, a name and a price are enough to begin.</p>
                        <div className="my-4 flex flex-1 flex-col justify-center gap-2">
                            {[["Name", product], ["Price", price]].map(([k, v]) => (
                                <div key={k} className="rounded-[12px] border border-line px-3.5 py-2">
                                    <p className="text-[12.5px] leading-[17px] text-ink-subtle">{k}</p>
                                    <p className="text-[15px] font-medium leading-[21px]">{v}</p>
                                </div>
                            ))}
                            <p className="rounded-[12px] border border-dashed border-[#c5c9d0] px-3.5 py-3 text-center text-[14px] text-ink-subtle">{stage > 1 ? "Photo added" : "Drop a photo here"}</p>
                        </div>
                        <button type="button" disabled={stage !== 1} onClick={() => setStage(2)} className={cn("h-11 rounded-[12px] text-[15px] font-semibold transition-colors", stage > 1 ? "bg-[#e5f4eb] text-[#0b6b3a]" : stage === 1 ? "bg-[#5851ea] text-white hover:bg-[#4a43d6]" : "bg-sunken text-ink-subtle")}>
                            {stage > 1 ? "Added" : "Add product"}
                        </button>
                    </div>
                    <Join on={stage > 1} />
                    <div className={cn(stepCard, active(2))}>
                        <Step n={3} title="Share your link" />
                        <p className="text-[15px] leading-[21px] text-ink-muted">Send it on WhatsApp, or put it on Instagram and Facebook.</p>
                        <div aria-live="polite" className="my-4 flex flex-1 flex-col justify-center rounded-[14px] border border-line p-3.5">
                            {stage === 2 ? (
                                <>
                                    <span className="relative block aspect-video overflow-hidden rounded-[10px] bg-sunken">{image && <Image src={image} alt="" fill sizes="300px" className="object-cover" />}</span>
                                    <p className="mt-3 text-[16px] font-semibold leading-[21px]">yourstore.seltrax.com</p>
                                    <p className="text-[14px] leading-[19px] text-ink-subtle">
                                        {product}
                                        {samples && design.sampleProductCount > 0 ? ` and ${design.sampleProductCount} samples` : ""}
                                    </p>
                                </>
                            ) : (
                                <p className="text-center text-[14px] text-ink-subtle">Your store shows up here</p>
                            )}
                        </div>
                        <button type="button" disabled={stage !== 2} onClick={() => setStage(0)} className="flex h-11 items-center justify-center rounded-[12px] border border-line text-[15px] font-semibold shadow-key transition-colors enabled:hover:bg-surface disabled:text-ink-subtle">
                            {stage === 2 ? (
                                "Start again"
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Copy className="h-4 w-4" aria-hidden /> Copy link
                                </span>
                            )}
                        </button>
                    </div>
                </Reveal>
                <p className="mt-5 text-balance text-center text-[14px] leading-[20px] text-ink-subtle">Sample products can&apos;t be ordered. Edit them into your own, or delete them.</p>
            </Container>
        </section>
    )
}

function Empty({ failed }: { failed: boolean }) {
    return (
        <div className="mx-auto mt-11 max-w-[620px] rounded-[26px] border border-dashed border-[#c5c9d0] px-6 py-14 text-center">
            <Rocket className="mx-auto h-7 w-7" strokeWidth={1.7} aria-hidden />
            <p className="mt-4 text-[20px] font-semibold">{failed ? "The designs couldn't be loaded" : "Designs are on their way"}</p>
            <p className="mx-auto mt-2 max-w-[420px] text-[15px] leading-[22px] text-ink-muted">{failed ? "Something went wrong on our side. Refresh the page in a minute." : "Until then, build your store in the page builder."}</p>
        </div>
    )
}

const faqs = [
    { q: "Does a design cost extra?", a: "No. Every design is included in the Seltrax plan, which is Rs 1,999 a month." },
    { q: "Do I need to know how to code?", a: "No. You change colours, fonts, pictures and text from your admin." },
    { q: "Can I change a design after I pick it?", a: "Yes. It's a starting point. Add, move or remove sections on any page, and use your own logo and photos." },
    { q: "What happens to my products if I switch?", a: "They stay, and so do your orders, customers and settings. The new design replaces your theme, home and product pages, header, footer and menus straight away. Your old one is saved first." },
    { q: "Can I use a design made for something else?", a: "Yes. The categories are only a guide. Any design works with any product." },
]
