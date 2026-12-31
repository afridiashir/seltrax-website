import type { ReactNode } from "react"
import { Check, CornerDownLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { DEMO_URL } from "./nav-data"
import { Badge, ButtonLink, Container, Logo, Photo, Reveal, leadClass, sectionClass, titleClass } from "./ui"

const carried = [
    ["Products", "Photos, variants and stock"],
    ["Customers", "Names, numbers and addresses"],
    ["Past orders", "The full history"],
    ["Search rankings", "Old links lead to the new pages"],
]

export function Moving() {
    return (
        <section className={sectionClass}>
            <Container>
                <Reveal>
                    <Badge>Migrate</Badge>
                    <h2 className={cn(titleClass, "mt-[21px]")}>
                        Already selling somewhere else?
                        <br />
                        Bring the shop with you.
                    </h2>
                    <p className={cn(leadClass, "mt-5 max-w-[540px]")}>
                        Products, customers, orders and search rankings come across from Shopify or WooCommerce. Your old store keeps selling until you switch.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        <ButtonLink href="/migrate">Plan your move</ButtonLink>
                        <ButtonLink href={DEMO_URL} external light>
                            Do it with us
                        </ButtonLink>
                    </div>
                </Reveal>

                <Reveal delay={0.08} className="mt-9 grid gap-3 rounded-[28px] border border-line p-[11px] lg:mt-[50px] lg:h-[515px] lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_578px]">
                    <div className="flex flex-col px-4 pb-8 pt-7 sm:px-9 lg:pb-9">
                        <p className="flex items-center gap-2">
                            <Logo className="lg:text-[22px]" />
                            <span className="rounded-[7px] bg-line px-2 py-0.5 text-[12px] font-medium text-ink-soft">Migrate</span>
                        </p>
                        <p className="mt-10 text-[28px] font-semibold leading-[1.32] text-lead sm:text-[36px] lg:my-auto lg:text-[31px] xl:text-[38px] xl:leading-[46px]">
                            I&apos;m moving my <Blank strong>watch store</Blank> from <Blank>Shopify</Blank> with <Blank>240 products</Blank> and <Blank>1,860 orders</Blank>.
                        </p>
                        <p className="mt-8 flex w-fit items-center gap-1.5 rounded-[9px] bg-line px-3 py-[6px] text-[13px] font-medium text-ink-muted lg:mt-0">
                            Bring it over
                            <span aria-hidden className="ml-0.5 grid h-[17px] w-[20px] place-items-center rounded-[5px] bg-[#d3d6dc]">
                                <CornerDownLeft className="h-3 w-3" />
                            </span>
                        </p>
                    </div>
                    <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[18px] p-5">
                        <Photo src="/photos/parcels.jpg" sizes="(min-width: 1024px) 578px, 100vw" />
                        <ul className="relative w-full max-w-[340px] rounded-[18px] bg-white px-4 py-1.5">
                            {carried.map(([what, detail]) => (
                                <li key={what} className="flex items-center gap-3 border-b border-line-soft py-3 last:border-0">
                                    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-ink text-white">
                                        <Check className="h-3 w-3" strokeWidth={3} />
                                    </span>
                                    <span className="text-[14px] leading-[18px]">
                                        <span className="block font-semibold">{what}</span>
                                        <span className="block text-[12.5px] text-ink-subtle">{detail}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}

function Blank({ strong, children }: { strong?: boolean; children: ReactNode }) {
    return (
        <span className={cn("whitespace-nowrap border-b-2 border-dashed border-[#a9adb6]", strong && "rounded-t-[4px] bg-line px-1 text-ink")}>{children}</span>
    )
}
