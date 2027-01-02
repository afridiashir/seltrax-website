import { Fragment } from "react"
import { cn } from "@/lib/utils"

/* Lines between one card and a stack of `count` equal rows, with a pulse running
   along them. `rows` is the side the stack is on; the pulse runs from the rows
   to the card, or the other way with `out`. `picked` draws one row's line in ink. */
export function Wires({ count, rows, out, picked, className }: { count: number; rows: "left" | "right"; out?: boolean; picked?: number; className?: string }) {
    const mid = count * 50
    const [start, end] = rows === "left" ? [0, 100] : [100, 0]
    const path = (i: number) => {
        const y = i * 100 + 50
        const [near, far] = rows === "left" ? [60, 40] : [40, 60]
        return out ? `M${end} ${mid}C${far} ${mid} ${near} ${y} ${start} ${y}` : `M${start} ${y}C${near} ${y} ${far} ${mid} ${end} ${mid}`
    }
    return (
        <svg aria-hidden viewBox={`0 0 100 ${count * 100}`} preserveAspectRatio="none" fill="none" className={cn("hidden h-full w-full lg:block", className)}>
            {Array.from({ length: count }, (_, i) => (
                <Fragment key={i}>
                    <path d={path(i)} stroke="#cfd2d8" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
                    <path d={path(i)} className="wire-pulse" style={{ animationDelay: `${out ? 0 : i * 0.55 + (rows === "right" ? 0.28 : 0)}s` }} stroke="#242424" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </Fragment>
            ))}
            {picked !== undefined && picked >= 0 && <path d={path(picked)} stroke="#242424" strokeWidth="2" vectorEffect="non-scaling-stroke" />}
        </svg>
    )
}
