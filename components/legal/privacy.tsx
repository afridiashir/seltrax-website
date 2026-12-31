"use client"

import { CalendarDays, EyeOff, Lock, ShieldCheck, Smartphone, Trash2 } from "lucide-react"
import { HomeNavbar } from "@/components/home/navbar"
import { HeroBackdrop, ACCENT, Container, Reveal, Display } from "@/components/home/ui"
import { RenderBlock } from "./blocks"
import { COMPANY, LAST_UPDATED, contactSection, intro, sections } from "./privacy-policy"

/* ---- Hero ------------------------------------------------------------------ */

export function PrivacyHero() {
    return (
        <section className="relative">
            <HeroBackdrop />
            <div className="relative z-30">
                <HomeNavbar />
                <Container className="pb-10 pt-10 text-center lg:pb-16 lg:pt-16">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[11px] font-medium text-ink-soft lg:text-[12px]">
                        <ShieldCheck className="h-3 w-3" style={{ color: ACCENT }} />
                        Legal
                    </span>
                    <h1 className="mx-auto mt-4 max-w-[760px] text-[34px] font-semibold leading-[1.05] tracking-[-0.01em] sm:text-[46px] lg:text-[58px]">
                        <Display>Privacy</Display> Policy
                    </h1>
                    <p className="mx-auto mt-4 max-w-[560px] text-[14px] leading-relaxed text-ink-soft lg:text-[15px]">
                        What Seltrax collects, why we collect it, who else sees it, and how to get rid of it — in
                        plain language, matching what the platform actually does.
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-[11px] text-ink-muted backdrop-blur lg:text-[12px]">
                        <CalendarDays className="h-3 w-3" /> Last updated {LAST_UPDATED}
                    </p>
                </Container>
            </div>
        </section>
    )
}

/* ---- At a glance ----------------------------------------------------------- */

const highlights = [
    { icon: EyeOff, title: "Never sold", desc: "We don't sell your data and we don't share it with advertising networks." },
    { icon: Trash2, title: "Delete it yourself", desc: "Delete your account from the app. It runs 30 days later, cancellable until then." },
    { icon: Smartphone, title: "No camera, no mic", desc: "No location, contacts or audio either. Photos only when you pick one." },
    { icon: Lock, title: "Encrypted in transit", desc: "TLS everywhere, bcrypt password hashes, sessions we can revoke." },
]

function AtAGlance() {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 0.05}>
                    <div className="h-full rounded-2xl border border-line bg-white p-4 lg:p-5">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-white">
                            <h.icon className="h-4 w-4" />
                        </span>
                        <p className="mt-3 text-[13px] font-semibold lg:text-[14.5px]">{h.title}</p>
                        <p className="mt-1 text-[14px] leading-relaxed text-ink-muted lg:text-[15px]">{h.desc}</p>
                    </div>
                </Reveal>
            ))}
        </div>
    )
}

/* ---- Policy body ----------------------------------------------------------- */

export function PrivacyBody() {
    const index = [...sections.map((s) => ({ id: s.id, title: s.title })), { id: contactSection.id, title: contactSection.title }]

    return (
        <Container className="pb-16 lg:pb-24">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
                <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:pb-6">
                    <p className="text-[13px] font-semibold text-ink-subtle">On this page</p>
                    <ol className="mt-3 space-y-0.5 border-l border-line-soft">
                        {index.map((s, i) => (
                            <li key={s.id}>
                                <a
                                    href={`#${s.id}`}
                                    className="-ml-px flex gap-2 border-l border-transparent py-1 pl-3 text-[12.5px] leading-snug text-ink-muted transition-colors hover:border-ink hover:text-ink"
                                >
                                    <span className="text-ink-faint">{i + 1}.</span>
                                    {s.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </aside>

                <div className="min-w-0 max-w-[760px]">
                    <AtAGlance />

                    <div className="mt-8 border-t border-line-soft pt-2">
                        {intro.map((b, i) => (
                            <RenderBlock key={i} block={b} />
                        ))}
                    </div>

                    {sections.map((s, i) => (
                        <section key={s.id} id={s.id} className="scroll-mt-6">
                            <h2 className="mt-10 text-[19px] font-semibold tracking-[-0.01em] lg:text-[22px]">
                                <span className="mr-2 text-ink-faint">{i + 1}.</span>
                                {s.title}
                            </h2>
                            {s.body.map((b, k) => (
                                <RenderBlock key={k} block={b} />
                            ))}
                        </section>
                    ))}

                    <section id={contactSection.id} className="scroll-mt-6">
                        <h2 className="mt-10 text-[19px] font-semibold tracking-[-0.01em] lg:text-[22px]">
                            <span className="mr-2 text-ink-faint">{sections.length + 1}.</span>
                            {contactSection.title}
                        </h2>
                        <div className="mt-4 rounded-2xl bg-ink p-5 text-white lg:p-6">
                            <p className="text-[13px] text-white/60 lg:text-[14px]">
                                Questions about this policy, or a request about your data?
                            </p>
                            <p className="mt-3 text-[14px] font-semibold lg:text-[16px]">{COMPANY.legalEntity}</p>
                            <p className="mt-1 text-[12.5px] text-white/70 lg:text-[13.5px]">{COMPANY.postalAddress}</p>
                            <a
                                href={`mailto:${COMPANY.privacyEmail}`}
                                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-[12px] font-medium text-ink transition-colors hover:bg-sunken lg:text-[13px]"
                            >
                                {COMPANY.privacyEmail}
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </Container>
    )
}
