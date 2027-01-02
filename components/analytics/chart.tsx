import { cn } from "@/lib/utils"

/* The dashboard's own accent. */
export const ADMIN = "#5851ea"
export const rs = (n: number) => `${n < 0 ? "−" : ""}Rs ${Math.abs(Math.round(n)).toLocaleString("en-PK")}`

/* Steady made-up daily figures: the same on the server and in the browser. */
export function series(points: number, seed: number, trend = 0.5) {
    return Array.from({ length: points }, (_, i) => {
        const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453
        return Number((0.45 + (x - Math.floor(x)) * 0.55 + (i / points) * trend).toFixed(3))
    })
}

export const spot = (values: number[], i: number) => {
    const top = Math.max(...values) * 1.08
    return { x: (i / (values.length - 1)) * 100, y: 100 - (values[i] / top) * 92 }
}

/* A line chart that fills its parent. */
export function Line({ values, color = ADMIN, className }: { values: number[]; color?: string; className?: string }) {
    const pts = values.map((_, i) => spot(values, i))
    const line = pts.reduce((d, p, i) => {
        if (i === 0) return `M${p.x.toFixed(2)} ${p.y.toFixed(2)}`
        const q = pts[i - 1]
        const mid = ((p.x + q.x) / 2).toFixed(2)
        return `${d}C${mid} ${q.y.toFixed(2)} ${mid} ${p.y.toFixed(2)} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
    }, "")
    return (
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className={cn("absolute inset-0 h-full w-full overflow-visible", className)}>
            {[8, 38, 69, 100].map((y) => (
                <path key={y} d={`M0 ${y}H100`} stroke="#eceef1" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={`${line}V100H0Z`} fill={color} opacity="0.07" />
            <path d={line} stroke={color} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
    )
}
