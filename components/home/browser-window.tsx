import type { ReactNode } from "react"
import { ArrowLeft, ArrowRight, EllipsisVertical, Minus, Plus, RotateCw, SlidersHorizontal, Square, Star, UserRound, X, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

/* A browser window. `children` fill what's left under the toolbar. */
export function BrowserWindow({ title, address, className, children }: { title: string; address: string; className?: string; children: ReactNode }) {
    return (
        <div className={cn("flex flex-col overflow-hidden rounded-[8px] bg-white text-[#3c4043] shadow-[0_0_0_1px_rgba(17,24,39,0.14),0_24px_48px_-12px_rgba(17,24,39,0.35)]", className)}>
            <div className="flex h-[34px] shrink-0 items-end bg-[#f0f1f4] pl-1.5 [font-family:ui-sans-serif,system-ui,sans-serif]">
                <span className="flex h-7 w-[200px] min-w-0 items-center gap-2 rounded-t-[7px] bg-white px-2.5 text-[11px]">
                    <Zap className="h-3 w-3 shrink-0" color="#5851ea" fill="#5851ea" />
                    <span className="truncate">{title}</span>
                    <X className="ml-auto h-2.5 w-2.5 shrink-0" />
                </span>
                <Plus className="mx-2.5 mb-[7px] h-3.5 w-3.5 shrink-0" />
                <span className="mb-[9px] ml-auto hidden items-center gap-6 pr-3 sm:flex">
                    <Minus className="h-3 w-3" />
                    <Square className="h-2.5 w-2.5" />
                    <X className="h-3.5 w-3.5" />
                </span>
            </div>
            <div className="flex h-[37px] shrink-0 items-center gap-3 border-b border-[#e8eaed] px-3 [font-family:ui-sans-serif,system-ui,sans-serif]">
                <ArrowLeft className="h-3.5 w-3.5" />
                <ArrowRight className="hidden h-3.5 w-3.5 opacity-40 sm:block" />
                <RotateCw className="h-3 w-3" />
                <span className="flex h-[26px] min-w-0 flex-1 items-center gap-3 rounded-full bg-[#f0f1f4] px-3 text-[11px] text-[#202124]">
                    <SlidersHorizontal className="h-3 w-3 shrink-0" />
                    <span className="truncate">{address}</span>
                    <Star className="ml-auto h-3 w-3 shrink-0" />
                </span>
                <span className="hidden h-[22px] w-[22px] place-items-center rounded-full bg-[#e8eaed] sm:grid">
                    <UserRound className="h-3 w-3" />
                </span>
                <EllipsisVertical className="hidden h-3.5 w-3.5 sm:block" />
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
        </div>
    )
}
