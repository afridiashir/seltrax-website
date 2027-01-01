/* The sample shop behind the clickable demo. The pictures in public/screens/demo
   show the same figures; change both together. */

export const ranges = {
    today: { label: "Today", sales: 68000, aov: "Rs 2.7K", sessions: "1.3K", conversion: "1.9%", up: [12.6, 2.1, 7.4, 4.8], points: series(["12 AM", "2 AM", "4 AM", "6 AM", "8 AM", "10 AM"], [5200, 1800, 0, 6400, 21900, 32700]) },
    "7d": { label: "7 days", sales: 420450, aov: "Rs 2.8K", sessions: "7.9K", conversion: "1.9%", up: [18.4, 3.2, 9.1, 6.3], points: series(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], [48200, 53900, 51400, 60750, 66300, 71900, 68000]) },
    "30d": { label: "30 days", sales: 1684300, aov: "Rs 2.8K", sessions: "31.5K", conversion: "1.9%", up: [22.7, 4, 14.2, 7.5], points: wave(30, 1, 1684300) },
    "90d": { label: "90 days", sales: 4512800, aov: "Rs 2.7K", sessions: "86.9K", conversion: "1.9%", up: [31.5, 5.6, 20.8, 8.9], points: wave(13, 7, 4512800) },
}
export type Range = keyof typeof ranges
export const rangeKeys = Object.keys(ranges) as Range[]

type Point = { label: string; total: number }

function series(labels: string[], totals: number[]): Point[] {
    return labels.map((label, i) => ({ label, total: totals[i] }))
}

/* `count` points, `step` days apart, ending on 12 December and adding up to `sum`. */
function wave(count: number, step: number, sum: number): Point[] {
    const at = (i: number) => 100 + i * 1.6 + 14 * Math.sin(i * 0.9) + 9 * Math.sin(i * 2.1)
    const raw = Array.from({ length: count }, (_, i) => at(step > 1 ? i * 2 : i))
    const whole = raw.reduce((a, b) => a + b, 0)
    const totals = raw.map((v) => Math.round(((v / whole) * sum) / 50) * 50)
    totals[count - 1] += sum - totals.reduce((a, b) => a + b, 0)
    return totals.map((total, i) => {
        const day = new Date(Date.UTC(2026, 11, 12 - (count - 1 - i) * step))
        return { label: day.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }), total }
    })
}

export type Status = "Pending" | "Confirmed" | "Shipped" | "Delivered"
export const statusColor: Record<Status, string> = { Pending: "#F59E0B", Confirmed: "#3B82F6", Shipped: "#06B6D4", Delivered: "#10B981" }

/* #1042 is the order the visitor follows; its status comes from the demo. */
export const otherOrders: { no: string; name: string; date: string; total: string; status: Status }[] = [
    { no: "#1041", name: "Usman Tariq", date: "Dec 12, 2026", total: "Rs 4,450", status: "Pending" },
    { no: "#1040", name: "Sana Malik", date: "Dec 11, 2026", total: "Rs 1,990", status: "Shipped" },
    { no: "#1039", name: "Bilal Ahmed", date: "Dec 11, 2026", total: "Rs 6,200", status: "Shipped" },
    { no: "#1038", name: "Ayesha Khan", date: "Dec 10, 2026", total: "Rs 3,350", status: "Delivered" },
    { no: "#1037", name: "Hamza Iqbal", date: "Dec 10, 2026", total: "Rs 2,750", status: "Delivered" },
    { no: "#1036", name: "Zoya Shah", date: "Dec 9, 2026", total: "Rs 5,100", status: "Delivered" },
]

export const kurtas = [
    { tone: "indigo", name: "Embroidered kurta", price: "Rs 4,450", stock: 18 },
    { tone: "rose", name: "Rose lawn kurta", price: "Rs 3,850", stock: 24 },
    { tone: "sage", name: "Sage cotton kurta", price: "Rs 3,200", stock: 9 },
    { tone: "maroon", name: "Maroon festive kurta", price: "Rs 6,400", stock: 6 },
] as const
