/* Sellers who said this about Seltrax. `quote` is word for word. */
export type Customer = {
    name: string
    store: string
    logo: { src: string; width: number; height: number }
    quote: string
}

export const customers: Customer[] = [
    {
        name: "Ahsan",
        store: "Apna Time Watches",
        logo: { src: "/brands/apna-time.png", width: 219, height: 180 },
        quote: "Watches are high-value COD orders, so every fake order used to hurt. Now the order, the courier booking and the tracking number all sit in one place, and dispatch takes one click instead of a back-and-forth with the courier.",
    },
    {
        name: "Mian Jawed",
        store: "Zarqash Jewelers",
        logo: { src: "/brands/zarqash.png", width: 245, height: 180 },
        quote: "Jewellery needs to look right on a phone, and our store finally does. It loads fast even on mobile data, and we set the whole thing up ourselves without hiring a developer.",
    },
    {
        name: "Mehroz",
        store: "WristGadgets",
        logo: { src: "/brands/wristgadgets.png", width: 585, height: 180 },
        quote: "We were paying for a platform plus a stack of apps just to run cash on delivery. With Seltrax it's one bill in rupees, and our team each has their own login instead of sharing a password.",
    },
]
