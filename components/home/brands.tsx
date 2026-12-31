import Image from "next/image"
import type { Brand } from "@/lib/brands"
import { Container } from "./ui"

/* Scale a logo by area rather than height: a square mark at full height next to
   a long wordmark at full height looks twice as heavy. */
const height = (b: Brand) => Math.round(Math.sqrt((54 * 54 * 1.5) / (b.width / b.height)) * 0.86)

export function TrustedBrands({ brands }: { brands: Brand[] }) {
    if (!brands.length) return null
    return (
        <Container className="pb-6 pt-14 lg:pb-0 lg:pt-[72px]">
            <p className="text-center text-[13px] text-ink-subtle">Stores across Pakistan sell on Seltrax</p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-7 lg:mt-5 lg:justify-around lg:px-14">
                {brands.map((b) => (
                    <li key={b.name}>
                        <Image
                            src={b.src}
                            alt={b.name}
                            width={b.width}
                            height={b.height}
                            sizes="180px"
                            style={{ height: height(b) }}
                            className="w-auto opacity-85 contrast-125 grayscale"
                        />
                    </li>
                ))}
            </ul>
        </Container>
    )
}
