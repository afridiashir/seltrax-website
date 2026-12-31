"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { Pause, Play } from "lucide-react"
import { BrowserWindow } from "./browser-window"

/* A recording of the real admin (admin.seltrax.com) with sample data: an order
   is confirmed, booked with TCS and shipped. Phones get their own take, made at
   phone width, because the 1920×1080 one is too small to read there. */
const PHONE = "(max-width: 639px)"

export function AdminVideo({ className }: { className?: string }) {
    const video = useRef<HTMLVideoElement>(null)
    const visible = useInView(video, { amount: 0.3 })
    const [playing, setPlaying] = useState(false)
    // Null until the visitor presses the button; then their choice wins.
    const [choice, setChoice] = useState<boolean | null>(null)

    // Nothing is downloaded until it plays; the still underneath shows meanwhile.
    useEffect(() => {
        const el = video.current
        if (!el) return
        const wanted = choice ?? !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!visible || !wanted) return el.pause()
        el.play().catch(() => {}) // refused, e.g. in low power mode: the still and the button stay
    }, [visible, choice])

    return (
        <>
            <BrowserWindow title="Orders - Seltrax" address="admin.seltrax.com/orders" className={className}>
                <div className="relative aspect-[4/5] sm:aspect-video">
                    <picture>
                        <source media={PHONE} srcSet="/videos/admin-phone.webp" />
                        <img src="/videos/admin-wide.webp" alt="" className="absolute inset-0 h-full w-full" />
                    </picture>
                    <video
                        ref={video}
                        muted
                        loop
                        playsInline
                        preload="none"
                        disablePictureInPicture
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        aria-label="Screen recording of the Seltrax admin: an order is confirmed, booked with TCS and marked as shipped."
                        className="absolute inset-0 h-full w-full"
                    >
                        <source media={PHONE} src="/videos/admin-phone.mp4" type="video/mp4" />
                        <source src="/videos/admin-wide.mp4" type="video/mp4" />
                    </video>
                </div>
            </BrowserWindow>
            <button
                type="button"
                onClick={() => setChoice(!playing)}
                aria-label={playing ? "Pause the dashboard video" : "Play the dashboard video"}
                className="absolute bottom-1 left-2 grid h-9 w-9 place-items-center rounded-[6px] text-ink transition-colors hover:bg-black/[0.06]"
            >
                {playing ? <Pause className="h-3.5 w-3.5" fill="currentColor" /> : <Play className="h-3.5 w-3.5" fill="currentColor" />}
            </button>
        </>
    )
}
