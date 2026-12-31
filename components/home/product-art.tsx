import { useId } from "react"
import { cn } from "@/lib/utils"

/* Drawn products for the sample shop, so the homepage never borrows a real
   seller's photos. Gradient ids are per instance: the same drawing appears many
   times on the page. */

const channel = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)
/* `t` of the way from one colour to another. */
const mix = (from: string, to: string, t: number) =>
    `#${[0, 1, 2]
        .map((i) =>
            Math.round(channel(from, i) + (channel(to, i) - channel(from, i)) * t)
                .toString(16)
                .padStart(2, "0"),
        )
        .join("")}`
const dark = (hex: string, t: number) => mix(hex, "#101010", t)
const light = (hex: string, t: number) => mix(hex, "#ffffff", t)

/* Fabric, embroidery. */
const kurtas = {
    rose: ["#D08C98", "#FFF3EC"],
    indigo: ["#3D5180", "#EBDCAF"],
    sage: ["#86A189", "#F7F1E3"],
    teal: ["#3F8B8C", "#F4EFD9"],
    maroon: ["#84344A", "#EACD92"],
}

export function KurtaArt({ tone, className }: { tone: keyof typeof kurtas; className?: string }) {
    const id = useId()
    const [fabric, thread] = kurtas[tone]
    const trim = dark(fabric, 0.32)
    return (
        <svg viewBox="0 0 240 240" className={cn("block", className)} aria-hidden>
            <defs>
                <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor={light(fabric, 0.18)} />
                    <stop offset=".55" stopColor={fabric} />
                    <stop offset="1" stopColor={dark(fabric, 0.17)} />
                </linearGradient>
                <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={dark(fabric, 0.05)} />
                    <stop offset="1" stopColor={dark(fabric, 0.22)} />
                </linearGradient>
                <pattern id={`${id}c`} width="12" height="16" patternUnits="userSpaceOnUse" x="114">
                    <path d="M6 1.5 9.4 8 6 14.5 2.6 8Z" fill="none" stroke={thread} strokeWidth="1.1" />
                    <circle cx="6" cy="8" r="1.3" fill={thread} />
                </pattern>
                <pattern id={`${id}d`} width="14" height="20" patternUnits="userSpaceOnUse" y="186">
                    <path d="M7 3c2.4 2.4 2.4 5 0 7.4C4.6 8 4.6 5.4 7 3Z" fill={thread} />
                    <path d="M1.5 9.5c2.6-.6 4.4.4 5.5 2.9 1.1-2.5 2.9-3.5 5.5-2.9" fill="none" stroke={thread} strokeWidth="1.1" />
                    <circle cx="0" cy="4" r="1.1" fill={thread} />
                    <circle cx="14" cy="4" r="1.1" fill={thread} />
                    <path d="M0 15.5h14" stroke={thread} />
                </pattern>
            </defs>
            <path d="M120 34v-6c0-3 8-4 8-10a8 8 0 0 0-15-4" fill="none" stroke="#A9A9A4" strokeWidth="3" strokeLinecap="round" />
            <path d="M72 60 120 33l48 27" fill="none" stroke="#C9A77C" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* Sleeves, body, back of the neck */}
            <path d="M83 49C72 53 65 61 61 72L37 141c-.8 2.3.3 4.3 2.4 5.1l17.8 6.5c2.2.8 4.3-.2 5.2-2.3L84 100Z" fill={`url(#${id}b)`} />
            <path d="M157 49c11 4 18 12 22 23l24 69c.8 2.3-.3 4.3-2.4 5.1l-17.8 6.5c-2.2.8-4.3-.2-5.2-2.3L156 100Z" fill={`url(#${id}b)`} />
            <path d="M99 43.5C104 54 112 60 120 60s16-6 21-16.5l16 5.5c6 2 9 7 8.5 13L163 100l13 107c.3 2.6-1.2 4.5-3.8 4.9-35 5.2-69.4 5.2-104.4 0-2.6-.4-4.1-2.3-3.8-4.9L77 100l-2.5-38c-.5-6 2.5-11 8.5-13Z" fill={`url(#${id}a)`} />
            <path d="M99 43.5c6.5-4 35.5-4 42 0C136 54 128 60 120 60s-16-6-21-16.5Z" fill={trim} />
            <g fill="none" stroke={dark(fabric, 0.42)} strokeOpacity=".28" strokeWidth="1.6" strokeLinecap="round">
                <path d="M92 112c-2 30-7 58-12 80M148 112c2 30 7 58 12 80M103 140c-1 20-3 36-6 48M137 140c1 20 3 36 6 48M79 101c3-4 5-9 6-15M161 101c-3-4-5-9-6-15" />
            </g>
            {/* Embroidered hem, placket, neckline and cuffs */}
            {[trim, `url(#${id}d)`].map((fill, i) => (
                <path key={fill} d="M66.2 187.5c36 5 71.6 5 107.6 0L176 207c.3 2.6-1.2 4.5-3.8 4.9-35 5.2-69.4 5.2-104.4 0-2.6-.4-4.1-2.3-3.8-4.9Z" fill={fill} opacity={i ? 1 : 0.55} />
            ))}
            {[trim, `url(#${id}c)`].map((fill, i) => (
                <path key={fill} d="M113 58.5c4.6 2 9.4 2 14 0V118l-7 7-7-7Z" fill={fill} opacity={i ? 1 : 0.6} />
            ))}
            <path d="M97.5 44.5C103 56.5 111 62.5 120 62.5s17-6 22.5-18" fill="none" stroke={thread} strokeWidth="2.4" strokeLinecap="round" />
            <g stroke={thread}>
                <path d="m43.5 128.5 24 8.8M196.5 128.5l-24 8.8" strokeWidth="2" />
                <path d="m40.8 136 23.6 8.7M199.2 136l-23.6 8.7" strokeWidth="5" strokeDasharray="1.5 4" />
            </g>
        </svg>
    )
}

/* A gold watch on a black strap. */
export function WatchArt({ className }: { className?: string }) {
    const id = useId()
    const strap = "#2E2E33"
    const metal = `url(#${id}b)`
    const edge = "#A27B34"
    const ink = "#23272D"
    return (
        <svg viewBox="0 0 240 240" className={cn("block", className)} aria-hidden>
            <defs>
                <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor={dark(strap, 0.2)} />
                    <stop offset=".5" stopColor={light(strap, 0.08)} />
                    <stop offset="1" stopColor={dark(strap, 0.2)} />
                </linearGradient>
                <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FBEFD2" />
                    <stop offset=".45" stopColor="#D2AC62" />
                    <stop offset=".6" stopColor="#F3DDA6" />
                    <stop offset="1" stopColor={edge} />
                </linearGradient>
                <radialGradient id={`${id}c`} cx=".4" cy=".32" r=".8">
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="1" stopColor="#F1F1F1" />
                </radialGradient>
            </defs>
            <path d="M95-20h50l5 92H90ZM90 180h60l-5 80H95Z" fill={`url(#${id}a)`} />
            <path d="M101.5-20 97 52M138.5-20 143 52M97 188l4.5 72M143 188l-4.5 72" stroke="#C6A664" strokeWidth="1.6" strokeDasharray="4.5 3.5" fill="none" />
            <g fill={dark(strap, 0.45)}>
                <circle cx="120" cy="206" r="2.6" />
                <circle cx="120" cy="220" r="2.6" />
                <circle cx="120" cy="234" r="2.6" />
            </g>
            <path d="M84 72 88 50c.5-3 3-5 6-5h52c3 0 5.5 2 6 5l4 22M84 168l4 22c.5 3 3 5 6 5h52c3 0 5.5-2 6-5l4-22" fill={metal} stroke={edge} strokeWidth=".8" />
            <rect x="184" y="112" width="13" height="16" rx="3" fill={metal} stroke={edge} strokeWidth=".8" />
            <path d="M187 115h8M187 118.5h8M187 122h8M187 125.5h8" stroke={edge} strokeWidth=".8" />
            <circle cx="120" cy="120" r="66" fill={metal} stroke={edge} strokeWidth=".8" />
            <circle cx="120" cy="120" r="57" fill={dark(edge, 0.12)} />
            <circle cx="120" cy="120" r="55.5" fill={`url(#${id}c)`} />
            <circle cx="120" cy="120" r="50" fill="none" stroke="#9AA0A6" strokeWidth="3.5" strokeDasharray=".9 4.336" strokeDashoffset=".45" />
            <path
                d="M120 71.5v10M120 158.5v10M71.5 120h10M144.25 78l-3.5 6M162 95.75l-6 3.5M162 144.25l-6-3.5M144.25 162l-3.5-6M95.75 162l3.5-6M78 144.25l6-3.5M78 95.75l6 3.5M95.75 78l3.5 6"
                stroke={ink}
                strokeWidth="3.4"
                strokeLinecap="round"
            />
            <rect x="152" y="114" width="15" height="12" rx="1.5" fill="#fff" stroke="#B4B8BD" />
            <text x="159.5" y="123.3" fontSize="9" fontWeight="600" textAnchor="middle" fill="#23272D">31</text>
            <path d="M120 120 92.5 104" stroke={ink} strokeWidth="5.5" strokeLinecap="round" />
            <path d="m120 120 27-33" stroke={ink} strokeWidth="3.8" strokeLinecap="round" />
            <path
                d="M120 134V72"
                stroke="#C4512D"
                strokeWidth="1.5"
                strokeLinecap="round"
                style={{ transformOrigin: "120px 120px", transform: "rotate(148deg)" }}
            />
            <circle cx="120" cy="120" r="4.8" fill={ink} />
            <circle cx="120" cy="120" r="1.8" fill="#C4512D" />
            <path d="M78 92a50 50 0 0 1 40-24" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".7" />
        </svg>
    )
}
