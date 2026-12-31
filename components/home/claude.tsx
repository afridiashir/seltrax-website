"use client"

import * as React from "react"
import { ArrowUp, Check, CircleCheck, Copy } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { DEMO_URL } from "./nav-data"
import { ButtonLink, Container, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const CONNECTOR_URL = "https://api.seltrax.com/mcp"

const texts = [
    {
        label: "Prompt",
        text: `Connect to Seltrax at ${CONNECTOR_URL} and sign in to my store. Then add a winter sale banner to the top of my home page and link it to the sale collection.`,
    },
    { label: "Connector URL", text: CONNECTOR_URL },
    {
        label: "Steps",
        text: `In Claude, open Settings, then Connectors, and choose Add custom connector. Name it Seltrax, paste ${CONNECTOR_URL}, connect, sign in and pick your store.`,
    },
]

export function ClaudeConnector() {
    const [active, setActive] = React.useState(0)
    const [copied, setCopied] = React.useState(false)
    const { text } = texts[active]

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text)
        } catch {
            return // clipboard blocked: the text can still be selected
        }
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
    }

    return (
        <section id="claude" className={sectionClass}>
            <Container className="grid gap-10 lg:grid-cols-2 lg:gap-x-[58px]">
                <Reveal>
                    <h2 className={titleClass}>
                        Tell Claude what
                        <br />
                        to change.
                    </h2>
                    <p className={cn(leadClass, "mt-5")}>
                        Connect Claude to your store and ask in your own words. It edits pages, sections, menus and products, and the change is live at once.
                    </p>

                    <p className="mt-6 text-[13px]">
                        <span className="font-medium">Connect Claude</span> <span className="ml-1 text-ink-subtle">Works with the Claude account you already have.</span>
                    </p>
                    <div className="mt-2.5 max-w-[438px] rounded-[16px] border border-line">
                        <div className="flex h-12 items-center border-b border-line px-[11px]">
                            <div role="group" aria-label="What to copy" className="flex">
                                {texts.map((t, i) => (
                                    <button
                                        key={t.label}
                                        type="button"
                                        aria-pressed={i === active}
                                        onClick={() => setActive(i)}
                                        className={cn("h-[28px] rounded-[8px] px-[11px] text-[13px] transition-colors", i === active ? "bg-[#eef0f3] font-medium" : "text-ink-subtle hover:text-ink")}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>
                            <button type="button" onClick={copy} aria-label="Copy" className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-ink-subtle transition-colors hover:bg-sunken hover:text-ink">
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </button>
                            <span role="status" className="sr-only">
                                {copied ? "Copied" : ""}
                            </span>
                        </div>
                        <p className="min-h-[126px] break-words px-[18px] py-[17px] text-[13.5px] leading-[19px]">{text}</p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href={DEMO_URL} external light>
                            Book a demo
                        </ButtonLink>
                    </div>
                </Reveal>

                <Reveal delay={0.08} className="flex items-center rounded-[26px] border border-[#e8eaed] bg-sunken p-3 sm:p-6">
                    <div role="img" aria-label="A sample chat: Claude moves the winter collection to the top of the home page" className="flex min-h-[400px] w-full flex-col rounded-[18px] border border-line bg-white p-3.5 text-[13.5px]">
                        <p className="ml-auto max-w-[82%] rounded-[14px] rounded-br-[5px] bg-sunken px-3.5 py-2.5">
                            Put the winter collection at the top of my home page, and call it &ldquo;New for winter&rdquo;.
                        </p>
                        <ul className="mt-5 space-y-1.5 text-[12.5px] text-ink-subtle">
                            {["Saved a copy of your current design", "Moved the collection to the top", "Changed the heading"].map((s) => (
                                <li key={s} className="flex items-center gap-1.5">
                                    <CircleCheck className="h-3.5 w-3.5" /> {s}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3.5 max-w-[90%]">
                            Done. <b className="font-semibold">New for winter</b> is now the first thing people see on your home page.
                        </p>
                        <p className="mt-3 rounded-[10px] border border-line px-3 py-2 text-[12.5px]">
                            Home page, section 1
                            <span className="block text-ink-subtle">New for winter, 8 products</span>
                        </p>
                        <p className="mt-auto flex h-11 items-center justify-between rounded-full border border-line pl-4 pr-1.5 text-ink-subtle shadow-[0_4px_12px_-4px_rgba(17,24,39,0.12)]">
                            Ask anything
                            <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-ink text-white">
                                <ArrowUp className="h-3.5 w-3.5" />
                            </span>
                        </p>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}
