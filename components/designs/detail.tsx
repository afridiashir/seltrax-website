import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Check, Eye, FileText, FolderOpen, Home, LayoutGrid, Package, Plus, RectangleVertical, ShoppingBag, Zap, type LucideIcon } from "lucide-react"
import { REGISTER_URL } from "@/lib/config"
import type { PublicTemplate } from "@/lib/templates-api"
import { HomeNavbar } from "@/components/home/navbar"
import { ACCENT, Container, Reveal, Serif, h2Class } from "@/components/home/ui"
import { slugify } from "./data"
import { DesignGallery } from "./gallery"

/* What each page in a design is for. Page names come from the API; one that
   isn't listed here still shows, just without the line of explanation. */
const pageInfo: Record<string, { desc: string; icon: LucideIcon }> = {
    home: { desc: "Your storefront's front door: the first thing shoppers see.", icon: Home },
    "product-page": { desc: "Where a shopper sees the photos, price and options, and orders.", icon: ShoppingBag },
    "collection-page": { desc: "Where shoppers browse a whole category of your products.", icon: LayoutGrid },
    "product-card": { desc: "How each product looks in grids and rows across the store.", icon: RectangleVertical },
}

/* True of every design because they're platform features, not design ones.
   Each claim is made in full on the page it links to. */
const features = [
    {
        title: "Make it yours",
        href: "/page-builder",
        items: ["Change colours, fonts and spacing", "Add, remove and reorder sections", "Build extra pages from ready-made sections", "Draft and preview before it's live"],
    },
    {
        title: "Made for phones",
        href: "/mobile-first",
        items: ["Laid out for small screens first", "Add to cart stays within thumb reach", "Show or hide any section on phones", "Separate column counts for phone and desktop"],
    },
    {
        title: "Checkout and COD",
        href: "/checkout",
        items: ["One-page guest checkout", "Cash on delivery selected by default", "Online payment as an option", "Delivery and COD fees shown up front"],
    },
    {
        title: "Getting found",
        href: "/page-builder",
        items: ["Title and meta description per page", "Sharing image for social links", "Clean URLs you control", "Use your own domain, with SSL included"],
    },
]

const steps = [
    { title: "Create your store", desc: "Sign up with Seltrax. No credit card needed to start." },
    { title: "Install the design", desc: "In the admin, open Website → Install Theme and choose this template." },
    { title: "Add your brand and publish", desc: "Put in your logo and products, then go live." },
]

const faqs = [
    { q: "Does this design cost extra?", a: "No. Every design is included in the Seltrax plan, which is Rs 1,999/month." },
    { q: "Do I need to know how to code?", a: "No. Every section and setting is adjustable from your dashboard." },
    { q: "Can I change how it looks?", a: "Yes. The design is a starting point. Change colours and fonts, then use the page builder to add, reorder or remove sections on any page." },
    { q: "Can I switch to another design later?", a: "Yes. Switching keeps your products, orders and settings. Only the look changes." },
]

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

const primary = "items-center justify-center gap-1 rounded-full bg-[#171717] font-medium text-white transition-colors hover:bg-black"

function Heading({ serif, children }: { serif: string; children: React.ReactNode }) {
    return (
        <Reveal>
            <h2 className={h2Class}>
                <Serif className="block">{serif}</Serif>
                <span className="block font-semibold">{children}</span>
            </h2>
        </Reveal>
    )
}

export function DesignDetail({ design, related }: { design: PublicTemplate; related: PublicTemplate[] }) {
    const backHref = design.category ? `/designs#${slugify(design.category)}` : "/designs"
    const updated = new Date(design.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    const stats = [
        { n: design.pages.length, label: design.pages.length === 1 ? "Layout" : "Layouts", icon: FileText },
        { n: design.sampleProductCount, label: design.sampleProductCount === 1 ? "Sample product" : "Sample products", icon: Package },
        { n: design.collectionCount, label: design.collectionCount === 1 ? "Collection" : "Collections", icon: FolderOpen },
    ].filter((s) => s.n > 0)
    const extras = [
        design.sampleProductCount > 0 && {
            title: count(design.sampleProductCount, "sample product", "sample products"),
            desc: "Add them to see the store filled in, then swap in your own products and photos.",
            icon: Package,
        },
        design.collectionCount > 0 && {
            title: count(design.collectionCount, "collection", "collections"),
            desc: "Set up for you, ready to rename and fill.",
            icon: FolderOpen,
        },
    ].filter((x) => !!x)
    const included = [
        ...design.pages.map((p) => ({ title: p, desc: pageInfo[slugify(p)]?.desc, icon: pageInfo[slugify(p)]?.icon ?? FileText })),
        ...extras,
    ]
    const nav = [
        included.length > 0 && { id: "included", label: "What's included" },
        { id: "features", label: "Features" },
        { id: "setup", label: "Setup" },
        { id: "questions", label: "Questions" },
    ].filter((x) => !!x)

    return (
        <>
            <header className="relative">
                <Image src="/landing/bluish.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[center_40%]" />
                <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/70 to-transparent" />
                <div
                    className="absolute inset-x-0 bottom-0 h-[62%]"
                    style={{
                        background:
                            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.38) 40%, rgba(255,255,255,0.68) 58%, rgba(255,255,255,0.9) 74%, #fff 88%, #fff 100%)",
                    }}
                />
                <div className="relative z-10">
                    <HomeNavbar />
                    <Container className="pb-10 pt-5 lg:pb-14 lg:pt-8">
                        <Link href={backHref} className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-[11px] font-medium backdrop-blur hover:bg-white lg:text-[12px]">
                            <ArrowLeft className="h-3 w-3" /> All designs
                        </Link>

                        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
                            <DesignGallery images={design.previewImages} name={design.name} />

                            <div className="lg:self-start">
                                <div className="rounded-2xl border border-[#E4E6DF] bg-white p-5 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.35)] lg:p-6">
                                    {design.category && (
                                        <span className="rounded-full bg-[#F3F4F0] px-2.5 py-1 text-[11px] font-medium text-[#3A3D37]">{design.category}</span>
                                    )}
                                    <h1 className="mt-3 text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] lg:text-[40px]">
                                        {design.name} <Serif className="block text-[0.62em] leading-tight text-[#5C6058]">store design</Serif>
                                    </h1>
                                    {design.description && <p className="mt-3 text-[13px] leading-relaxed text-[#3A3D37] lg:text-[14px]">{design.description}</p>}

                                    {stats.length > 0 && (
                                        <dl className="mt-5 flex divide-x divide-[#E4E6DF] rounded-xl bg-[#F6F7F3] py-3">
                                            {stats.map((s) => (
                                                <div key={s.label} className="flex flex-1 flex-col-reverse justify-end px-2 text-center">
                                                    <dt className="text-[10.5px] leading-tight text-[#6B6F66]">{s.label}</dt>
                                                    <dd className="text-[20px] font-semibold tabular-nums">{s.n}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    )}

                                    <Link href={REGISTER_URL} className={`${primary} mt-5 flex w-full py-3 text-[13px] lg:text-[14px]`}>
                                        Use this template <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                    {design.demoUrl && (
                                        <a href={design.demoUrl} target="_blank" rel="noopener noreferrer" className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full border border-[#D9DCD3] py-3 text-[13px] font-medium transition-colors hover:bg-[#F3F4F0] lg:text-[14px]">
                                            <Eye className="h-3.5 w-3.5" /> View demo store
                                        </a>
                                    )}
                                    <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-[#3A3D37]">
                                        <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
                                        Included in the Rs 1,999/month plan. No credit card needed to start.
                                    </p>
                                    <p className="mt-3 border-t border-[#EEF0EA] pt-3 text-[11px] text-[#6B6F66]">Updated {updated}</p>
                                </div>
                            </div>
                        </div>
                    </Container>
                </div>
            </header>

            <div className="sticky top-0 z-30 border-y border-[#EEF0EA] bg-white/90 backdrop-blur">
                <Container className="flex items-center gap-4 py-2.5">
                    <nav aria-label="On this page" className="min-w-0 flex-1 overflow-x-auto">
                        <ul className="flex gap-1">
                            {nav.map((n) => (
                                <li key={n.id} className="shrink-0">
                                    <a href={`#${n.id}`} className="block rounded-full px-3 py-1.5 text-[12px] font-medium text-[#5C6058] transition-colors hover:bg-[#F3F4F0] hover:text-[#171717] lg:text-[13px]">
                                        {n.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Link href={REGISTER_URL} className={`${primary} hidden shrink-0 px-4 py-2 text-[12px] sm:inline-flex`}>
                        Use this template <ArrowUpRight className="h-3 w-3" />
                    </Link>
                </Container>
            </div>

            <Container>
                {included.length > 0 && (
                    <section id="included" className="scroll-mt-16 pt-16 lg:pt-24">
                        <Heading serif="Ready to fill">What comes with {design.name}</Heading>
                        <Reveal className="mt-8 lg:mt-10">
                            <ul className="flex flex-wrap gap-3 lg:gap-4">
                                {included.map((x) => (
                                    <li key={x.title} className="flex min-w-full flex-1 gap-4 rounded-2xl border border-[#E4E6DF] bg-[#F6F7F3] p-5 sm:min-w-[45%] lg:min-w-[30%]">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white" style={{ background: ACCENT }}>
                                            <x.icon className="h-4 w-4" />
                                        </span>
                                        <div>
                                            <h3 className="text-[14px] font-semibold lg:text-[15px]">{x.title}</h3>
                                            {x.desc && <p className="mt-1 text-[12px] leading-relaxed text-[#5C6058] lg:text-[13px]">{x.desc}</p>}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </section>
                )}

                <section id="features" className="scroll-mt-16 pt-16 lg:pt-24">
                    <Heading serif="In every design">Features you don&apos;t pay extra for</Heading>
                    <Reveal className="mt-8 lg:mt-10">
                        <div className="grid grid-cols-1 gap-x-10 border-t border-[#E4E6DF] md:grid-cols-2">
                            {features.map((f) => (
                                <div key={f.title} className="border-b border-[#E4E6DF] py-6 lg:py-8">
                                    <div className="flex items-baseline justify-between gap-3">
                                        <h3 className="text-[16px] font-semibold lg:text-[18px]">{f.title}</h3>
                                        <Link href={f.href} aria-label={`Learn more: ${f.title}`} className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5C6058] hover:text-[#171717] hover:underline">
                                            Learn more <ArrowUpRight className="h-3 w-3" />
                                        </Link>
                                    </div>
                                    <ul className="mt-4 space-y-2.5">
                                        {f.items.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#3A3D37] lg:text-[14px]">
                                                <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} /> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </section>

                <section id="setup" className="scroll-mt-16 pt-16 lg:pt-24">
                    <Heading serif="Three steps">From design to live store</Heading>
                    <Reveal className="mt-8 lg:mt-10">
                        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-10">
                            {steps.map((s, i) => (
                                <li key={s.title} className="flex gap-4 md:block">
                                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#171717] text-[13px] font-semibold text-white">{i + 1}</span>
                                    <div className="md:mt-4">
                                        <h3 className="text-[15px] font-semibold lg:text-[16px]">{s.title}</h3>
                                        <p className="mt-1 text-[13px] leading-relaxed text-[#5C6058] lg:text-[14px]">{s.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </Reveal>
                </section>

                <section id="questions" className="scroll-mt-16 pb-16 pt-16 lg:pb-24 lg:pt-24">
                    <Heading serif="Before you pick">Common questions</Heading>
                    <Reveal className="mx-auto mt-8 max-w-[760px] lg:mt-10">
                        {faqs.map((f) => (
                            <details key={f.q} className="group border-b border-[#E4E6DF]">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[14px] font-medium lg:text-[16px] [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <Plus className="h-4 w-4 shrink-0 text-[#8A8E84] transition-transform group-open:rotate-45" />
                                </summary>
                                <p className="pb-5 pr-8 text-[13px] leading-relaxed text-[#5C6058] lg:text-[14px]">{f.a}</p>
                            </details>
                        ))}
                    </Reveal>
                </section>

                {related.length > 0 && (
                    <section className="border-t border-[#EEF0EA] pb-16 pt-16 lg:pb-24 lg:pt-24">
                        <Heading serif="Still looking?">More store designs</Heading>
                        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-6">
                            {related.map((r) => (
                                <li key={r.slug}>
                                    <Link href={`/designs/${r.slug}`} className="group block overflow-hidden rounded-2xl border border-[#E4E6DF] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.25)]">
                                        <div className="relative aspect-video overflow-hidden bg-[#F3F4F0]">
                                            {r.previewImages[0] && (
                                                <Image src={r.previewImages[0]} alt={`${r.name} store design`} fill sizes="(max-width: 640px) 100vw, 560px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between gap-3 p-4">
                                            <p className="text-[14px] font-semibold lg:text-[15px]">{r.name}</p>
                                            {r.category && <p className="text-[12px] text-[#6B6F66]">{r.category}</p>}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </Container>
        </>
    )
}
