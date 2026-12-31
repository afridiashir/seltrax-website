import Image from "next/image"
import Link from "next/link"
import { ArrowRight, LayoutTemplate, Palette, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { slugify } from "@/components/designs/data"
import { getTemplates } from "@/lib/templates-api"
import { Badge, ButtonLink, Container, Photo, Reveal, leadClass, sectionClass, titleClass } from "./ui"

/* Designs whose preview shows another company's product stay off the homepage. */
const hidden = ["stone-wrist"]

export async function ReadyMade() {
    const { templates, categories } = await getTemplates()
    const shown = templates.filter((t) => t.previewImages.length > 0 && !hidden.includes(t.slug)).slice(0, 3)

    return (
        <section id="designs" className={sectionClass}>
            <Container>
                <Reveal>
                    <Badge>Designs</Badge>
                    <h2 className={cn(titleClass, "mt-[21px]")}>
                        No designer on the team?
                        <br />
                        Start from a store
                        <br />
                        that already looks good.
                    </h2>
                    <p className={cn(leadClass, "mt-5 max-w-[560px]")}>Pick a design made for what you sell, change the colours and sections, and publish. Every design is included.</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        <ButtonLink href="/designs">Browse designs</ButtonLink>
                        <ButtonLink href="/page-builder" light>
                            See the page builder
                        </ButtonLink>
                    </div>
                </Reveal>

                {shown.length > 0 && (
                    <Reveal delay={0.08} className="relative mt-9 flex justify-center overflow-hidden rounded-[28px] p-4 sm:p-6 lg:mt-[50px] lg:h-[650px] lg:p-[25px]">
                        <Photo src="/photos/shop.jpg" sizes="(min-width: 1242px) 640px, 60vw" wash className="object-[50%_20%]" />
                        <div className="relative w-full max-w-[950px] rounded-[26px] bg-white px-4 pb-7 pt-8 sm:px-8 lg:pt-10">
                            <h3 className="text-center text-[23px] leading-tight sm:text-[26px] lg:text-[33px]">Designs for what you sell</h3>
                            <Link
                                href="/designs"
                                className="mx-auto mt-5 flex h-12 max-w-[729px] items-center gap-3 rounded-full border border-line pl-5 pr-[7px] text-[14px] text-ink-subtle shadow-key transition-colors hover:border-line-strong"
                            >
                                <Search className="h-4 w-4 shrink-0" />
                                <span className="flex-1 truncate">Watches, perfume, jewellery</span>
                                <span className="hidden h-6 items-center gap-2 border-l border-line pl-4 pr-3 text-ink sm:flex">
                                    <Palette className="h-3.5 w-3.5 text-ink-subtle" /> Any colour
                                </span>
                                <span className="hidden h-6 items-center gap-2 border-l border-line pl-4 pr-3 text-ink sm:flex">
                                    <LayoutTemplate className="h-3.5 w-3.5 text-ink-subtle" /> Any section
                                </span>
                                <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-ink text-white">
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </Link>
                            <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-1 text-[18px] font-semibold lg:mt-9 lg:text-[22px]">
                                <li>All</li>
                                {categories.map((c) => (
                                    <li key={c}>
                                        <Link href={`/designs#${slugify(c)}`} className="text-ink-subtle transition-colors hover:text-ink">
                                            {c}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <ul className="mt-4 grid gap-5 sm:grid-cols-3 lg:gap-[22px]">
                                {shown.map((t) => (
                                    <li key={t.slug}>
                                        <Link href={`/designs/${t.slug}`} className="group block">
                                            <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] border border-line-soft bg-sunken">
                                                <Image
                                                    src={t.previewImages[0]}
                                                    alt={`${t.name} store design`}
                                                    fill
                                                    sizes="(min-width: 1024px) 290px, (min-width: 640px) 33vw, 90vw"
                                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                                />
                                            </span>
                                            <span className="mt-3.5 block text-[16px] font-semibold">{t.name}</span>
                                            <span className="mt-0.5 block text-[14px] text-ink-subtle">{t.category}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                )}
            </Container>
        </section>
    )
}
