import type { ReactNode } from "react"
import Link from "next/link"
import { Banknote, Check, Truck, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { REGISTER_URL } from "@/lib/config"
import { Badge, ButtonLink, Container, Flag, Photo, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const included = ["Hosting, SSL and backups", "Unlimited staff accounts", "Every design and the page builder", "Cancel any time"]

export function Plan() {
    return (
        <section id="pricing" className={sectionClass}>
            <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_510px]">
                <Reveal>
                    <Badge>Pricing</Badge>
                    <h2 className={cn(titleClass, "mt-[21px]")}>
                        One plan for
                        <br />
                        the whole shop,
                        <br />
                        priced in rupees.
                    </h2>
                    <p className={cn(leadClass, "mt-5 max-w-[560px]")}>
                        Rs 1,999 a month covers the store, the checkout, the courier booking and every login. Pay for the year and it&apos;s Rs 1,349 a month.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        <ButtonLink href={REGISTER_URL}>Create your store</ButtonLink>
                        <ButtonLink href="/pricing" light arrow={false}>
                            See what&apos;s included
                        </ButtonLink>
                    </div>
                    <ul className="mt-9 grid max-w-[600px] gap-x-6 gap-y-[9px] text-[14px] text-ink-soft sm:grid-cols-2 lg:mt-11">
                        {included.map((t) => (
                            <li key={t} className="flex items-center gap-2.5">
                                <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#eceef1] text-ink">
                                    <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                                </span>
                                {t}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 flex gap-2.5 text-[13px] leading-[18px] text-ink-subtle">
                        <Flag code="pk" size={18} className="mt-px" />
                        <span>
                            Built for sellers in Pakistan.{" "}
                            <Link href="/compare" className="text-ink hover:underline">
                                Compare it with Shopify and WooCommerce
                            </Link>
                        </span>
                    </p>
                </Reveal>

                <Reveal delay={0.08} className="relative mx-auto h-[500px] w-full max-w-[510px] overflow-hidden rounded-[26px] border border-[#e8eaed] bg-sunken sm:h-[544px] lg:mt-[25px]">
                    <Print photo="/photos/leather.jpg" icon={<Banknote className="h-3.5 w-3.5" />} name="Cash on Delivery" className="left-[4%] top-[34px] rotate-[1.2deg] sm:left-[34px]">
                        Ready from your first order
                    </Print>
                    <Print photo="/photos/parcels.jpg" icon={<Truck className="h-3.5 w-3.5" />} name="Courier dispatch" className="right-[4%] top-[137px] z-10 -rotate-[1.3deg] sm:right-[37px]">
                        TCS, Leopards and M&amp;P
                    </Print>
                    <Print photo="/photos/shop.jpg" icon={<Users className="h-3.5 w-3.5" />} name="Staff accounts" className="left-[16%] top-[262px] -rotate-[2deg] sm:left-[98px]">
                        No fee for each person
                    </Print>
                </Reveal>
            </Container>
        </section>
    )
}

/* An instant-photo card. */
function Print({ photo, icon, name, className, children }: { photo: string; icon: ReactNode; name: string; className?: string; children: ReactNode }) {
    return (
        <div className={cn("absolute w-[176px] rounded-[3px] bg-[#fbfaf6] p-[11px] pb-5 shadow-[0_1px_3px_rgba(17,24,39,0.12)] sm:w-[202px]", className)}>
            <span className="relative block h-[118px] sm:h-[135px]">
                <Photo src={photo} sizes="202px" />
            </span>
            <span className="mt-3 flex items-center gap-2 px-0.5 text-[12px] text-ink-subtle">
                <span className="grid h-[22px] w-[22px] place-items-center rounded-[6px] bg-ink text-white">{icon}</span>
                {name}
            </span>
            <span className="mt-2 block text-balance px-0.5 text-[16px] leading-[21px] sm:text-[18px] sm:leading-[23px]">{children}</span>
        </div>
    )
}
