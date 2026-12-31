import type { ReactNode } from "react"
import Link from "next/link"
import { Gem, Globe, Mail, Shirt, SprayCan, Watch } from "lucide-react"
import { REGISTER_URL } from "@/lib/config"
import { cn } from "@/lib/utils"
import { Desktop } from "./desktop"
import { OrderStatus, RotatingPhoto } from "./hero-loops"
import { HomeNavbar } from "./navbar"
import { Container } from "./ui"

/* The design categories, as published by the Templates API. */
const shops = [
    { label: "Watch store designs", href: "/designs#watches", icon: Watch },
    { label: "Fragrance store designs", href: "/designs#fragrances", icon: SprayCan },
    { label: "Jewellery store designs", href: "/designs#jewelry", icon: Gem },
    { label: "Fashion store designs", href: "/designs#fashion", icon: Shirt },
]

const signUp = "flex h-14 w-full items-center justify-center gap-2.5 rounded-[15px] text-[17px] font-medium transition-colors sm:w-[284px] lg:h-[58px] lg:text-[18px]"

export function Hero() {
    return (
        <section>
            <HomeNavbar />
            <Container>
                <div className="pt-14 text-center sm:pt-20 lg:pt-[123px]">
                    <Link href="#claude" className="inline-flex h-[30px] items-center gap-2 rounded-lg border border-line bg-white p-[3px] pr-3 text-[13px] font-medium transition-colors hover:bg-surface">
                        <span className="flex h-full items-center rounded-[5px] bg-sunken px-2 text-[11px] tracking-[0.04em]">NEW</span>
                        Run your store by asking Claude
                    </Link>

                    <h1 className="mx-auto mt-6 max-w-[560px] text-[clamp(34px,10.4vw,56px)] leading-[1.1] md:max-w-none md:text-[clamp(44px,6.1vw,73px)] lg:mt-[31px] lg:leading-[1.074]">
                        Where{" "}
                        <Inset width="1.5em">
                            <RotatingPhoto />
                        </Inset>{" "}
                        sellers run their online{" "}
                        <br className="hidden md:block" />
                        stores without any{" "}
                        <Inset width="1.86em" className="border border-line bg-sunken">
                            <span className="absolute inset-0 flex flex-col justify-center gap-[0.4em] whitespace-nowrap px-[0.75em] text-[0.182em] leading-none">
                                <span className="flex items-center justify-between">
                                    Order
                                    <span className="rounded-[0.3em] bg-line px-[0.4em] py-[0.2em] text-[0.88em] font-medium text-ink-soft">COD</span>
                                </span>
                                <OrderStatus />
                            </span>
                        </Inset>{" "}
                        hassle
                    </h1>

                    <p className="mx-auto mt-4 max-w-[420px] text-balance text-[17px] text-ink-subtle sm:max-w-none lg:mt-3 lg:text-[18.3px] lg:leading-[27px]">
                        Your own online store, with cash on delivery and couriers built in.
                    </p>

                    <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                        <Link href={REGISTER_URL} className={cn(signUp, "bg-ink text-white shadow-button hover:bg-black")}>
                            <GoogleMark />
                            Sign up with Google
                        </Link>
                        <Link href={REGISTER_URL} className={cn(signUp, "border border-line bg-white shadow-key hover:bg-surface")}>
                            <Mail className="h-[18px] w-[18px]" strokeWidth={2} />
                            Sign up with email
                        </Link>
                    </div>

                    <p className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1.5 text-[13px] text-ink-subtle">
                        <Link href="/pricing" className="font-medium text-ink hover:underline">
                            Rs 1,999 a month, everything included.
                        </Link>
                        Your free address:
                        <span className="inline-flex h-[20px] items-center gap-1.5 rounded-full bg-sunken px-2.5 text-ink">
                            yourshop.seltrax.com
                            <Globe className="h-3 w-3 text-ink-subtle" />
                        </span>
                    </p>

                    <ul className="mt-4 flex justify-center gap-2">
                        {shops.map((s) => (
                            <li key={s.href}>
                                <Link href={s.href} aria-label={s.label} title={s.label} className="grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-sunken">
                                    <s.icon className="h-[17px] w-[17px]" strokeWidth={2.1} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <Desktop className="mt-14 sm:mt-20 lg:mt-[87px]" />
            </Container>
        </section>
    )
}

/* A small picture set into the headline. Sizes are in em, so it follows the text. */
function Inset({ width, className, children }: { width: string; className?: string; children: ReactNode }) {
    return (
        <span
            aria-hidden
            className={cn("relative inline-block h-[0.863em] overflow-hidden rounded-[0.2em] align-[-0.105em]", className)}
            style={{ width }}
        >
            {children}
        </span>
    )
}

function GoogleMark() {
    return (
        <svg viewBox="0 0 48 48" className="h-[17px] w-[17px]" aria-hidden>
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
    )
}
