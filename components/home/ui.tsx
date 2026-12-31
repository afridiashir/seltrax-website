import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Zap, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export { Reveal } from "./reveal"

/* Seltrax brand blue — same value as --primary in globals.css. */
export const ACCENT = "#2B7FFF"

/* Type sizes shared by the homepage and the inner pages. The title follows the
   screen up to 1244px, so the set line breaks still fit. */
export const titleClass = "text-[clamp(26px,8vw,42px)] leading-[1.05] text-ink lg:text-[clamp(42px,4.1vw,51px)]"
export const h2Class = cn("text-center", titleClass)
export const leadClass = "text-[18px] leading-[1.35] text-lead lg:text-[22px]"

/* Vertical room around a homepage section. */
export const sectionClass = "py-14 sm:py-20 lg:py-[117px]"

const buttonBase =
    "inline-flex h-10 items-center justify-center gap-1 whitespace-nowrap rounded-[11px] px-4 text-[14px] font-medium transition-colors lg:h-[33px] lg:px-3.5 lg:text-[13px]"
export const primaryButton = cn(buttonBase, "bg-ink text-white shadow-button hover:bg-black")
export const secondaryButton = cn(buttonBase, "border border-line bg-white text-ink shadow-key hover:bg-surface")

export function ButtonLink({
    href,
    light,
    arrow = true,
    external,
    className,
    children,
}: {
    href: string
    light?: boolean
    arrow?: boolean
    external?: boolean
    className?: string
    children: ReactNode
}) {
    return (
        <Link
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className={cn(light ? secondaryButton : primaryButton, className)}
        >
            {children}
            {arrow && <ChevronRight className="-mr-1 h-3.5 w-3.5 opacity-70" strokeWidth={2.5} aria-hidden />}
        </Link>
    )
}

/* Small bordered label above a heading. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <span className={cn("inline-flex h-[30px] items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-[13px] font-medium", className)}>
            {children}
        </span>
    )
}

/* The same label, centred, as the inner pages use it. */
export function SectionBadge({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
    return (
        <p className="mb-5 flex justify-center">
            <Badge>
                {Icon && <Icon className="h-3.5 w-3.5 text-ink-subtle" />}
                {children}
            </Badge>
        </p>
    )
}

/* Heading style for text outside h1–h3, such as large figures. */
export function Display({ children, className }: { children: ReactNode; className?: string }) {
    return <span className={cn("font-heading", className)}>{children}</span>
}

/* Hero background of the inner pages: a faint dot grid that fades into the page. */
export function HeroBackdrop() {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
            style={{ backgroundImage: "radial-gradient(#d9dce1 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
    )
}

/* Centered content column: 1178px of content on desktop. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
    return <div className={cn("mx-auto w-full max-w-[1242px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>
}

/* A photo that fills its (relative) parent, with a faint print texture. The 4px
   tile lands on whole pixels at every common screen scale, so it never shows as
   a grid. `wash` fades the photo back so a window can sit on top. */
export function Photo({ src, sizes, wash, priority, className }: { src: string; sizes: string; wash?: boolean; priority?: boolean; className?: string }) {
    return (
        <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <Image src={src} alt="" fill sizes={sizes} priority={priority} className={cn("object-cover", wash && "grayscale-[0.6]", className)} />
            {wash && <span className="absolute inset-0 bg-[#d6d7d2]/70" />}
            <span className="absolute inset-0 bg-[repeating-conic-gradient(rgba(0,0,0,0.045)_0_25%,rgba(255,255,255,0.025)_0_50%)] [background-size:4px_4px]" />
        </span>
    )
}

export function Logo({ className }: { className?: string }) {
    return (
        <span className={cn("inline-flex items-center gap-1 font-heading text-[22px] leading-none lg:text-[25px]", className)}>
            <Zap className="h-[0.92em] w-[0.92em]" color={ACCENT} fill={ACCENT} aria-hidden />
            Seltrax
        </span>
    )
}

/* Round SVG flag — emoji flags don't render on Windows. */
export function Flag({ code, size = 14, className }: { code: "pk"; size?: number; className?: string }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={cn("inline-block shrink-0 rounded-full ring-1 ring-line", className)} aria-hidden>
            <clipPath id={`flag-${code}`}>
                <circle cx="12" cy="12" r="12" />
            </clipPath>
            <g clipPath={`url(#flag-${code})`}>
                <rect width="24" height="24" fill="#01411C" />
                <rect width="6" height="24" fill="#fff" />
                <circle cx="15" cy="12" r="5" fill="#fff" />
                <circle cx="16.6" cy="11" r="4.4" fill="#01411C" />
                <circle cx="19.2" cy="8.4" r="1.1" fill="#fff" />
            </g>
        </svg>
    )
}

/* Photo avatar — files live in public/landing/avatars (160px face crops). */
export function Face({ src, size = 20, alt = "", className }: { src: string; size?: number; alt?: string; className?: string }) {
    return (
        <Image
            src={src}
            alt={alt}
            width={size}
            height={size}
            className={cn("inline-block rounded-full object-cover ring-2 ring-white", className)}
            style={{ width: size, height: size }}
        />
    )
}

export const shadow = "shadow-card"
