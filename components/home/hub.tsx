import Image from "next/image"
import Link from "next/link"
import { Gift, MousePointerClick, Zap, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { integrations, type Integration } from "@/components/integrations/data"
import { Badge, Container, Reveal, sectionClass, titleClass } from "./ui"

const bySlug = (slug: string) => integrations.find((i) => i.slug === slug)!

const left = ["google-analytics", "facebook-pixel", "tiktok-pixel", "whatsapp-checkout", "one-click-checkout"].map(bySlug)
const right = ["leopards", "tcs", "mp", "free-gift", "whatsapp-chat"].map(bySlug)

/* One line per integration for the grid; the full story is on its own page. */
const lines: Record<string, string> = {
    "google-analytics": "Sends visits and orders to your own Google Analytics.",
    "facebook-pixel": "Shows which Facebook and Instagram ads brought the orders.",
    "tiktok-pixel": "Points TikTok ads at people who buy.",
    "one-click-checkout": "Takes the whole order in one popup.",
    "whatsapp-checkout": "Starts the order in a chat, with the product filled in.",
    "whatsapp-chat": "Puts a chat button on every page.",
    "free-gift": "Adds the gift to the cart by itself.",
    leopards: "Books the parcel and brings the tracking number back.",
    tcs: "Books the parcel and gives you the airway bill to print.",
    mp: "Books cash on delivery parcels.",
    flaship: "Six couriers from one account.",
}

/* The companies' own logos, in /public/integrations/marks. */
const logos: Record<string, string> = {
    "google-analytics": "google-analytics.svg",
    "facebook-pixel": "meta.svg",
    "tiktok-pixel": "tiktok.svg",
    "whatsapp-checkout": "whatsapp.svg",
    "whatsapp-chat": "whatsapp.svg",
    leopards: "leopards.webp",
    tcs: "tcs.webp",
    mp: "mp.webp",
    flaship: "flaship.webp",
    claude: "claude.svg",
}

/* Seltrax's own features have no outside logo, so they get a plain icon. */
const icons: Record<string, [LucideIcon, string]> = {
    "one-click-checkout": [MousePointerClick, "#2b7fff"],
    "free-gift": [Gift, "#7c3aed"],
}

/* Courier logos are wide, so they fill the tile's width instead of the icon size. */
const wide = ["leopards", "tcs", "mp"]

function Mark({ slug, size }: { slug: string; size: number }) {
    if (logos[slug]) {
        const width = wide.includes(slug) ? Math.round(size * 1.6) : size
        return <Image src={`/integrations/marks/${logos[slug]}`} alt="" width={width} height={size} className="object-contain" style={{ width, height: size }} />
    }
    const [Icon, color] = icons[slug]
    return <Icon size={size} color={color} strokeWidth={2.2} aria-hidden />
}

/* Geometry of the drawing, in px on a 1178 x 400 canvas. */
const W = 1178
const H = 400
const PITCH = 66
const HUB = 44
const tileY = (i: number) => H / 2 + (i - 2) * PITCH
const curve = (side: -1 | 1, i: number) => {
    const from = W / 2 + side * 292
    const to = W / 2 + side * HUB
    const mid = (from + to) / 2
    const y = H / 2 + (i - 2) * 7
    return `M${from} ${tileY(i)}C${mid} ${tileY(i)} ${mid} ${y} ${to} ${y}`
}

export function Hub() {
    return (
        <section id="integrations" className={sectionClass}>
            <Container>
                <Reveal>
                    <Badge>Integrations</Badge>
                    <h2 className={cn(titleClass, "mt-[21px]")}>
                        The tools you sell with,
                        <br />
                        already plugged in.
                    </h2>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 rounded-[26px] border border-line-soft bg-[#f5f6f7] lg:mt-[50px]">
                    <div aria-hidden className="relative mx-auto hidden h-[480px] max-w-[1178px] md:block">
                        <div className="absolute inset-x-0 top-10 h-[400px]">
                            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke="#c4c6cb">
                                {left.map((l, i) => (
                                    <path key={l.slug} d={curve(-1, i)} strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
                                ))}
                                {right.map((r, i) => (
                                    <path key={r.slug} d={curve(1, i)} strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
                                ))}
                            </svg>
                            <span className="absolute left-1/2 top-1/2 grid h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[21px] bg-[#292929]">
                                <Zap className="h-10 w-10" color="#fff" fill="#fff" />
                            </span>
                            {left.map((item, i) => (
                                <Tile key={item.slug} item={item} x={50 - (314 / W) * 100} y={tileY(i)} />
                            ))}
                            {right.map((item, i) => (
                                <Tile key={item.slug} item={item} x={50 + (314 / W) * 100} y={tileY(i)} />
                            ))}
                        </div>
                    </div>
                    <ul className="mx-5 grid gap-x-10 gap-y-[26px] border-line py-8 sm:grid-cols-2 md:border-t lg:mx-9 lg:grid-cols-3 lg:gap-x-9 lg:py-9">
                        {integrations.map((item) => (
                            <li key={item.slug}>
                                <Row
                                    href={item.comingSoon ? undefined : `/integrations/${item.slug}`}
                                    logo={<Mark slug={item.slug} size={23} />}
                                    name={item.name}
                                    note={item.comingSoon ? "Coming soon" : undefined}
                                    line={lines[item.slug] ?? item.tagline}
                                />
                            </li>
                        ))}
                        <li>
                            <Row href="#connect-ai" logo={<Mark slug="claude" size={23} />} name="Claude" line="Edits your pages and products when you ask." />
                        </li>
                    </ul>
                </Reveal>
            </Container>
        </section>
    )
}

function Tile({ item, x, y }: { item: Integration; x: number; y: number }) {
    return (
        <span className="absolute grid h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[15px] bg-white shadow-[0_0_0_1px_#e5e7eb,0_1px_2px_rgba(17,24,39,0.06)]" style={{ left: `${x}%`, top: y }}>
            <Mark slug={item.slug} size={29} />
        </span>
    )
}

function Row({ href, logo, name, note, line }: { href?: string; logo: React.ReactNode; name: string; note?: string; line: string }) {
    const body = (
        <>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-white shadow-[0_0_0_1px_#e5e7eb,0_1px_2px_rgba(17,24,39,0.05)]">{logo}</span>
            <span className="text-[14px] leading-[19px]">
                <span className="font-medium text-[#111] group-hover:underline">{name}</span>
                {note && <span className="ml-2 rounded-[5px] bg-line px-1.5 py-0.5 text-[11px] text-ink-muted">{note}</span>}
                <span className="mt-0.5 block text-balance text-ink-muted">{line}</span>
            </span>
        </>
    )
    return href ? (
        <Link href={href} className="group flex gap-3">
            {body}
        </Link>
    ) : (
        <div className="flex gap-3">{body}</div>
    )
}
