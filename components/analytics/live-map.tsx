import { cn } from "@/lib/utils"

/* The mobile app's Live View map: Pakistan as a field of dots. The outline, the
   spacing and the note under it match apps/mobile/src/screens/analytics/LiveMap.tsx
   in the product repo; keep them in step. [longitude, latitude] */
const OUTLINE = [
    [74.6, 37.1], [75.4, 37.0], [76.2, 36.5], [77.0, 35.9], [77.8, 35.5],
    [78.3, 34.7], [79.4, 34.3], [79.0, 33.3], [78.8, 32.6], [78.3, 32.5], [77.7, 32.9], [76.8, 33.1], [75.9, 32.6],
    [75.6, 32.3], [75.3, 32.2],
    [74.6, 31.4], [74.6, 31.0], [73.9, 30.4], [73.4, 29.9], [72.9, 29.0], [72.2, 28.3],
    [71.0, 27.9], [70.5, 27.6], [70.0, 27.0], [70.2, 26.4], [70.1, 25.7], [70.7, 25.3], [71.1, 24.4], [70.0, 24.2],
    [68.8, 23.7], [67.5, 23.9], [67.0, 24.8], [66.6, 25.4], [65.6, 25.3], [64.5, 25.2], [63.5, 25.2], [62.3, 25.1],
    [61.6, 25.1], [61.8, 26.2], [62.8, 26.6], [63.3, 27.2], [62.8, 27.4], [62.7, 28.3], [61.6, 28.8], [60.9, 29.4],
    [61.6, 29.6], [62.5, 29.4], [64.0, 29.5], [66.3, 29.9], [66.4, 30.9], [67.8, 31.4], [68.8, 31.6], [69.3, 31.9],
    [69.6, 33.0], [70.1, 33.9], [71.1, 34.1], [71.2, 34.8], [71.6, 35.3], [71.6, 36.0], [72.5, 36.8], [73.7, 36.9],
]
const LNG = 60.6
const LAT = 37.3
const STRETCH = 1.16
const STEP = 0.52
const SCALE = 20
const WIDTH = (79.7 - LNG) * SCALE
const HEIGHT = (LAT - 23.4) * STRETCH * SCALE

const place = (lng: number, lat: number) => [Number(((lng - LNG) * SCALE).toFixed(1)), Number(((LAT - lat) * STRETCH * SCALE).toFixed(1))]

const inside = (x: number, y: number) =>
    OUTLINE.reduce((hit, [xi, yi], i) => {
        const [xj, yj] = OUTLINE[(i || OUTLINE.length) - 1]
        return yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !hit : hit
    }, false)

/* All the dots as one path, so the map is a single element. */
const DOTS = (() => {
    let d = ""
    for (let lat = 23.4; lat <= LAT; lat += STEP / STRETCH) for (let lng = LNG; lng <= 79.7; lng += STEP) if (inside(lng, lat)) d += `M${place(lng, lat).join(" ")}h0`
    return d
})()

const cities: [string, number, number, number][] = [
    ["Karachi", 67.01, 24.86, 8],
    ["Multan", 71.47, 30.2, 5],
    ["Islamabad", 73.05, 33.69, 6],
    ["Peshawar", 71.58, 34.01, 4],
    ["Quetta", 66.98, 30.18, 4],
]
const LAHORE = place(74.34, 31.55)

export function LiveMap({ className }: { className?: string }) {
    return (
        <svg viewBox={`-6 -6 ${WIDTH + 12} ${HEIGHT + 12}`} className={cn("h-full w-auto max-w-full", className)} role="img" aria-label="Map of Pakistan with shoppers in six cities. One has just arrived from Lahore.">
            <path d={DOTS} stroke="#d3d6dc" strokeWidth="5" strokeLinecap="round" />
            {cities.map(([name, lng, lat, r]) => {
                const [x, y] = place(lng, lat)
                return (
                    <g key={name}>
                        <circle cx={x} cy={y} r={r * 2.2} fill="#2B7FFF" opacity="0.18" />
                        <circle cx={x} cy={y} r={r} fill="#2B7FFF" stroke="#fff" strokeWidth="1.5" />
                    </g>
                )
            })}
            <circle cx={LAHORE[0]} cy={LAHORE[1]} r="9" fill="#0F9D58" opacity="0.5" className="map-burst" />
            <circle cx={LAHORE[0]} cy={LAHORE[1]} r="8" fill="#0F9D58" stroke="#fff" strokeWidth="2" />
        </svg>
    )
}
