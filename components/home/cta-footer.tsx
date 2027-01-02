import Link from "next/link"
import { Banknote, BarChart3, LayoutTemplate, Package, Palette, PlugZap, ShieldCheck, Smartphone, Sparkles, Truck, Undo2, Users, type LucideIcon } from "lucide-react"
import { LOGIN_URL, REGISTER_URL } from "@/lib/config"
import { cn } from "@/lib/utils"
import { DEMO_URL } from "./nav-data"
import { Container, Logo, Reveal } from "./ui"

type FooterLink = { name: string; href: string; icon?: LucideIcon; external?: boolean }

const columns: { title: string; links: FooterLink[] }[][] = [
    [
        {
            title: "Product",
            links: [
                { name: "Designs", href: "/designs", icon: Palette },
                { name: "Page builder", href: "/page-builder", icon: LayoutTemplate },
                { name: "Checkout", href: "/checkout", icon: ShieldCheck },
                { name: "Orders", href: "/orders", icon: Package },
                { name: "Cash on Delivery", href: "/cash-on-delivery", icon: Banknote },
                { name: "Courier dispatch", href: "/courier-dispatch", icon: Truck },
                { name: "Win back orders", href: "/win-back", icon: Undo2 },
                { name: "Analytics", href: "/analytics", icon: BarChart3 },
                { name: "Staff accounts", href: "/staff-accounts", icon: Users },
                { name: "Mobile app", href: "/mobile-app", icon: Smartphone },
                { name: "Integrations", href: "/integrations", icon: PlugZap },
                { name: "Run it with AI", href: "/ai", icon: Sparkles },
            ],
        },
    ],
    [
        {
            title: "Store",
            links: [
                { name: "Pricing", href: "/pricing" },
                { name: "Mobile-first", href: "/mobile-first" },
                { name: "Page speed", href: "/page-speed" },
                { name: "Launch in minutes", href: "/launch" },
                { name: "Migrate your store", href: "/migrate" },
            ],
        },
        {
            title: "Compare",
            links: [
                { name: "Seltrax vs Shopify", href: "/compare#shopify" },
                { name: "Seltrax vs WooCommerce", href: "/compare#woocommerce" },
            ],
        },
    ],
    [
        {
            title: "Couriers",
            links: [
                { name: "TCS", href: "/integrations/tcs" },
                { name: "Leopards Courier", href: "/integrations/leopards" },
                { name: "M&P", href: "/integrations/mp" },
            ],
        },
        {
            title: "Marketing",
            links: [
                { name: "Meta Pixel", href: "/integrations/facebook-pixel" },
                { name: "TikTok Pixel", href: "/integrations/tiktok-pixel" },
                { name: "Google Analytics", href: "/integrations/google-analytics" },
                { name: "WhatsApp Checkout", href: "/integrations/whatsapp-checkout" },
            ],
        },
    ],
    [
        {
            title: "Help",
            links: [
                { name: "Help center", href: "/help" },
                { name: "Create your store", href: "/help/create-your-store" },
                { name: "Add a product", href: "/help/add-your-first-product" },
                { name: "Set up cash on delivery", href: "/help/set-up-cash-on-delivery" },
                { name: "Connect your domain", href: "/help/connect-your-domain" },
                { name: "Status", href: "/health", external: true },
            ],
        },
    ],
    [
        {
            title: "Company",
            links: [
                { name: "About us", href: "/about" },
                { name: "Reviews", href: "/reviews" },
                { name: "Case studies", href: "/case-studies" },
                { name: "Blog", href: "/blog" },
                { name: "Book a demo", href: DEMO_URL, external: true },
                { name: "Sign in", href: LOGIN_URL },
                { name: "Privacy", href: "/privacy" },
                { name: "Delete account", href: "/delete-account" },
            ],
        },
    ],
]

const figures = [
    ["Rs 1,999", "a month,", "everything included"],
    ["2x", "faster than Shopify", "and WooCommerce*"],
    ["70K", "rupees saved", "on setup costs"],
]

/* The closing call to action and the footer, shared by every page. */
export function CTAFooter() {
    return (
        <>
            <section className="relative z-10 rounded-b-[36px] bg-white">
                <Container className="pb-24 pt-20 text-center lg:pb-[180px] lg:pt-[150px]">
                    <Reveal>
                        <h2 className="mx-auto text-[44px] leading-[0.98] sm:text-[60px] lg:text-[73px] lg:leading-[70px]">
                            Your store could
                            <br />
                            be live tonight.
                        </h2>
                        <p className="mx-auto mt-6 max-w-[530px] text-balance text-[16px] leading-[23.5px] text-ink-subtle lg:mt-7">
                            One plan with everything in it, no developer to call. Sign up, add a product, share your link. Most sellers are live in under an hour.
                        </p>
                        <Link
                            href={REGISTER_URL}
                            className="mt-9 inline-flex h-16 items-center justify-center rounded-[18px] bg-ink px-8 text-[24px] font-semibold text-white shadow-button transition-colors hover:bg-black lg:mt-11 lg:h-[66px] lg:text-[29px]"
                        >
                            Create your store
                        </Link>
                        <p className="mt-4 text-[13px] lg:mt-5">
                            <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                or book a demo
                            </a>
                        </p>
                        <ul className="mt-12 flex flex-wrap justify-center gap-x-9 gap-y-6 lg:mt-[54px]">
                            {figures.map(([n, a, b]) => (
                                <li key={n} className="flex items-center gap-3 text-left">
                                    <span className="font-heading text-[30px] leading-none">{n}</span>
                                    <span className="text-[12px] leading-[15px] text-ink-subtle">
                                        {a}
                                        <br />
                                        {b}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-7 text-[12px] text-ink-subtle">*Page-load tests against comparable Shopify and WooCommerce stores in Pakistan.</p>
                    </Reveal>
                </Container>
            </section>

            {/* Runs up 36px behind the rounded corners of the section above. */}
            <footer className="-mt-9 bg-night pt-9 text-[14px] text-night-soft lg:text-[13px]">
                <Container className="pt-16 lg:pt-[86px]">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-11 sm:grid-cols-3 lg:grid-cols-[208px_repeat(5,minmax(0,1fr))]">
                        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                            <Link href="/" aria-label="Seltrax home" className="text-white">
                                <Logo />
                            </Link>
                            <p className="mt-4 max-w-[190px] leading-[19px]">Online stores for sellers in Pakistan, with everything built in.</p>
                            <p className="mt-6 font-medium text-white">Need help?</p>
                            <p className="mt-1.5 max-w-[190px] leading-[19px]">
                                Read the{" "}
                                <Link href="/help" className={link}>
                                    help center
                                </Link>{" "}
                                or{" "}
                                <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className={link}>
                                    talk to us
                                </a>
                                .
                            </p>
                            <Link href="/health" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-[33px] items-center gap-2 rounded-[10px] bg-night-raised px-3 transition-colors hover:bg-night-line hover:text-white">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" /> Platform status
                            </Link>
                        </div>
                        {columns.map((groups, i) => (
                            <div key={i} className="space-y-10">
                                {groups.map((g) => (
                                    <div key={g.title}>
                                        <p className="font-medium text-white">{g.title}</p>
                                        <ul className="mt-4 space-y-3">
                                            {g.links.map((l) => (
                                                <li key={l.name}>
                                                    <Link href={l.href} {...(l.external && { target: "_blank", rel: "noopener noreferrer" })} className={cn(link, "inline-flex items-center gap-2 leading-[17px]")}>
                                                        {l.icon && <l.icon className="h-3.5 w-3.5 shrink-0" aria-hidden />}
                                                        {l.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="mt-16 flex flex-col gap-2 border-t border-night-line pt-7 text-[13px] sm:flex-row sm:justify-between lg:mt-[90px]">
                        <p>Made for sellers in Pakistan</p>
                        <p>© {new Date().getFullYear()} Seltrax. All rights reserved.</p>
                    </div>
                    <Wordmark />
                </Container>
            </footer>
        </>
    )
}

const link = "transition-colors hover:text-white"

/* The name set across the page and filled with a photo, cut off by the bottom edge. */
function Wordmark() {
    return (
        <svg viewBox="0 0 1178 262" className="mt-12 block w-full lg:mt-16" aria-hidden>
            <defs>
                <pattern id="wordmark-photo" width="1178" height="736" patternUnits="userSpaceOnUse" y="-230">
                    <image href="/photos/shawl.jpg" width="1178" height="736" preserveAspectRatio="xMidYMid slice" />
                </pattern>
            </defs>
            <text x="-14" y="262" textLength="1204" lengthAdjust="spacingAndGlyphs" fontSize="350" fontWeight="700" fill="url(#wordmark-photo)">
                Seltrax
            </text>
        </svg>
    )
}
