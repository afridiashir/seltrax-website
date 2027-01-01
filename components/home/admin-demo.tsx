"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import type { Range } from "./demo-data"

/* Pictures of the real admin that answer to clicks. Each size has its own set,
   with the place of every working button in percent of the picture. */
type Spot = Range | "home" | "orders" | "menu" | "row" | "back" | "confirm"
type Box = [x: number, y: number, width: number, height: number]
export type AdminPage = Range | "menu" | "orders" | "order"

const spotLabel: Record<Spot, string> = {
    today: "Today",
    "7d": "Last 7 days",
    "30d": "Last 30 days",
    "90d": "Last 90 days",
    home: "Home",
    orders: "Orders",
    menu: "Open the menu",
    row: "Open order #1042 from Hina Raza",
    back: "Back to orders",
    confirm: "Confirm Order",
}

const sets: { name: string; width: number; height: number; show: string; frame: string; sizes: string; spots: Partial<Record<Spot, Box>>; menu?: Partial<Record<Spot, Box>> }[] = [
    {
        name: "phone",
        width: 800,
        height: 1240,
        show: "sm:hidden",
        frame: "w-[max(100%,330px)]",
        sizes: "400px",
        spots: {
            menu: [39.67, 2.1, 7, 4.52],
            today: [4.75, 24.52, 13.7, 4.52],
            "7d": [18.95, 24.52, 21.1, 4.52],
            "30d": [40.55, 24.52, 23.2, 4.52],
            "90d": [64.2, 24.52, 23.2, 4.52],
            row: [4.25, 66.61, 91.5, 9.19],
            back: [4, 13.71, 14.98, 3.15],
            confirm: [4, 28.15, 33.06, 5.16],
        },
        menu: { home: [2, 1.94, 67.75, 5.16], orders: [2, 7.42, 67.75, 5.16] },
    },
    {
        name: "tablet",
        width: 1350,
        height: 1115,
        show: "max-sm:hidden xl:hidden",
        frame: "w-[max(100%,620px)]",
        sizes: "950px",
        spots: {
            home: [0.89, 9.02, 26.59, 4.31],
            orders: [0.89, 13.59, 26.59, 4.31],
            today: [35.85, 20.41, 6.1, 3.77],
            "7d": [42.2, 20.41, 9.4, 3.77],
            "30d": [51.79, 20.41, 10.3, 3.77],
            "90d": [62.3, 20.41, 10.3, 3.77],
            row: [32.07, 53.48, 64.4, 7.63],
            back: [35.56, 11.44, 6.66, 2.62],
            confirm: [73.16, 17.56, 14.69, 4.31],
        },
    },
    {
        name: "desktop",
        width: 2100,
        height: 1074,
        show: "max-xl:hidden",
        frame: "w-full",
        sizes: "950px",
        spots: {
            home: [0.57, 9.36, 17.1, 4.47],
            orders: [0.57, 14.11, 17.1, 4.47],
            today: [63.22, 14.85, 3.9, 3.91],
            "7d": [67.27, 14.85, 6.05, 3.91],
            "30d": [73.47, 14.85, 6.6, 3.91],
            "90d": [80.2, 14.85, 6.6, 3.91],
            row: [20.62, 50.47, 77.05, 7.91],
            back: [25.14, 11.87, 4.28, 2.72],
            confirm: [80.46, 18.23, 9.45, 4.47],
        },
    },
]

const periods: Spot[] = ["today", "7d", "30d", "90d"]

export function AdminDemo({ page, onPage, confirmed, onConfirm }: { page: AdminPage; onPage: (page: AdminPage) => void; confirmed: boolean; onConfirm: () => void }) {
    // A click beside the buttons shows where they are.
    const [missed, setMissed] = useState(0)
    const state = confirmed ? "confirmed" : "pending"
    const shown = page === "orders" ? `orders-${state}` : page === "order" ? `order-${state}` : page === "menu" ? "menu" : `home-${page}`

    const go = (spot: Spot) => {
        setMissed(0)
        if (spot === "confirm") onConfirm()
        else if (spot === "row") onPage("order")
        else if (spot === "back") onPage("orders")
        else onPage(spot === "home" ? "7d" : spot)
    }

    return (
        <div className="relative h-full overflow-hidden bg-[#f2f3f6]">
            {sets.map(({ name, width, height, show, frame, sizes, spots, menu }) => {
                const files = ["home-today", "home-7d", "home-30d", "home-90d", "orders-pending", "orders-confirmed", "order-pending", "order-confirmed", ...(menu ? ["menu"] : [])]
                const file = files.includes(shown) ? shown : "home-7d"
                const here: Spot[] = page === "orders" ? ["row"] : page === "order" ? (confirmed ? ["back"] : ["back", "confirm"]) : periods
                const live = file === "menu" ? menu! : Object.fromEntries((["home", "orders", "menu", ...here] as Spot[]).filter((s) => spots[s]).map((s) => [s, spots[s]]))
                const next: Spot = page === "orders" ? "row" : page === "order" ? "confirm" : menu && file !== "menu" ? "menu" : "orders"

                return (
                    <div key={name} className={cn("relative", show, frame)} style={{ aspectRatio: `${width} / ${height}` }} onClick={() => setMissed((n) => n + 1)}>
                        {files.map((f) => (
                            <Image
                                key={f}
                                src={`/screens/demo/${name}-${f}.webp`}
                                alt={f === file ? "The Seltrax dashboard with a sample store" : ""}
                                fill
                                sizes={sizes}
                                className={cn(f !== file && "invisible")}
                            />
                        ))}
                        {(Object.entries(live) as [Spot, Box][]).map(([spot, [x, y, w, h]]) => (
                            <button
                                key={spot}
                                type="button"
                                aria-label={spotLabel[spot]}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    go(spot)
                                }}
                                className="absolute rounded-[6px] transition-colors hover:bg-[#5851ea]/[0.07]"
                                style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                            >
                                {spot === next && !confirmed && <span className="demo-next" />}
                                {missed > 0 && <span key={missed} className="demo-flash" />}
                            </button>
                        ))}
                    </div>
                )
            })}
        </div>
    )
}
