"use client"

import * as React from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Expand, ImageOff, X, ZoomIn, ZoomOut } from "lucide-react"
import { cn } from "@/lib/utils"

/* Main preview plus up to three smaller ones. Every image opens the lightbox,
   which shows the whole screenshot uncropped. */
export function DesignGallery({ images, name }: { images: string[]; name: string }) {
    const [open, setOpen] = React.useState<number | null>(null)
    const [main, ...rest] = images
    const thumbs = rest.slice(0, 3)
    const hidden = rest.length - thumbs.length

    if (!main) {
        return (
            <div className="grid aspect-video place-items-center rounded-2xl border border-[#E4E6DF] bg-[#F3F4F0] text-[#B5B9AD]">
                <ImageOff className="h-8 w-8" aria-label="No preview available" />
            </div>
        )
    }

    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen(0)}
                aria-label={`Open ${name} preview full screen`}
                className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#E4E6DF] bg-[#F3F4F0] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.45)]"
            >
                {/* Main previews are 1920x1080. Older tall screenshots are cropped from the top. */}
                <Image
                    src={main}
                    alt={`${name} store design`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 740px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#171717]/85 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
                    <Expand className="h-3 w-3" /> {images.length > 1 ? `View all ${images.length} images` : "View full image"}
                </span>
            </button>

            {thumbs.length > 0 && (
                <ul className="mt-3 grid grid-cols-3 gap-3">
                    {thumbs.map((src, i) => (
                        <li key={src}>
                            <button
                                type="button"
                                onClick={() => setOpen(i + 1)}
                                aria-label={`Open ${name} image ${i + 2} of ${images.length}`}
                                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E4E6DF] bg-[#F3F4F0]"
                            >
                                <Image src={src} alt="" fill sizes="(max-width: 1024px) 33vw, 240px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
                                {hidden > 0 && i === thumbs.length - 1 && (
                                    <span className="absolute inset-0 grid place-items-center bg-black/55 text-[16px] font-semibold text-white">+{hidden}</span>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {open !== null && <Lightbox images={images} name={name} start={open} onClose={() => setOpen(null)} />}
        </div>
    )
}

const control = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"

/* A native modal <dialog>: the browser handles Escape, keeps focus inside and
   returns it to the image that was clicked. */
function Lightbox({ images, name, start, onClose }: { images: string[]; name: string; start: number; onClose: () => void }) {
    const dialog = React.useRef<HTMLDialogElement>(null)
    const touchX = React.useRef<number | null>(null)
    const [index, setIndex] = React.useState(start)
    const [zoomed, setZoomed] = React.useState(false)
    const many = images.length > 1

    React.useEffect(() => {
        const el = dialog.current
        if (el && !el.open) el.showModal()
        const previous = document.documentElement.style.overflow
        document.documentElement.style.overflow = "hidden"
        return () => {
            document.documentElement.style.overflow = previous
        }
    }, [])

    const show = (i: number) => {
        setIndex((i + images.length) % images.length)
        setZoomed(false)
    }
    const close = () => dialog.current?.close()

    return (
        <dialog
            ref={dialog}
            aria-label={`${name} images`}
            onClose={onClose}
            onKeyDown={(e) => {
                if (!many) return
                if (e.key === "ArrowRight") show(index + 1)
                if (e.key === "ArrowLeft") show(index - 1)
            }}
            className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0E0F0D] p-0 text-white"
        >
            <div className="flex h-full flex-col">
                <div className="flex items-center gap-2 px-4 py-3">
                    <p className="min-w-0 flex-1 truncate text-[13px] font-medium" aria-live="polite">
                        {name}
                        {many && <span className="ml-2 tabular-nums text-white/60">{index + 1} of {images.length}</span>}
                    </p>
                    <button type="button" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Zoom out" : "Zoom in"} className={control}>
                        {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                    </button>
                    <button type="button" onClick={close} aria-label="Close" className={control}>
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="relative min-h-0 flex-1">
                    <div
                        key={index}
                        className={cn("h-full", zoomed ? "overflow-auto" : "flex items-center justify-center overflow-hidden px-4 sm:px-20")}
                        onClick={(e) => e.target === e.currentTarget && close()}
                        onTouchStart={(e) => {
                            touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null
                        }}
                        onTouchEnd={(e) => {
                            if (touchX.current === null || zoomed || !many) return
                            const moved = e.changedTouches[0].clientX - touchX.current
                            if (Math.abs(moved) > 50) show(index + (moved < 0 ? 1 : -1))
                        }}
                    >
                        {/* width/height only reserve space; the real proportions win once it loads. */}
                        <Image
                            src={images[index]}
                            alt={`${name} store design, image ${index + 1} of ${images.length}`}
                            width={1548}
                            height={2000}
                            sizes="100vw"
                            onClick={() => setZoomed(!zoomed)}
                            style={zoomed ? { width: "max(100%, 900px)", maxWidth: 1548, height: "auto" } : undefined}
                            className={zoomed ? "mx-auto cursor-zoom-out" : "h-auto max-h-full w-auto max-w-full cursor-zoom-in rounded-lg object-contain"}
                        />
                    </div>
                    {many && (
                        <>
                            <button type="button" onClick={() => show(index - 1)} aria-label="Previous image" className={cn(control, "absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 sm:left-5")}>
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button type="button" onClick={() => show(index + 1)} aria-label="Next image" className={cn(control, "absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 sm:right-5")}>
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </>
                    )}
                </div>

                {many ? (
                    <ul className="flex shrink-0 gap-2 overflow-x-auto px-4 py-3 sm:justify-center">
                        {images.map((src, i) => (
                            <li key={src} className="shrink-0">
                                <button
                                    type="button"
                                    onClick={() => show(i)}
                                    aria-label={`Show image ${i + 1}`}
                                    aria-current={i === index ? "true" : undefined}
                                    className={cn("relative block h-14 w-[72px] overflow-hidden rounded-md border-2 transition-opacity", i === index ? "border-white" : "border-transparent opacity-50 hover:opacity-100")}
                                >
                                    <Image src={src} alt="" fill sizes="72px" className="object-cover object-top" />
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="h-4 shrink-0" />
                )}
            </div>
        </dialog>
    )
}
