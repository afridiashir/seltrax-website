"use client"

import * as React from "react"
import { ClipboardList, Coins, Copy, MessageCircle, MousePointerClick, PackageCheck, Phone as PhoneIcon, Send, ShoppingCart, Timer, UserRound } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { rs } from "@/components/analytics/chart"
import { FAQ, Heading, Results, Stem, type Tone } from "@/components/home/connected"
import { HomeNavbar } from "@/components/home/navbar"
import { Phone } from "@/components/home/phone"
import { ButtonLink, Container, Reveal, leadClass, sectionClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { CheckoutsScreen } from "@/components/mobile-app/screens"
import { Story } from "./story"

/* ---- Hero -------------------------------------------------------------------- */

export function WinBackHero() {
    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        They almost ordered.
                        <br />
                        Bring them back.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance")}>See who left at checkout and what was in the cart. Then send it back to them on WhatsApp, ready to order.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="#saved" light>
                            See what gets saved
                        </ButtonLink>
                    </div>
                </div>
                <div className="mt-11 lg:mt-14">
                    <Story />
                </div>
            </Container>
        </section>
    )
}

/* ---- What gets saved, and when ------------------------------------------------- */

const moments: { icon: React.ElementType; does: string; note: string; results: [string, string, Tone][] }[] = [
    { icon: ShoppingCart, does: "Opens the checkout", note: "No phone or email yet", results: [["Not saved", "Nothing is kept about someone you can't reach", "wait"], ["Not on it", "Live View still shows a shopper checking out", "wait"], ["Nothing to do", "They may be reading the delivery charge", "wait"]] },
    { icon: MousePointerClick, does: "Types a phone number", note: "Or an email address", results: [["Saved", "With the name and address, as they type", "good"], ["Not yet", "They may still be ordering", "wait"], ["Give them a moment", "Most of the form is still ahead", "wait"]] },
    { icon: Timer, does: "Leaves for an hour", note: "Without placing the order", results: [["Kept", "The same items, sizes and prices", "good"], ["Added", "With the name, the cart and the total", "good"], ["Send the cart", "One press opens WhatsApp", "good"]] },
    { icon: PackageCheck, does: "Comes back and orders", note: "With or without your message", results: [["Ordered", "It's a normal order now", "good"], ["Taken off", "Also if they used another phone or a laptop", "good"], ["Nothing to chase", "You won't message someone who already bought", "good"]] },
]
const momentNames = [
    { icon: ShoppingCart, name: "Their cart" },
    { icon: ClipboardList, name: "Your list" },
    { icon: Send, name: "Your next step" },
]

export function Saved() {
    const [i, setI] = React.useState(2)
    return (
        <section id="saved" className={cn(sectionClass, "scroll-mt-10")}>
            <Container>
                <Heading badge="Save" lines={["They leave.", "The cart stays."]}>
                    Seltrax saves a checkout as soon as there&apos;s a way to reach the shopper. You don&apos;t set anything up.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <div className="self-center rounded-[26px] border border-ink bg-white p-4 shadow-float sm:p-5">
                        <p className="px-1.5 pb-4 text-[16px] font-semibold leading-[21px]">What the shopper does</p>
                        <div role="group" aria-label="What the shopper does" className="space-y-2">
                            {moments.map((m, k) => (
                                <button key={m.does} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={cn("flex w-full items-center gap-3 rounded-[16px] border px-3.5 py-3 text-left transition-colors", k === i ? "border-ink bg-surface" : "border-line hover:border-[#a9adb6]")}>
                                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors", k === i ? "bg-ink text-white" : "bg-sunken")}>
                                        <m.icon className="h-4 w-4" aria-hidden />
                                    </span>
                                    <span>
                                        <b className="block text-[15px] font-semibold leading-[20px]">{m.does}</b>
                                        <span className="block text-[13px] leading-[18px] text-ink-subtle">{m.note}</span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <Wires key={i} count={3} rows="right" out />
                    <Stem />
                    <Results items={momentNames.map((n, k) => ({ ...n, value: moments[i].results[k][0], note: moments[i].results[k][1], tone: moments[i].results[k][2] }))} />
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- From the phone -------------------------------------------------------------- */

export function FromPhone() {
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Reach out" lines={["Away from your desk?", "Send it from the app."]}>
                    The same list is in the Seltrax app, with the same message ready to go.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <div className="relative h-[610px] overflow-hidden rounded-[26px] bg-[linear-gradient(180deg,#eaf3ff,#a9ccff)]">
                        {[400, 580, 780].map((size) => (
                            <span key={size} aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25" style={{ width: size, height: size }} />
                        ))}
                        <Phone className="left-1/2 top-[25px] w-[270px] -translate-x-1/2">
                            <CheckoutsScreen />
                        </Phone>
                    </div>
                    <Wires count={3} rows="right" out />
                    <Stem />
                    <Results
                        items={[
                            { icon: MessageCircle, name: "WhatsApp", value: "The message is typed", note: "Their name, your store and the link to their cart. You press send.", tone: "good" },
                            { icon: PhoneIcon, name: "Call or email", value: "Talk to them", note: "Sometimes it's only a question about size or delivery.", tone: "good" },
                            { icon: Copy, name: "The link", value: "Copy or share it", note: "Paste it in an Instagram chat, an SMS or wherever you talk.", tone: "good" },
                        ]}
                    />
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- What it could bring back ------------------------------------------------------ */

function Slide({ label, shown, ...input }: { label: string; shown: string } & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label className="block">
            <span className="flex items-baseline justify-between gap-3 text-[15px] leading-[20px]">
                {label} <b className="shrink-0 text-[18px] font-semibold tabular-nums">{shown}</b>
            </span>
            <input type="range" aria-valuetext={shown} className="mt-3 h-6 w-full cursor-pointer accent-[#242424]" {...input} />
        </label>
    )
}

export function Worth() {
    const [left, setLeft] = React.useState(40)
    const [order, setOrder] = React.useState(3500)
    const [back, setBack] = React.useState(1)
    const won = Math.round((left * back) / 10)
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Heading badge="Add it up" lines={["A few come back.", "It adds up."]}>
                    Put in your own numbers. Nobody can promise how many will return, so start low.
                </Heading>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[430px_110px_minmax(0,1fr)]">
                    <div className="space-y-7 self-center rounded-[26px] border border-ink bg-white p-5 shadow-float sm:p-7">
                        <Slide label="Left at checkout in a month" shown={String(left)} min={5} max={300} step={5} value={left} onChange={(e) => setLeft(+e.target.value)} />
                        <Slide label="Your average order" shown={rs(order)} min={500} max={15000} step={250} value={order} onChange={(e) => setOrder(+e.target.value)} />
                        <Slide label="Come back and order" shown={`${back} in 10`} min={0} max={5} step={1} value={back} onChange={(e) => setBack(+e.target.value)} />
                    </div>
                    <Wires count={3} rows="right" out />
                    <Stem />
                    <Results
                        items={[
                            { icon: UserRound, name: "Orders won back", value: `${won} a month`, note: `Out of ${left} you would have lost`, tone: won ? "good" : "wait" },
                            { icon: Coins, name: "Sales from them", value: `${rs(won * order)} a month`, note: "Before delivery and the cost of your products", tone: won ? "good" : "wait" },
                            { icon: MessageCircle, name: "Seltrax charges for each message", value: "Nothing", note: "You send it from your own WhatsApp", tone: "good" },
                        ]}
                    />
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- FAQ ---------------------------------------------------------------------------- */

const faqs = [
    { q: "Does Seltrax message people by itself?", a: "No. You choose who to message. WhatsApp opens with the message typed, and you press send from your own number." },
    { q: "Can I change the message?", a: "Yes. It opens in WhatsApp like any message you write, so you can change it there, say it in Urdu, or add a coupon code." },
    { q: "What does the customer see when they open the link?", a: "Your store's checkout, with the same items in the cart and the details they had typed. They check it and place the order. It works on any phone or computer." },
    { q: "What if they only gave an email?", a: "They're on the list too. Open the checkout to email them, and copy the link into your message." },
    { q: "How do I know it worked?", a: "When someone opens your link and then orders, they move to the Recovered tab, with the order number next to their name." },
    { q: "Who can open the link?", a: "Anyone who has it can see that cart and the details in it, so send it only to the customer it belongs to." },
    { q: "Does it cost extra?", a: "No. It's part of the one Seltrax plan." },
]

export function WinBackFAQ() {
    return <FAQ title="Questions about lost orders" items={faqs} />
}
