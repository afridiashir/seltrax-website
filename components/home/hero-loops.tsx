"use client"

import { useEffect, useState } from "react"
import { Check, CheckCheck, Clock, RotateCw, Truck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Photo } from "./ui"

/* Counts up every `ms`. Null until the page is up, and for good when the visitor
   asked for less motion. */
function useStep(ms: number) {
    const [step, setStep] = useState<number | null>(null)

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const start = setTimeout(() => setStep(0), 0)
        const timer = setInterval(() => setStep((s) => (s ?? 0) + 1), ms)
        return () => {
            clearTimeout(start)
            clearInterval(timer)
        }
    }, [ms])

    return step
}

/* Each crop zooms in on the part that still reads at the size of a word. */
const photos = [
    { src: "/photos/shop.jpg", crop: "origin-[47%_36%] scale-[2.1]" },
    { src: "/photos/rail.jpg", crop: "origin-[50%_45%] scale-[1.15]" },
    { src: "/photos/shawl.jpg", crop: "origin-[60%_45%] scale-[1.3]" },
    { src: "/photos/desk.jpg", crop: "origin-[88%_78%] scale-[1.9]" },
    { src: "/photos/parcels.jpg", crop: "origin-[50%_32%] scale-[1.5]" },
]

/* The photo in the headline: what sellers sell, one after another. Stays on the
   first for visitors who asked for less motion. */
export function RotatingPhoto() {
    const step = useStep(2500)
    const current = (step ?? 0) % photos.length
    const previous = step ? (step - 1) % photos.length : -1

    // The new photo fades in over the previous one, so no background shows through.
    return photos.slice(0, step === null ? 1 : undefined).map((p, i) => (
        <span
            key={p.src}
            className={cn(
                "absolute inset-0",
                i === current ? "z-[2] opacity-100 transition-opacity duration-700" : i === previous ? "z-[1]" : "opacity-0",
            )}
        >
            <Photo src={p.src} sizes="220px" priority={i === 0} className={p.crop} />
        </span>
    ))
}

const statuses = [
    { label: "Pending", icon: Clock, tone: "text-[#b45309]" },
    { label: "Confirmed", icon: Check, tone: "text-mark" },
    { label: "Shipped", icon: Truck, tone: "text-[#4f46e5]" },
    { label: "Reattempt", icon: RotateCw, tone: "text-[#c2410c]" },
    { label: "Delivered", icon: CheckCheck, tone: "text-[#15803d]" },
]

/* The order in the headline, on its way to the customer. */
export function OrderStatus() {
    const { label, icon: Icon, tone } = statuses[(useStep(1800) ?? 0) % statuses.length]

    return (
        <span className="flex h-[1.75em] items-center overflow-hidden rounded-[0.5em] border border-line bg-white px-[0.55em]">
            <span key={label} className={cn("flex items-center gap-[0.35em] transition duration-300 ease-out starting:translate-y-[0.7em] starting:opacity-0", tone)}>
                <Icon className="h-[1em] w-[1em]" strokeWidth={3} />
                {label}
            </span>
        </span>
    )
}
