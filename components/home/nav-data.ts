import {
    ArrowLeftRight,
    BarChart3,
    Banknote,
    Building2,
    CalendarCheck,
    Gauge,
    LayoutTemplate,
    LifeBuoy,
    LogIn,
    Newspaper,
    Package,
    Palette,
    PlugZap,
    Rocket,
    Scale,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Trophy,
    Truck,
    Undo2,
    Users,
    Activity,
    type LucideIcon,
} from "lucide-react"
import { LOGIN_URL, REGISTER_URL } from "@/lib/config"

export const DEMO_URL = "https://calendar.app.google/gBGzD46JoktRZFa78"

export type NavLink = { title: string; desc: string; href: string; icon: LucideIcon; external?: boolean }
export type NavGroup = { label: string; blurb: string; links: NavLink[] }
/* A card in the first menu: `large` or small, with a drawing (`art`) or a photo with a `phone` in front. */
export type NavCard = NavLink & { art?: "orders" | "ai" | "cart" | "profit"; large?: boolean; image?: string; phone?: string; isNew?: boolean }
export type NavItem =
    | { label: string; kind: "cards"; cards: NavCard[]; news: { title: string; href: string } }
    | { label: string; kind: "mega"; groups: NavGroup[]; cta: { title: string; desc: string; href: string; label: string } }
    | { label: string; kind: "link"; href: string }

/* Links point at sections that exist on the page (or the real app URLs). */
export const NAV: NavItem[] = [
    {
        label: "Why Seltrax",
        kind: "cards",
        cards: [
            { title: "Cash on delivery", desc: "Confirm the order, book the courier and see what's left to collect.", href: "/cash-on-delivery", icon: Banknote, art: "orders", large: true },
            { title: "Run your store with AI", desc: "Ask Claude to change a page, a price or a menu.", href: "/ai", icon: Sparkles, art: "ai", large: true, isNew: true },
            { title: "Win back lost orders", desc: "Send the cart to people who left at checkout.", href: "/win-back", icon: Undo2, art: "cart", isNew: true },
            { title: "Your real profit", desc: "What's left on every order after costs.", href: "/analytics", icon: BarChart3, art: "profit" },
            { title: "Mobile app", desc: "Your orders and sales on your Android phone.", href: "/mobile-app", icon: Smartphone, image: "/photos/lake.jpg", phone: "/screens/app-home.webp" },
        ],
        news: { title: "Pick a ready-made design for what you sell", href: "/designs" },
    },
    {
        label: "Product",
        kind: "mega",
        groups: [
            {
                label: "Storefront",
                blurb: "Themes, speed and a store that works on every screen.",
                links: [
                    { title: "Designs", desc: "Ready-made store designs by category — watches, fragrances, clothing and more.", href: "/designs", icon: Palette },
                    { title: "Mobile-first storefronts", desc: "80% of online buyers shop on a phone. Your store is made for it.", href: "/mobile-first", icon: Smartphone },
                    { title: "Page speed", desc: "One JSON-rendered theme, zero plugins — about 2x faster than Shopify.", href: "/page-speed", icon: Gauge },
                    { title: "Page builder", desc: "Build any page, stack sections in any order, change every setting — no theme required.", href: "/page-builder", icon: LayoutTemplate },
                ],
            },
            {
                label: "Selling",
                blurb: "Built for how Pakistan buys — cash on delivery first.",
                links: [
                    { title: "Cash on Delivery", desc: "Confirm, book the courier, follow the parcel and see what's left to collect.", href: "/cash-on-delivery", icon: Banknote },
                    { title: "Courier dispatch", desc: "Book TCS, Leopards and M&P from the order, labels, pickup and tracking.", href: "/courier-dispatch", icon: Truck },
                    { title: "Checkout", desc: "One page, phone-first — require, make optional or hide any field.", href: "/checkout", icon: ShieldCheck },
                    { title: "Win back lost orders", desc: "See who left at checkout and send them their cart on WhatsApp.", href: "/win-back", icon: Undo2 },
                    { title: "Orders", desc: "One inbox in COD stages — bulk actions, customer history, automation.", href: "/orders", icon: Package },
                ],
            },
            {
                label: "Manage",
                blurb: "Run the business from the dashboard — or your phone.",
                links: [
                    { title: "Analytics", desc: "Live visitors, sales, returns and the profit on every order.", href: "/analytics", icon: BarChart3 },
                    { title: "Staff accounts", desc: "A login for each person, open only to the areas you choose. No limit, no extra cost.", href: "/staff-accounts", icon: Users },
                    { title: "Mobile app", desc: "Live sales and orders wherever you are.", href: "/mobile-app", icon: Smartphone },
                ],
            },
            {
                label: "Grow",
                blurb: "Move in from elsewhere and connect the tools you use.",
                links: [
                    { title: "Migrate from Shopify / Woo", desc: "Bring products, customers, orders and SEO across — no downtime.", href: "/migrate", icon: ArrowLeftRight },
                    { title: "Integrations", desc: "Couriers, Meta and TikTok pixels, Google Analytics, WhatsApp and more.", href: "/integrations", icon: PlugZap },
                    { title: "Run your store with AI", desc: "Ask Claude to change your pages, products and prices.", href: "/ai", icon: Sparkles },
                    { title: "Launch in minutes", desc: "No hosting, theme or plugins — sign up, add a product, publish.", href: "/launch", icon: Rocket },
                ],
            },
        ],
        cta: { title: "Your store could be live tonight", desc: "Rs 1,999/month, everything included, cancel anytime.", href: REGISTER_URL, label: "Create your store" },
    },
    {
        label: "Resources",
        kind: "mega",
        groups: [
            {
                label: "Learn",
                blurb: "Guides, stories and live status.",
                links: [
                    { title: "Blog", desc: "Guides on COD, couriers, store design and growth.", href: "/blog", icon: Newspaper },
                    { title: "Case studies", desc: "How sellers launched and grew on Seltrax.", href: "/case-studies", icon: Trophy },
                    { title: "Help & demo", desc: "Guides by topic, or book a walkthrough with the team.", href: "/help", icon: LifeBuoy },
                    { title: "Platform status", desc: "Live uptime and incident history.", href: "/health", icon: Activity, external: true },
                ],
            },
            {
                label: "About Seltrax",
                blurb: "Why we built a commerce platform for Pakistani sellers.",
                links: [
                    { title: "About us", desc: "Who we are and why we built Seltrax for Pakistani sellers.", href: "/about", icon: Building2 },
                    { title: "Compare", desc: "How we stack up against Shopify and WooCommerce.", href: "/compare", icon: Scale },
                    { title: "Sellers on Seltrax", desc: "What store owners say about selling on Seltrax.", href: "/reviews", icon: Users },
                ],
            },
            {
                label: "Get in touch",
                blurb: "Talk to us, or jump straight in.",
                links: [
                    { title: "Book a demo", desc: "A 20-minute walkthrough with the team.", href: DEMO_URL, icon: CalendarCheck, external: true },
                    { title: "Login", desc: "Open your existing store dashboard.", href: LOGIN_URL, icon: LogIn },
                    { title: "Create your store", desc: "Start free — no credit card needed.", href: REGISTER_URL, icon: Rocket },
                ],
            },
        ],
        cta: { title: "Prefer to see it first?", desc: "Book a demo and we'll set up a sample store with you.", href: DEMO_URL, label: "Book a demo" },
    },
    { label: "Pricing", kind: "link", href: "/pricing" },
]
