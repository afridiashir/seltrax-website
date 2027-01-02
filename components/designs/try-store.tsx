"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, ImageIcon, LoaderCircle, Monitor, Play, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"
import type { PublicTemplate } from "@/lib/templates-api"
import { BrowserWindow } from "@/components/home/browser-window"
import { Phone } from "@/components/home/phone"

type View = "picture" | "computer" | "phone"

const views = [
    { id: "picture", label: "Picture", icon: ImageIcon },
    { id: "computer", label: "Computer", icon: Monitor },
    { id: "phone", label: "Phone", icon: Smartphone },
] as const

/* The view a visitor gets when they ask for the running store. */
const liveView = (): View => (window.matchMedia("(min-width: 1024px)").matches ? "computer" : "phone")

/* A design as a picture, or as its demo store running inside the page. The store
   is only loaded once the visitor asks for it. */
export function TryStore({ design }: { design: PublicTemplate }) {
    const [view, setView] = React.useState<View>("picture")
    const image = design.previewImages[0]
    const url = design.demoUrl
    const shown = url ? view : "picture"
    const id = React.useId()
    return (
        <div className="rounded-[26px] border border-ink bg-white p-2 shadow-float sm:p-3">
            <div className="mb-2 flex sm:mb-3 flex-wrap items-center justify-between gap-3">
                <p className="pl-2 text-[17px] font-semibold">{design.name}</p>
                {url && (
                    <div className="flex items-center gap-2">
                        <div role="group" aria-label="How to look at it" className="flex rounded-[13px] bg-sunken p-1">
                            {views.map((v) => (
                                <button
                                    key={v.id}
                                    type="button"
                                    aria-pressed={v.id === shown}
                                    onClick={() => setView(v.id)}
                                    className={cn("relative flex h-9 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium", v.id === shown ? "text-ink" : "text-ink-subtle hover:text-ink", v.id === "computer" && "max-lg:hidden")}
                                >
                                    {v.id === shown && <motion.span layoutId={id} className="absolute inset-0 rounded-[10px] bg-white shadow-key" transition={{ duration: 0.25 }} />}
                                    <v.icon className="relative h-4 w-4" aria-hidden />
                                    <span className="relative">{v.label}</span>
                                </button>
                            ))}
                        </div>
                        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${design.name} demo store in a new tab`} className="grid h-11 w-11 place-items-center rounded-[13px] border border-line shadow-key transition-colors hover:bg-surface">
                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                    </div>
                )}
            </div>

            <div className={cn("relative overflow-hidden rounded-[18px] bg-sunken sm:rounded-[16px]", shown === "picture" ? "aspect-video" : "h-[620px] lg:aspect-video lg:h-auto")}>
                {image && (
                    <Image
                        key={design.slug}
                        src={image}
                        alt={shown === "picture" ? `${design.name} store design on a computer and a phone` : ""}
                        fill
                        sizes="(min-width: 1242px) 1178px, 94vw"
                        className={cn("object-cover transition duration-300 starting:opacity-0", shown !== "picture" && "scale-110 blur-xl brightness-75")}
                    />
                )}
                {shown === "picture" && url && (
                    <button type="button" onClick={() => setView(liveView())} className="absolute bottom-3 left-1/2 flex h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[15px] font-semibold text-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-transform hover:scale-[1.03] lg:bottom-7 lg:h-12 lg:px-6">
                        <Play className="h-4 w-4" fill="currentColor" aria-hidden /> Walk through the store
                    </button>
                )}
                {shown === "computer" && url && (
                    <BrowserWindow title={design.name} address={new URL(url).host} className="absolute inset-3 lg:inset-x-8 lg:inset-y-6">
                        <Frame key={url} url={url} name={design.name} width={1280} />
                    </BrowserWindow>
                )}
                {shown === "phone" && url && (
                    <Phone className="left-1/2 top-1/2 h-[584px] w-[290px] -translate-x-1/2 -translate-y-1/2">
                        <Frame key={url} url={url} name={design.name} width={390} />
                    </Phone>
                )}
            </div>
        </div>
    )
}

/* A page laid out `width` pixels wide and scaled down to the space it has. */
function Frame({ url, name, width }: { url: string; name: string; width: number }) {
    const box = React.useRef<HTMLDivElement>(null)
    const [size, setSize] = React.useState<{ w: number; h: number } | null>(null)
    const [ready, setReady] = React.useState(false)

    React.useEffect(() => {
        if (!box.current) return
        const watch = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }))
        watch.observe(box.current)
        return () => watch.disconnect()
    }, [])

    const scale = size ? size.w / width : 1
    return (
        <div ref={box} className="relative h-full w-full overflow-hidden bg-white">
            {size && (
                <iframe
                    src={url}
                    title={`${name} demo store`}
                    onLoad={() => setReady(true)}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    className={cn("absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-300", !ready && "opacity-0")}
                    style={{ width, height: size.h / scale, transform: `scale(${scale})` }}
                />
            )}
            {!ready && (
                <p role="status" className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-[14px] text-ink-subtle">
                    <LoaderCircle className="h-6 w-6 animate-spin text-ink motion-reduce:animate-none" aria-hidden />
                    Opening {name}…
                </p>
            )}
        </div>
    )
}
