"use client"

import * as React from "react"
import Image from "next/image"
import { ClipboardList, Images, LogOut, Megaphone, Monitor, PartyPopper, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { rs } from "@/components/analytics/chart"
import { FAQ, Heading, Join, Results, Slide, Stem, Step, stepCard } from "@/components/home/connected"
import { HomeNavbar } from "@/components/home/navbar"
import { Phone } from "@/components/home/phone"
import { ButtonLink, Container, Reveal, leadClass, sectionClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { HomeScreen, Journey, type Look } from "./phone-store"

const joined = cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")

function Stage({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative h-[610px] overflow-hidden rounded-[26px] bg-[linear-gradient(180deg,#eaf3ff,#a9ccff)]">
            {[400, 580, 780].map((size) => (
                <span key={size} aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25" style={{ width: size, height: size }} />
            ))}
            <Phone className="left-1/2 top-[25px] w-[270px] -translate-x-1/2">{children}</Phone>
        </div>
    )
}

/* ---- Hero: one sale, all of it on a phone ------------------------------------------- */

const steps = [
    { icon: Megaphone, title: "They tap your ad", note: "It opens the product itself, in the browser. Nothing to install." },
    { icon: Images, title: "They swipe the photos", note: "Photos, price and sizes, laid out for one hand." },
    { icon: ClipboardList, title: "They fill a short form", note: "Name, phone, address and city. No account, no password." },
    { icon: PartyPopper, title: "You have an order", note: "Cash on delivery, in your admin and on your own phone." },
]

export function StorefrontHero() {
    const [step, setStep] = React.useState(0)
    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        80% of online buyers
                        <br />
                        shop on a phone.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance")}>So that&apos;s the screen your Seltrax store is made for, from the first tap to the order.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="/designs" light>
                            See the designs
                        </ButtonLink>
                    </div>
                    <p className="mt-4 text-[14px] leading-[20px] text-ink-subtle">
                        Pakistan, 2024. Source:{" "}
                        <a href="https://paymentscmi.com/insights/pakistan-ecommerce-market-data/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                            PCMI
                        </a>
                    </p>
                </div>

                <div className="mt-11 grid grid-cols-1 lg:mt-14 lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <ol className="grid grid-cols-4 gap-1.5 max-lg:pb-4 lg:auto-rows-fr lg:grid-cols-1 lg:gap-0">
                        {steps.map((s, i) => (
                            <li key={s.title} className="lg:py-[6px]">
                                <button type="button" aria-pressed={i === step} aria-label={s.title} onClick={() => setStep(i)} className={cn("flex h-full w-full items-center justify-center rounded-[16px] border bg-white py-3 text-left shadow-key transition-colors lg:justify-start lg:gap-4 lg:rounded-[20px] lg:px-6 lg:py-4", i === step ? "border-ink" : "border-line hover:border-[#a9adb6]")}>
                                    <s.icon className={cn("h-6 w-6 shrink-0", i !== step && "text-ink-subtle lg:text-ink")} strokeWidth={1.7} aria-hidden />
                                    <span className="max-lg:hidden">
                                        <b className="block text-[18px] font-semibold leading-[25px]">{s.title}</b>
                                        <span className="block text-[15px] leading-[21px] text-ink-subtle">{s.note}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ol>
                    <p aria-live="polite" className="min-h-[68px] pb-4 text-center text-[15px] leading-[21px] text-ink-subtle lg:hidden">
                        <b className="block text-[18px] font-semibold leading-[25px] text-ink">{steps[step].title}</b>
                        {steps[step].note}
                    </p>
                    <Wires count={4} rows="left" picked={step} />
                    <Stage>
                        <Journey step={step} onStep={setStep} />
                    </Stage>
                </div>
            </Container>
        </section>
    )
}

/* ---- What the 80% is worth ------------------------------------------------------------- */

export function PhoneSales() {
    const [sales, setSales] = React.useState(500000)
    const [lost, setLost] = React.useState(10)
    const phone = sales * 0.8
    return (
        <section className={sectionClass}>
            <Container>
                <Heading badge="Your sales" lines={["Lose phone buyers,", "lose most of your sales."]}>
                    Put in your own numbers. When a store is hard to use on a small screen, this is the money that walks away.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <div className="space-y-8 self-center rounded-[26px] border border-ink bg-white p-5 shadow-float sm:p-7">
                        <Slide label="Online sales in a month" shown={rs(sales)} min={50000} max={3000000} step={50000} value={sales} onChange={(e) => setSales(+e.target.value)} />
                        <Slide label="Phone buyers who give up" shown={`${lost} in 100`} min={0} max={50} step={5} value={lost} onChange={(e) => setLost(+e.target.value)} />
                    </div>
                    <Wires count={3} rows="right" out />
                    <Stem />
                    <Results
                        items={[
                            { icon: Smartphone, name: "From phones", value: `${rs(phone)} a month`, note: "80% of your sales", tone: "good" },
                            { icon: Monitor, name: "From computers", value: `${rs(sales - phone)} a month`, note: "The other 20%", tone: "wait" },
                            { icon: LogOut, name: "At risk when phones are hard work", value: `${rs((phone * lost) / 100)} a month`, note: `If ${lost} in 100 phone buyers leave before they order`, tone: lost ? "bad" : "good" },
                        ]}
                    />
                </Reveal>
                <p className="mt-5 text-balance text-center text-[14px] leading-[20px] text-ink-subtle">This uses the 80% average for Pakistan. Your own store may be higher or lower.</p>
            </Container>
        </section>
    )
}

/* ---- The seller's phone settings --------------------------------------------------------- */

function Setting<T extends string | number | boolean>({ name, note, value, options, onPick }: { name: string; note: string; value: T; options: { label: string; value: T }[]; onPick: (value: T) => void }) {
    return (
        <li className="lg:py-[6px]">
            <div className="flex h-full flex-col justify-center rounded-[20px] border border-line bg-white px-5 py-4 shadow-key sm:px-6">
                <p className="text-[18px] font-semibold leading-[25px]">{name}</p>
                <p className="text-[15px] leading-[21px] text-ink-subtle">{note}</p>
                <div role="group" aria-label={name} className="mt-3 grid auto-cols-fr grid-flow-col rounded-[13px] bg-sunken p-1">
                    {options.map((o) => (
                        <button key={o.label} type="button" aria-pressed={o.value === value} onClick={() => onPick(o.value)} className={cn("h-10 rounded-[10px] text-[15px] font-medium transition-colors", o.value === value ? "bg-white shadow-key" : "text-ink-subtle hover:text-ink")}>
                            {o.label}
                        </button>
                    ))}
                </div>
            </div>
        </li>
    )
}

export function PhoneSettings() {
    const [look, setLook] = React.useState<Look>({ photo: "phone", tall: true, row: 2 })
    const set = (change: Partial<Look>) => setLook((l) => ({ ...l, ...change }))
    return (
        <section className={joined}>
            <Container>
                <Heading badge="Your settings" lines={["Phones get", "their own settings."]}>
                    Change how the store looks on a phone, and the computer version stays as it was. Try it.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <ul className="grid auto-rows-fr gap-2 lg:gap-0">
                        <Setting name="Banner photo" note="Share the computer one, or add one that suits a tall screen." value={look.photo} onPick={(photo) => set({ photo })} options={[{ label: "Shared", value: "computer" }, { label: "Its own", value: "phone" }]} />
                        <Setting name="Banner height" note="Show more of the photo, or more products." value={look.tall} onPick={(tall) => set({ tall })} options={[{ label: "Short", value: false }, { label: "Tall", value: true }]} />
                        <Setting name="Products in a row" note="One big one, or up to three side by side." value={look.row} onPick={(row) => set({ row })} options={([1, 2, 3] as const).map((n) => ({ label: String(n), value: n }))} />
                    </ul>
                    <Wires count={3} rows="left" />
                    <Stem />
                    <Stage>
                        <div role="img" aria-label="Your store's home page on a phone" className="h-full">
                            <HomeScreen {...look} />
                        </div>
                    </Stage>
                </Reveal>
                <p className="mt-5 text-balance text-center text-[14px] leading-[20px] text-ink-subtle">The editor has a phone view too, so you see it the way a buyer does.</p>
            </Container>
        </section>
    )
}

/* ---- Photos --------------------------------------------------------------------------------- */

export function PhonePhotos() {
    const photo = (className: string, sizes: string) => (
        <span className={cn("relative block overflow-hidden", className)}>
            <Image src="/photos/velvet-suit.jpg" alt="" fill sizes={sizes} className="object-cover object-top" />
        </span>
    )
    const text = "mt-4 text-[15px] leading-[21px] text-ink-muted"
    const frame = "flex h-[230px] items-center justify-center gap-5 rounded-[16px] bg-sunken"
    return (
        <section className={joined}>
            <Container>
                <Heading badge="Image optimizer" lines={["Built-in image optimizer.", "Nothing to worry about."]}>
                    Upload your photos as they are. Seltrax makes them light enough for phones, with no extra app and no extra cost.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)_44px_minmax(0,1fr)]">
                    <div className={cn(stepCard, "border-line shadow-key lg:min-h-0")}>
                        <Step n={1} title="Take the photo" />
                        <div className={frame}>
                            <span className="rounded-[22px] bg-[#161616] p-1.5">{photo("h-[186px] w-[98px] rounded-[17px]", "98px")}</span>
                        </div>
                        <p className={text}>A phone camera is fine. Photos from an iPhone are turned into a format every browser can show.</p>
                    </div>
                    <Join on />
                    <div className={cn(stepCard, "border-line shadow-key lg:min-h-0")}>
                        <Step n={2} title="Seltrax optimizes it" />
                        <div className={frame}>
                            <div className="w-[210px] rounded-[16px] border border-line bg-white p-3 shadow-key">
                                {photo("h-[112px] w-full rounded-[10px]", "190px")}
                                <p className="mt-2.5 text-[14px] font-semibold leading-[18px]">velvet-suit.webp</p>
                                <p className="text-[13px] leading-[18px] text-[#0b6b3a]">Optimized</p>
                            </div>
                        </div>
                        <p className={text}>Upload it in your admin. It&apos;s made smaller on the way in, and it stays sharp.</p>
                    </div>
                    <Join on />
                    <div className={cn(stepCard, "border-line shadow-key lg:min-h-0")}>
                        <Step n={3} title="It fits the screen" />
                        <div className={cn(frame, "items-end pb-6")}>
                            <span className="rounded-[10px] bg-[#161616] p-1.5">{photo("h-[120px] w-[170px] rounded-[5px]", "170px")}</span>
                            <span className="rounded-[13px] bg-[#161616] p-1">{photo("h-[112px] w-[56px] rounded-[9px]", "56px")}</span>
                        </div>
                        <p className={text}>On your product pages, a phone gets a phone-sized photo, so it doesn&apos;t spend data on a computer-sized one.</p>
                    </div>
                </Reveal>
                <div className="mt-6 flex justify-center">
                    <ButtonLink href="/page-speed" light>
                        More about speed
                    </ButtonLink>
                </div>
            </Container>
        </section>
    )
}

/* ---- FAQ --------------------------------------------------------------------------------------- */

const faqs = [
    { q: "Do I have to build a separate phone version?", a: "No. It's one store. Every design already fits phones, tablets and computers, and you can adjust the phone version where you want to." },
    { q: "Do I need to shrink my photos first?", a: "No. The image optimizer is built in and always on. Upload the photo you have, and Seltrax makes it lighter for you." },
    { q: "Do my customers need an app?", a: "No. Your store opens in the browser on any phone. They can come from an ad, a WhatsApp message or a Google search." },
    { q: "Do buyers have to make an account?", a: "No. They can order as a guest." },
    { q: "Can the order form be in Urdu?", a: "Yes, the quick order form can. Turn it on in your admin, then write the name of each box yourself, choose which boxes to show, and decide which ones must be filled in." },
    { q: "Where does the 80% come from?", a: "From PCMI, a payments research company. It found that 80% of online shopping in Pakistan in 2024 was done on mobile devices and 20% on computers." },
    { q: "Can I run my store from my phone too?", a: "Yes. The Seltrax app for Android has your orders, products and customers." },
]

export const StorefrontFAQ = () => <FAQ title="Questions about phone shopping" items={faqs} />
