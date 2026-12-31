/* Sellers who said this about Seltrax. `quote` is word for word; the headline,
   facts and features only restate what the quote says. `photo` is a stock
   backdrop for the logo, not a picture of the seller. */
export type Customer = {
    name: string
    store: string
    logo: { src: string; width: number; height: number }
    quote: string
    headline: string
    facts: [string, string][]
    uses: string
    photo: string
    link: { label: string; href: string }
}

export const customers: Customer[] = [
    {
        name: "Ahsan",
        store: "Apna Time Watches",
        logo: { src: "/brands/apna-time.png", width: 219, height: 180 },
        quote: "Watches are high-value COD orders, so every fake order used to hurt. Now the order, the courier booking and the tracking number all sit in one place, and dispatch takes one click instead of a back-and-forth with the courier.",
        headline: "Apna Time dispatches high-value watches in one click.",
        facts: [
            ["One click", "to dispatch an order"],
            ["One place", "for order, booking and tracking"],
        ],
        uses: "Orders, Courier dispatch, Cash on Delivery",
        photo: "/photos/desk.jpg",
        link: { label: "See courier dispatch", href: "/courier-dispatch" },
    },
    {
        name: "Mian Jawed",
        store: "Zarqash Jewelers",
        logo: { src: "/brands/zarqash.png", width: 245, height: 180 },
        quote: "Jewellery needs to look right on a phone, and our store finally does. It loads fast even on mobile data, and we set the whole thing up ourselves without hiring a developer.",
        headline: "Zarqash set up its whole jewellery store without a developer.",
        facts: [
            ["No developer", "needed to set it up"],
            ["Fast", "even on mobile data"],
        ],
        uses: "Designs, Page builder, Mobile-first storefront",
        photo: "/photos/tablet.jpg",
        link: { label: "See mobile-first stores", href: "/mobile-first" },
    },
    {
        name: "Mehroz",
        store: "WristGadgets",
        logo: { src: "/brands/wristgadgets.png", width: 585, height: 180 },
        quote: "We were paying for a platform plus a stack of apps just to run cash on delivery. With Seltrax it's one bill in rupees, and our team each has their own login instead of sharing a password.",
        headline: "WristGadgets swapped a stack of apps for one bill in rupees.",
        facts: [
            ["One bill", "in rupees"],
            ["Own logins", "for the whole team"],
        ],
        uses: "Cash on Delivery, Staff accounts",
        photo: "/photos/things.jpg",
        link: { label: "See pricing", href: "/pricing" },
    },
]
