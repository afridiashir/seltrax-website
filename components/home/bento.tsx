import type { ReactNode } from "react"
import { Banknote, Check, ChevronDown, Clock3, Eye, Link2, Pencil, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import { KurtaArt } from "./product-art"
import { Container, Face, Reveal, sectionClass, titleClass } from "./ui"

export function Bento() {
    return (
        <section id="features" className={sectionClass}>
            <Container>
                <Reveal>
                    <h2 className={titleClass}>
                        Everything a shop needs,
                        <br />
                        nothing to install.
                    </h2>
                </Reveal>
                <div className="mt-9 grid gap-[15px] md:grid-cols-6 lg:mt-[50px]">
                    <Tile wide title="Products and pages" desc="Add a product, switch it on, and it's in your store.">
                        <Product />
                    </Tile>
                    <Tile title="Checkout" desc="One page, made for a phone. Cash on delivery is already selected.">
                        <Checkout />
                    </Tile>
                    <Tile title="Staff accounts" desc="Everyone gets their own login and sees only their part of the work.">
                        <Staff />
                    </Tile>
                    <Tile wide title="Courier booking" desc="Book TCS, Leopards or M&P from the order. The tracking number comes back to it.">
                        <Courier />
                    </Tile>
                    <Tile wide title="Your own domain" desc="Point the name you own at your store. SSL is set up for you.">
                        <Domain />
                    </Tile>
                    <Tile title="Cash on delivery" desc="See what's been delivered and how much is still to come in.">
                        <Cash />
                    </Tile>
                </div>
            </Container>
        </section>
    )
}

/* `wide` tiles take two thirds of a row on desktop. */
function Tile({ wide, title, desc, children }: { wide?: boolean; title: string; desc: string; children: ReactNode }) {
    return (
        <Reveal className={cn("flex flex-col rounded-[22px] border border-line-soft bg-white p-[7px] lg:min-h-[335px]", wide ? "md:col-span-6 lg:col-span-4" : "md:col-span-3 lg:col-span-2")}>
            <div aria-hidden className="flex h-[240px] items-center justify-center overflow-hidden rounded-[16px] border border-[#e8eaed] bg-sunken px-4 text-[13px] lg:h-[226px]">
                {children}
            </div>
            <div className="px-[11px] pb-4 pt-[18px]">
                <h3 className="text-[16px] leading-[22px]">{title}</h3>
                <p className={cn("mt-0.5 text-[14px] leading-[19px] text-ink-soft lg:text-[13.5px]", !wide && "max-w-[340px]")}>{desc}</p>
            </div>
        </Reveal>
    )
}

const panel = "rounded-[14px] border border-line bg-white shadow-key"

function Product() {
    return (
        <div className="w-full max-w-[494px]">
            <div className={cn(panel, "flex items-center gap-3.5 p-3.5")}>
                <span className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-[10px] bg-sunken">
                    <KurtaArt tone="indigo" className="h-[52px] w-[52px]" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-semibold">Embroidered kurta</span>
                    <span className="block text-ink-subtle">Rs 4,999</span>
                    <span className="mt-1 inline-flex h-[18px] items-center gap-1 rounded-[5px] bg-sunken px-1.5 text-[11px]">
                        <Clock3 className="h-3 w-3" /> Added today
                    </span>
                </span>
                <span className="flex h-[18px] w-[30px] shrink-0 justify-end rounded-full bg-ink p-[2px]">
                    <span className="h-[14px] w-[14px] rounded-full bg-white" />
                </span>
                <span className="hidden shrink-0 divide-x divide-line rounded-[9px] border border-line sm:flex">
                    {[Eye, Link2, Pencil].map((Icon, i) => (
                        <span key={i} className="grid h-7 w-7 place-items-center">
                            <Icon className="h-3.5 w-3.5" />
                        </span>
                    ))}
                </span>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 pl-1">
                <span className="mr-1.5">
                    <b className="font-semibold">Size</b> <span className="text-ink-subtle">in stock</span>
                </span>
                {["S · 4", "M · 6", "L · 6", "XL · 3"].map((s) => (
                    <span key={s} className="flex h-[27px] items-center rounded-[8px] border border-line bg-white px-2.5">
                        {s}
                    </span>
                ))}
            </div>
        </div>
    )
}

function Checkout() {
    return (
        <div className="w-full max-w-[256px]">
            <div className={cn(panel, "space-y-2 p-3")}>
                <p className="text-[12px] text-ink-subtle">City</p>
                <p className="flex h-8 items-center justify-between rounded-[8px] border border-line px-2.5">
                    Lahore <ChevronDown className="h-3.5 w-3.5 text-ink-subtle" />
                </p>
                <p className="flex h-8 items-center gap-2 rounded-[8px] border border-ink px-2.5 font-medium">
                    <span className="grid h-3.5 w-3.5 place-items-center rounded-full border-[4px] border-ink" /> Cash on delivery
                </p>
            </div>
            <p className="mt-3 flex h-[42px] items-center justify-center rounded-[12px] bg-ink font-medium text-white shadow-button">Place order · Rs 4,999</p>
        </div>
    )
}

const team = [
    { name: "Amna", part: "Confirms orders", src: "/landing/avatars/a5.jpg" },
    { name: "Danish", part: "Packs them", src: "/landing/avatars/a2.jpg" },
    { name: "Rashid", part: "Books couriers", src: "/landing/avatars/a4.jpg" },
]

function Staff() {
    return (
        <div className="grid w-full max-w-[320px] grid-cols-3 text-center">
            {team.map((t, i) => (
                <span key={t.name}>
                    <span className="relative inline-block">
                        <Face src={t.src} size={58} className={cn("ring-[4px]", i === 0 ? "ring-[#dfe2e7]" : "ring-transparent")} />
                        {i === 0 && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#2B7FFF] ring-2 ring-sunken" />}
                    </span>
                    <span className="mt-1.5 block font-semibold">{t.name}</span>
                    <span className="block text-[12px] text-ink-subtle">{t.part}</span>
                </span>
            ))}
        </div>
    )
}

const stepIcon = "grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[8px] bg-ink text-white"

function Courier() {
    return (
        <div className="w-full max-w-[292px]">
            <div className={panel}>
                <p className="flex h-[44px] items-center gap-2.5 px-2.5 font-medium">
                    <span className={stepIcon}>
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    Order #1042 confirmed
                </p>
                <p className="border-t border-line px-2.5 py-2 text-[12px] text-ink-subtle">Embroidered kurta, to Hina Raza in Lahore</p>
            </div>
            <span className="mx-auto block h-[18px] w-[1.5px] bg-ink" />
            <div className={panel}>
                <p className="flex h-[44px] items-center gap-2.5 px-2.5 font-medium">
                    <span className={stepIcon}>
                        <Truck className="h-3.5 w-3.5" />
                    </span>
                    Book with TCS
                    <span className="ml-auto inline-flex h-[19px] items-center gap-1 rounded-[6px] bg-sunken px-1.5 text-[11px]">
                        <Check className="h-3 w-3" strokeWidth={2.5} /> Booked
                    </span>
                </p>
                <p className="border-t border-line px-2.5 py-2 text-[12px] leading-[17px] text-ink-subtle">Tracking 7790041242. The airway bill is ready to print.</p>
            </div>
        </div>
    )
}

/* The records the admin asks for when a store adds www.yourshop.pk. */
const records = [
    ["CNAME", "www", "proxy.seltrax.com"],
    ["TXT", "_seltrax", "seltrax-verify=4f1c…"],
]

function Domain() {
    return (
        <div className="flex h-full w-full items-center gap-3.5 lg:px-1.5">
            <div className="flex-1 overflow-hidden rounded-[13px] border border-[#d5d8de] bg-line px-3.5 py-4 font-mono text-[12px] leading-[20px] text-ink-soft shadow-[inset_0_1px_3px_rgba(17,24,39,0.1)]">
                <p className="text-ink-subtle"># Add these two where you bought the name</p>
                {records.map(([type, name, value]) => (
                    <p key={type} className="mt-2 grid grid-cols-[52px_72px_1fr]">
                        <span className="text-ink">{type}</span>
                        <span>{name}</span>
                        <span className="truncate">{value}</span>
                    </p>
                ))}
            </div>
            <div className="hidden h-[195px] w-[182px] shrink-0 overflow-hidden rounded-[13px] border border-line bg-white shadow-key sm:block">
                <p className="flex h-6 items-center border-b border-line px-2.5 text-[11px] text-ink-soft">www.yourshop.pk</p>
                <div className="p-2.5">
                    <span className="block h-2 w-2/3 rounded-full bg-sunken" />
                    <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-sunken" />
                    <span className="mt-3 grid grid-cols-2 gap-1.5">
                        {(["rose", "maroon", "teal", "sage"] as const).map((tone) => (
                            <span key={tone} className="grid h-[52px] place-items-center rounded-[7px] bg-sunken">
                                <KurtaArt tone={tone} className="h-[46px] w-[46px]" />
                            </span>
                        ))}
                    </span>
                </div>
            </div>
        </div>
    )
}

function Cash() {
    return (
        <div className="flex h-[184px] w-full max-w-[275px] flex-col items-center justify-center rounded-[14px] border border-line text-center">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-key ring-1 ring-line">
                <Banknote className="h-[18px] w-[18px]" />
            </span>
            <span className="mt-3 text-[14px] font-semibold">Rs 179,600 still to come in</span>
            <span className="mt-0.5 text-[12px] text-ink-subtle">from 48 parcels on the way</span>
            <span className="mt-3 flex h-[25px] items-center rounded-full bg-ink px-3 text-[12px] font-medium text-white">81 delivered</span>
        </div>
    )
}
