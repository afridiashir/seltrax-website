import { cn } from "@/lib/utils"
import { getTemplates } from "@/lib/templates-api"
import { DesignPicker } from "./design-picker"
import { Badge, ButtonLink, Container, Photo, Reveal, leadClass, sectionClass, titleClass } from "./ui"

/* Designs whose preview shows another company's product stay off the homepage. */
const hidden = ["stone-wrist"]

export async function ReadyMade() {
    const { templates, categories } = await getTemplates()
    const shown = templates.filter((t) => t.previewImages.length > 0 && !hidden.includes(t.slug))
    /* One design for each category, four at most. */
    const picks = categories
        .flatMap((category) => {
            const t = shown.find((t) => t.category === category)
            return t ? [{ category, slug: t.slug, name: t.name, image: t.previewImages[0], demoUrl: t.demoUrl }] : []
        })
        .slice(0, 4)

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

                {picks.length > 0 && (
                    <Reveal delay={0.08} className="relative mt-9 flex justify-center overflow-hidden rounded-[28px] p-3 sm:p-6 lg:mt-[50px] lg:p-[34px]">
                        <Photo src="/photos/shop.jpg" sizes="(min-width: 1242px) 1178px, 100vw" wash className="object-[50%_20%]" />
                        <DesignPicker picks={picks} />
                    </Reveal>
                )}
            </Container>
        </section>
    )
}
