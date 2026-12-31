import Image from "next/image"
import { cn } from "@/lib/utils"
import { customers } from "./customers"
import { Container, Reveal, leadClass, sectionClass, titleClass } from "./ui"

export function Testimonial() {
    return (
        <section id="reviews" className={sectionClass}>
            <Container>
                <Reveal>
                    <h2 className={titleClass}>
                        Why sellers
                        <br />
                        stay on Seltrax.
                    </h2>
                    <p className={cn(leadClass, "mt-5 max-w-[560px]")}>In their own words, from the people who pack the orders.</p>
                </Reveal>
                <div className="mt-9 grid items-start gap-[15px] md:grid-cols-2 lg:mt-[50px] lg:grid-cols-3">
                    {customers.map((c, i) => (
                        <Reveal key={c.store} delay={i * 0.06}>
                            <figure className="rounded-[20px] border border-line-soft p-[22px]">
                                <blockquote className="text-[16px] leading-[23px] lg:text-[15.5px] lg:leading-[22.4px]">{c.quote}</blockquote>
                                <figcaption className="mt-5 flex items-center gap-3">
                                    <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full border border-line bg-white p-[5px]">
                                        <Image src={c.logo.src} alt="" width={c.logo.width} height={c.logo.height} sizes="48px" className="h-full w-full object-contain" />
                                    </span>
                                    <span className="text-[13px] leading-[17px]">
                                        <span className="block font-medium">{c.name}</span>
                                        <span className="block text-[12px] text-ink-subtle">{c.store}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    )
}
