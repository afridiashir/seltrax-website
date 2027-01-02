"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, KeyRound, Lock, Mail, Minus, Monitor, Smartphone, Store, Undo2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { BrowserWindow } from "@/components/home/browser-window"
import { HomeNavbar } from "@/components/home/navbar"
import { ButtonLink, Container, Face, Reveal, SectionBadge, h2Class, leadClass, sectionClass } from "@/components/home/ui"
import { Wires } from "@/components/home/wires"
import { AdminView, areas, canOpen, landingFor, pageAt, sidebarFor, type Access, type Area } from "./admin-view"

/* ---- Hero: pick a person, see their admin -------------------------------- */

const face = (name: string) => `/photos/team/${name.toLowerCase()}.jpg`

const team: { name: string; role: string; does: string; access: Access }[] = [
    { name: "You", role: "Owner", does: "Everything", access: null },
    { name: "Danish", role: "Packing", does: "Packs and ships", access: ["orders"] },
    { name: "Amna", role: "Order manager", does: "Confirms orders, talks to customers", access: ["home", "orders", "customers"] },
    { name: "Zainab", role: "Catalogue manager", does: "Adds products, counts stock", access: ["products", "inventory", "content"] },
    { name: "Sana", role: "Marketing", does: "Runs offers and the store's look", access: ["discounts", "content", "online_store", "analytics"] },
]

/* Pages people ask about first. */
const doors = ["/home", "/orders", "/products", "/customers", "/website", "/coupons", "/analytics", "/integrations", "/settings", "/settings/users", "/settings/billing"]

function Avatar({ name, size }: { name: string; size: number }) {
    return name === "You" ? (
        <span className="grid shrink-0 place-items-center rounded-full bg-ink text-[12px] font-semibold text-white" style={{ width: size, height: size }}>
            You
        </span>
    ) : (
        <Face src={face(name)} size={size} />
    )
}

export function StaffHero() {
    const [who, setWho] = React.useState(1)
    const [url, setUrl] = React.useState("/orders")
    const person = team[who]
    const closed = doors.filter((d) => !canOpen(person.access, d))

    const pick = (i: number, button: HTMLElement) => {
        // On a phone the row scrolls sideways: bring the whole button in.
        button.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
        setWho(i)
        setUrl(landingFor(team[i].access))
    }

    return (
        <section>
            <HomeNavbar />
            <Container className="pb-8 pt-12 sm:pt-16 lg:pt-[84px]">
                <div className="text-center">
                    <h1 className="text-[clamp(31px,9.2vw,56px)] leading-[1.06] lg:text-[68px]">
                        One store.
                        <br />
                        A login for everyone.
                    </h1>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[640px] text-balance")}>Each person signs in as themselves and sees only the work you gave them. Add as many people as you like, the price stays the same.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="#roles" light>
                            Make a role
                        </ButtonLink>
                    </div>
                </div>

                <div className="mt-10 grid grid-cols-1 lg:mt-14 lg:grid-cols-[286px_64px_minmax(0,1fr)] xl:grid-cols-[310px_90px_minmax(0,1fr)]">
                    <ul aria-label="Your team" className="max-lg:-mx-4 max-lg:flex max-lg:gap-2 max-lg:overflow-x-auto max-lg:px-4 max-lg:pb-4 max-lg:[scrollbar-width:none] sm:max-lg:mx-0 sm:max-lg:flex-wrap sm:max-lg:justify-center sm:max-lg:px-0 lg:grid lg:auto-rows-fr">
                        {team.map((p, i) => (
                            <li key={p.name} className="flex shrink-0 items-center">
                                <button type="button" aria-pressed={i === who} onClick={(e) => pick(i, e.currentTarget)} className={cn("flex w-full items-center gap-3 border bg-white text-left transition-colors max-lg:rounded-full max-lg:py-1.5 max-lg:pl-1.5 max-lg:pr-4 lg:rounded-[18px] lg:p-3.5 lg:shadow-key", i === who ? "border-ink" : "border-line hover:border-[#a9adb6]")}>
                                    <Avatar name={p.name} size={44} />
                                    <span className="min-w-0">
                                        <span className="block text-[15px] font-semibold leading-[20px] lg:text-[16px] lg:leading-[22px]">{p.name}</span>
                                        <span className="block whitespace-nowrap text-[13px] leading-[17px] text-ink-subtle lg:hidden">{p.role}</span>
                                        <span className="hidden text-[13px] leading-[17px] text-ink-subtle lg:block">{p.does}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <Wires count={team.length} rows="left" picked={who} />
                    <div className="min-w-0">
                        <BrowserWindow title={`${pageAt(url).title} - Seltrax`} address={`admin.seltrax.com${url}`} className="h-[500px] sm:h-[592px]">
                            <AdminView access={person.access} url={url} onOpen={setUrl} />
                        </BrowserWindow>
                    </div>
                </div>

                <div className="mt-5 lg:pl-[350px] xl:pl-[400px]">
                    <p aria-live="polite" className="text-[14px] leading-[20px] text-ink-subtle max-lg:text-center">
                        {closed.length ? (
                            <>
                                <b className="font-semibold text-ink">{person.name}</b> ({person.role}) doesn&apos;t see these in the sidebar. Try opening one anyway:
                            </>
                        ) : (
                            "You see everything. Pick someone from your team to see their side."
                        )}
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5 max-lg:justify-center lg:min-h-[74px] lg:content-start">
                        {closed.map((d) => (
                            <li key={d}>
                                <button type="button" aria-pressed={d === url} onClick={() => setUrl(d)} className={cn("inline-flex h-[33px] items-center gap-1.5 rounded-[9px] border px-3 text-[13px] font-medium transition-colors", d === url ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:border-[#a9adb6]")}>
                                    <Lock className="h-3 w-3" aria-hidden /> {pageAt(d).title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </Container>
        </section>
    )
}

/* ---- One role, everyone who has it --------------------------------------- */

const presets: { name: string; areas: Area[] }[] = [
    { name: "Order manager", areas: ["home", "orders", "customers"] },
    { name: "Catalogue manager", areas: ["products", "inventory", "content"] },
    { name: "Marketing", areas: ["discounts", "content", "online_store", "analytics"] },
]

export function RoleMaker() {
    const [name, setName] = React.useState(presets[0].name)
    const [on, setOn] = React.useState<Area[]>(presets[0].areas)
    const toggle = (key: Area) => setOn((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]))
    const items = sidebarFor(on)

    return (
        <section id="roles" className={cn(sectionClass, "scroll-mt-10")}>
            <Container>
                <Reveal>
                    <SectionBadge>Roles</SectionBadge>
                    <h2 className={h2Class}>
                        Tick it once.
                        <br />
                        The whole role gets it.
                    </h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance text-center")}>A role is a list of areas. Change it, and everyone who has it gets the change straight away.</p>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[minmax(0,1fr)_90px_340px]">
                    <div className="rounded-[26px] border border-ink bg-white p-4 shadow-float sm:p-6">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="mr-1 text-[14px] text-ink-subtle">Start from</span>
                            {presets.map((p) => (
                                <button
                                    key={p.name}
                                    type="button"
                                    aria-pressed={p.name === name}
                                    onClick={() => {
                                        setName(p.name)
                                        setOn(p.areas)
                                    }}
                                    className={cn("h-9 rounded-full border px-3.5 text-[13px] font-medium transition-colors", p.name === name ? "border-ink bg-ink text-white" : "border-line hover:bg-surface")}
                                >
                                    {p.name}
                                </button>
                            ))}
                        </div>
                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {areas.map((a) => {
                                const ticked = on.includes(a.key)
                                return (
                                    <label key={a.key} className={cn("flex cursor-pointer items-start gap-3 rounded-[12px] border px-3.5 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink", ticked ? "border-[#5851ea]/50 bg-[#f4f3ff]" : "border-line hover:bg-surface")}>
                                        <input type="checkbox" className="sr-only" checked={ticked} onChange={() => toggle(a.key)} />
                                        <span aria-hidden className={cn("mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] border", ticked ? "border-[#5851ea] bg-[#5851ea] text-white" : "border-[#a9adb6] bg-white")}>
                                            {ticked && <Check className="h-3 w-3" strokeWidth={3.2} />}
                                        </span>
                                        <span>
                                            <b className="block text-[15px] font-semibold leading-[20px]">{a.label}</b>
                                            <span className="block text-[13px] leading-[17px] text-ink-subtle">{a.desc}</span>
                                        </span>
                                    </label>
                                )
                            })}
                            <p className="flex items-center px-3.5 py-3 text-[13px] leading-[18px] text-ink-subtle">Staff, billing and domains are never part of a role.</p>
                        </div>
                    </div>
                    <Wires key={on.join()} count={2} rows="right" out />
                    <span aria-hidden className="mx-auto h-8 w-[2px] bg-ink lg:hidden" />
                    <ul className="grid auto-rows-fr grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0">
                        {["Amna", "Rashid"].map((person) => (
                            <li key={person} className="lg:py-[6px]">
                                <div className="h-full rounded-[20px] border border-line bg-white p-4 shadow-key">
                                    <div className="flex items-center gap-3">
                                        <Face src={face(person)} size={40} />
                                        <div>
                                            <p className="text-[16px] font-semibold leading-[21px]">{person}</p>
                                            <p className="text-[13px] leading-[17px] text-ink-subtle">{name}</p>
                                        </div>
                                    </div>
                                    <p className="mt-3.5 border-t border-line pt-3 text-[13px] text-ink-subtle">In {person}&apos;s sidebar</p>
                                    <ul className="mt-2 flex min-h-[106px] flex-wrap content-start gap-1.5">
                                        <AnimatePresence mode="popLayout" initial={false}>
                                            {items.map((item) => (
                                                <motion.li key={item.title} layout initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.2 }} className="inline-flex h-[30px] items-center gap-1.5 rounded-[8px] bg-sunken px-2.5 text-[13px] font-medium">
                                                    <item.icon className="h-3.5 w-3.5" aria-hidden /> {item.title}
                                                </motion.li>
                                            ))}
                                        </AnimatePresence>
                                        {items.length === 0 && <li className="text-[13px] text-[#8a5300]">No access to anything yet</li>}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- From an email to the first day -------------------------------------- */

const slip = "w-full rounded-[14px] border border-line bg-white p-3.5 text-left text-[13px] leading-[18px] shadow-key"

function AddForm() {
    return (
        <div className={slip}>
            <p className="text-[14px] font-semibold">Add staff</p>
            <p className="mt-2.5 text-[12px] text-ink-subtle">Email</p>
            <p className="mt-1 flex h-9 items-center rounded-[8px] border border-line px-2.5">rashid@example.com</p>
            <p className="mt-2.5 text-[12px] text-ink-subtle">Role</p>
            <p className="mt-1 flex h-9 items-center rounded-[8px] border border-line px-2.5">Order manager</p>
            <p className="mt-3 grid h-9 place-items-center rounded-[8px] bg-[#5851ea] font-medium text-white">Add staff</p>
        </div>
    )
}

function Email({ title, body, button }: { title: string; body: string; button: string }) {
    return (
        <div className={slip}>
            <p className="flex items-center gap-2 text-[12px] text-ink-subtle">
                <Mail className="h-4 w-4" aria-hidden /> From Seltrax
            </p>
            <p className="mt-3 text-[16px] font-semibold leading-[21px]">{title}</p>
            <p className="mt-1.5 text-ink-subtle">{body}</p>
            <p className="mt-3.5 grid h-9 place-items-center rounded-[8px] bg-ink font-medium text-white">{button}</p>
        </div>
    )
}

function Joined() {
    return (
        <div className={slip}>
            <p className="text-[12px] text-ink-subtle">Rashid&apos;s stores</p>
            <p className="mt-2 flex items-center gap-2.5 rounded-[10px] bg-[#f4f3ff] p-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[9px] bg-[#5851ea] text-white">
                    <Store className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                    <b className="block text-[14px] font-semibold">Mehr Studio</b>
                    <span className="text-ink-subtle">Order manager</span>
                </span>
                <Check className="h-4 w-4 text-[#5851ea]" strokeWidth={2.6} aria-hidden />
            </p>
            <p className="mt-2.5 flex items-center gap-3 rounded-[10px] border border-line p-2.5">
                <Face src={face("Rashid")} size={32} />
                <span>Signed in as Rashid</span>
            </p>
        </div>
    )
}

const joining = {
    fresh: {
        label: "New to Seltrax",
        steps: [
            { title: "You type an email", desc: "And choose the role they'll have.", art: <AddForm /> },
            { title: "They get an invite", desc: "It's open for 14 days and only works with their email.", art: <Email title="Join Mehr Studio on Seltrax" body="You've been invited to help run Mehr Studio." button="Create your account" /> },
            { title: "Your store is waiting", desc: "They choose their own password and confirm the email. The store is already there.", art: <Joined /> },
        ],
    },
    member: {
        label: "Already on Seltrax",
        steps: [
            { title: "You type an email", desc: "And choose the role they'll have.", art: <AddForm /> },
            { title: "They're in right away", desc: "No invite to accept. An email tells them they've been added.", art: <Email title="You're on the team at Mehr Studio" body="You've been added as staff on Mehr Studio." button="Sign in" /> },
            { title: "One more store in the list", desc: "They keep the login they have and switch to your store.", art: <Joined /> },
        ],
    },
}
type Joining = keyof typeof joining

export function Joins() {
    const [kind, setKind] = React.useState<Joining>("fresh")
    const { steps } = joining[kind]
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <SectionBadge>Joining</SectionBadge>
                    <h2 className={h2Class}>
                        Type an email.
                        <br />
                        They&apos;re on the team.
                    </h2>
                    <div role="group" aria-label="The new person" className="mx-auto mt-6 grid w-full max-w-[360px] grid-cols-2 rounded-[13px] bg-sunken p-1">
                        {(Object.keys(joining) as Joining[]).map((k) => (
                            <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={cn("relative h-10 rounded-[10px] text-[14px] font-medium", k === kind ? "text-ink" : "text-ink-subtle hover:text-ink")}>
                                {k === kind && <motion.span layoutId="staff-joining" className="absolute inset-0 rounded-[10px] bg-white shadow-key" transition={{ duration: 0.25 }} />}
                                <span className="relative">{joining[k].label}</span>
                            </button>
                        ))}
                    </div>
                </Reveal>
                <Reveal delay={0.08} className="relative mt-9 lg:mt-[46px]">
                    <span aria-hidden className="absolute left-[16.66%] right-[16.66%] top-[17px] hidden h-[2px] -translate-y-1/2 bg-ink lg:block" />
                    <ol className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-5">
                        {steps.map((s, i) => (
                            <li key={i} className="relative">
                                <span aria-hidden className="relative mx-auto grid h-[34px] w-[34px] place-items-center rounded-full bg-ink text-[14px] font-semibold text-white ring-[6px] ring-canvas">{i + 1}</span>
                                <div key={kind} className="mt-4 grid h-[300px] place-items-center rounded-[24px] bg-sunken px-5 motion-safe:animate-[card-in_0.3s_ease-out]">
                                    <div className="w-full max-w-[280px]">{s.art}</div>
                                </div>
                                <h3 className="mt-4 text-center text-[20px] leading-[26px]">{s.title}</h3>
                                <p className="mx-auto mt-1 max-w-[320px] text-balance text-center text-[15px] leading-[21px] text-ink-subtle">{s.desc}</p>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- Someone leaves --------------------------------------------------------- */

export function Leaves() {
    const [gone, setGone] = React.useState(false)
    const places = [
        { icon: Monitor, name: "Danish's computer", on: "Orders are open", off: "Your store won't open", bad: gone },
        { icon: Smartphone, name: "Danish's phone", on: "Orders are open", off: "Your store won't open", bad: gone },
        { icon: KeyRound, name: "Your password", on: "Danish never had it", off: "Nothing to change", bad: false },
    ]
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <SectionBadge>Leaving</SectionBadge>
                    <h2 className={h2Class}>
                        Someone leaves.
                        <br />
                        Nothing else changes.
                    </h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[600px] text-balance text-center")}>Remove them, and their access to your store ends at once. Everyone else carries on.</p>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 grid grid-cols-1 lg:mt-[50px] lg:grid-cols-[400px_110px_minmax(0,1fr)]">
                    <div className="self-center rounded-[26px] border border-ink bg-white p-5 shadow-float sm:p-6">
                        <div className={cn("flex items-center gap-3.5 transition-opacity", gone && "opacity-50")}>
                            <Face src={face("Danish")} size={60} className={cn(gone && "grayscale")} />
                            <div>
                                <p className="text-[19px] font-semibold leading-[26px]">Danish</p>
                                <p className="text-[14px] text-ink-subtle">{gone ? "Not on your staff" : "Packing"}</p>
                            </div>
                        </div>
                        <p className="mt-5 min-h-[66px] border-t border-line pt-4 text-[14px] leading-[20px] text-ink-subtle">{gone ? "Removed from your staff. Danish's own Seltrax account stays, without your store in it." : "Packs and ships your orders, with a login of their own."}</p>
                        <button type="button" onClick={() => setGone((g) => !g)} className={cn("mt-3 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[11px] text-[15px] font-medium transition-colors", gone ? "border border-line bg-white shadow-key hover:bg-surface" : "bg-[#c0362c] text-white hover:bg-[#a82d24]")}>
                            {gone ? (
                                <>
                                    <Undo2 className="h-4 w-4" aria-hidden /> Add Danish again
                                </>
                            ) : (
                                "Remove from store"
                            )}
                        </button>
                    </div>
                    <Wires key={String(gone)} count={places.length} rows="right" out />
                    <span aria-hidden className="mx-auto h-8 w-[2px] bg-ink lg:hidden" />
                    <ul className="grid auto-rows-fr grid-cols-1 gap-2 lg:gap-0">
                        {places.map((p) => (
                            <li key={p.name} className="lg:py-[6px]">
                                <div className="flex h-full min-h-[104px] items-center gap-4 rounded-[20px] border border-line bg-white px-5 py-4 shadow-key sm:px-6">
                                    <p.icon className="h-6 w-6 shrink-0" strokeWidth={1.7} aria-hidden />
                                    <div className="min-w-0 flex-1" aria-live="polite">
                                        <p className="text-[17px] font-semibold leading-[23px]">{p.name}</p>
                                        <p className="text-[15px] leading-[21px] text-ink-subtle">{gone ? p.off : p.on}</p>
                                    </div>
                                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors", p.bad ? "bg-[#fdecea] text-[#c0362c]" : "bg-[#e7f6ec] text-[#0b6b3a]")}>{p.bad ? <Lock className="h-4 w-4" aria-hidden /> : <Check className="h-4 w-4" strokeWidth={2.6} aria-hidden />}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- Owner, admin, staff --------------------------------------------------- */

const levels: [what: string, owner: boolean, admin: boolean, staff: boolean | string][] = [
    ["Work in the store every day", true, true, "The areas you tick"],
    ["Delete products and customers", true, true, false],
    ["Download your customer list", true, true, false],
    ["Add staff and make roles", true, true, false],
    ["Make someone an admin", true, false, false],
    ["Connect couriers and payment gateways", true, false, false],
    ["Plan, billing and domains", true, false, false],
]

function Mark({ value }: { value: boolean | string }) {
    if (typeof value === "string") return <span className="text-[13px] font-medium leading-[17px] sm:text-[15px]">{value}</span>
    return value ? (
        <>
            <Check className="mx-auto h-5 w-5" strokeWidth={2.4} aria-hidden />
            <span className="sr-only">Yes</span>
        </>
    ) : (
        <>
            <Minus className="mx-auto h-4 w-4 text-ink-faint" aria-hidden />
            <span className="sr-only">No</span>
        </>
    )
}

export function Levels() {
    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <h2 className={h2Class}>Some things stay with you</h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[620px] text-balance text-center")}>Even when someone can open Products or Customers, these stay out of their reach.</p>
                </Reveal>
                <Reveal delay={0.08} className="mx-auto mt-9 max-w-[940px] overflow-hidden rounded-[28px] border border-line lg:mt-[50px]">
                    <table className="w-full table-fixed border-collapse text-[14px] sm:text-[16px]">
                        <thead>
                            <tr className="bg-surface text-[14px] sm:text-[17px]">
                                <th className="w-[40%] px-4 py-4 text-left sm:px-7">
                                    <span className="sr-only">What they can do</span>
                                </th>
                                {["Owner", "Admin", "Staff"].map((l) => (
                                    <th key={l} scope="col" className="px-1 py-4 font-semibold">
                                        {l}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {levels.map(([what, ...who]) => (
                                <tr key={what} className="border-t border-line">
                                    <th scope="row" className="px-4 py-4 text-left font-medium leading-[20px] sm:px-7">
                                        {what}
                                    </th>
                                    {who.map((v, i) => (
                                        <td key={i} className="px-1 py-4 text-center">
                                            <Mark value={v} />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Reveal>
            </Container>
        </section>
    )
}

/* ---- FAQ ---------------------------------------------------------------------- */

const faqs = [
    { q: "Does each person cost extra?", a: "No. Staff accounts are part of the one Seltrax plan, and there's no limit on how many people you add." },
    { q: "Can my staff see my sales?", a: "Only if their role includes Home or Analytics. Someone with Orders still sees the amount on each order, because the courier has to collect it." },
    { q: "Can I make my own roles?", a: "Yes. Start from a ready-made one or from nothing, give it a name such as Packing staff, and tick the areas it needs." },
    { q: "Does it work in the mobile app too?", a: "Yes. They sign in to the Android app with the same login, and the same limits apply there." },
    { q: "Can one person work on two stores?", a: "Yes. They use one login and switch between the stores. They can have a different role in each." },
]

export function StaffFAQ() {
    const [open, setOpen] = React.useState<number | null>(0)
    return (
        <Container>
            <section className="pb-16 lg:pb-24">
                <Reveal className="mx-auto max-w-[760px]">
                    <SectionBadge>FAQ</SectionBadge>
                    <h2 className={h2Class}>Questions about staff accounts</h2>
                    <ul className="mt-8 rounded-2xl border border-line bg-white px-5 shadow-card lg:px-7">
                        {faqs.map((f, i) => {
                            const on = open === i
                            return (
                                <li key={f.q} className={cn(i > 0 && "border-t border-line-soft")}>
                                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-start gap-3 py-4 text-left text-[15px] font-medium transition-colors hover:text-ink-muted">
                                        <span className="flex-1">{f.q}</span>
                                        <span aria-hidden className="mt-0.5 text-[18px] leading-none text-ink-subtle transition-transform" style={{ transform: on ? "rotate(45deg)" : "none" }}>+</span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                                                <p className="pb-5 pr-6 text-[15px] leading-relaxed text-ink-muted">{f.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            )
                        })}
                    </ul>
                </Reveal>
            </section>
        </Container>
    )
}
