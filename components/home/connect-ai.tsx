"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUp, Check, CircleCheck, Copy, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { DEMO_URL } from "./nav-data"
import { ButtonLink, Container, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const CONNECTOR_URL = "https://api.seltrax.com/mcp"

const finish = `Name it Seltrax, paste ${CONNECTOR_URL}, sign in and pick your store.`

/* AI apps that take a custom connector, with the steps from their own help pages
   (January 2027). Gemini is left out: it only offers custom apps in the US. */
const assistants = [
    { name: "Claude", logo: "claude.svg", steps: `In Claude, open Settings, then Connectors, and choose Add custom connector. ${finish}` },
    { name: "ChatGPT", logo: "chatgpt.svg", steps: `On chatgpt.com, open Plugins, press the plus button and choose Add custom MCP server. ${finish}` },
    { name: "Grok", logo: "grok.svg", steps: `On grok.com, open Connectors, press New Connector and choose Custom. ${finish}` },
    { name: "Perplexity", logo: "perplexity.svg", steps: `In Perplexity, open Account settings, then Connectors. Press Custom connector and choose Remote. ${finish}` },
    { name: "Mistral", logo: "mistral.svg", steps: `In Mistral's Le Chat, open Connectors, press Add Connector and choose Custom MCP Connector. ${finish}` },
]

const PROMPT = "Add a winter sale banner to the top of my Seltrax store's home page and link it to the sale collection."

function Logo({ src, size }: { src: string; size: number }) {
    return <Image src={`/integrations/marks/${src}`} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />
}

export function ConnectAI() {
    const [ai, setAi] = React.useState(assistants[0])
    const [active, setActive] = React.useState(0)
    const [copied, setCopied] = React.useState(false)
    const texts = [
        { label: "Steps", text: ai.steps },
        { label: "Address", text: CONNECTOR_URL },
        { label: "Try asking", text: PROMPT },
    ]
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
        <section id="connect-ai" className={sectionClass}>
            <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-[58px]">
                <Reveal className="min-w-0">
                    <h2 className={titleClass}>
                        Connect your store
                        <br />
                        with any AI.
                    </h2>
                    <p className={cn(leadClass, "mt-5")}>
                        Link your Seltrax store to the AI you already use and ask in your own words. It edits pages, sections, menus and products, and the change is live at once.
                    </p>

                    <div role="group" aria-label="Choose your AI" className="mt-7 grid max-w-[438px] grid-cols-5 gap-1.5 sm:gap-2">
                        {assistants.map((a) => (
                            <button
                                key={a.name}
                                type="button"
                                aria-pressed={a === ai}
                                onClick={() => setAi(a)}
                                className={cn("flex flex-col items-center gap-2 rounded-[14px] border pb-2.5 pt-3.5 text-[11.5px] transition-colors sm:text-[12.5px]", a === ai ? "border-ink bg-white font-medium shadow-key" : "border-line text-ink-subtle hover:bg-sunken hover:text-ink")}
                            >
                                <Logo src={a.logo} size={26} />
                                {a.name}
                            </button>
                        ))}
                    </div>
                    <div className="mt-3 max-w-[438px] rounded-[16px] border border-line">
                        <div className="flex h-12 items-center border-b border-line px-[11px]">
                            <div role="group" aria-label="What to copy" className="flex">
                                {texts.map((t, i) => (
                                    <button
                                        key={t.label}
                                        type="button"
                                        aria-pressed={i === active}
                                        onClick={() => setActive(i)}
                                        className={cn("h-[28px] whitespace-nowrap rounded-[8px] px-[11px] text-[13px] transition-colors", i === active ? "bg-[#eef0f3] font-medium" : "text-ink-subtle hover:text-ink")}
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
                    <p className="mt-3 max-w-[438px] text-[12.5px] leading-[18px] text-ink-subtle">Works with any AI app that accepts custom connectors (MCP). Some of them ask for a paid plan.{" "}
                        <Link href="/ai" className="font-medium text-ink underline underline-offset-4 hover:no-underline">
                            See what it can do
                        </Link>
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href={DEMO_URL} external light>
                            Book a demo
                        </ButtonLink>
                    </div>
                </Reveal>

                <Reveal delay={0.08} className="flex min-w-0 items-center rounded-[26px] border border-[#e8eaed] bg-sunken p-3 sm:p-6">
                    <div role="img" aria-label={`A sample chat: ${ai.name} moves the winter collection to the top of the home page`} className="flex min-h-[460px] w-full min-w-0 flex-col rounded-[18px] border border-line bg-white p-3.5 text-[13.5px]">
                        <div className="mb-5 flex items-center border-b border-line pb-3.5">
                            <span key={ai.name} className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-line transition duration-300 starting:scale-75 starting:opacity-0">
                                <Logo src={ai.logo} size={22} />
                            </span>
                            <span className="h-[1.5px] w-5 shrink-0 bg-line" />
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#292929]">
                                <Zap className="h-[18px] w-[18px]" color="#fff" fill="#fff" />
                            </span>
                            <span className="ml-3 min-w-0 leading-[18px]">
                                <span className="block truncate font-semibold">{ai.name} + Seltrax</span>
                                <span className="flex items-center gap-1.5 text-[12px] text-ink-subtle">
                                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F9D58]" /> <span className="truncate">yourstore.seltrax.com</span>
                                </span>
                            </span>
                        </div>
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
                        <p className="mt-auto flex h-11 shrink-0 items-center justify-between rounded-full border border-line pl-4 pr-1.5 text-ink-subtle shadow-[0_4px_12px_-4px_rgba(17,24,39,0.12)]">
                            Ask {ai.name}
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
