import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/* A phone; `children` fill its screen. */
export function Phone({ className, children }: { className?: string; children: ReactNode }) {
    return (
        <div
            className={cn(
                "absolute h-[560px] w-[262px] rounded-[42px] bg-[#161616] p-[9px] shadow-[0_24px_60px_-10px_rgba(17,24,39,0.35)] before:absolute before:-left-0.5 before:top-[118px] before:h-11 before:w-1 before:rounded-l before:bg-[#161616] after:absolute after:-right-0.5 after:top-[132px] after:h-[62px] after:w-1 after:rounded-r after:bg-[#161616]",
                className,
            )}
        >
            <div className="relative h-full overflow-hidden rounded-[33px] bg-white">{children}</div>
        </div>
    )
}
