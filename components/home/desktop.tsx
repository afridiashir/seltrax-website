import type { ReactNode } from "react"
import {
    ArrowLeft,
    ArrowRight,
    BatteryFull,
    Calculator,
    ChevronUp,
    EllipsisVertical,
    Folder,
    Globe,
    MessageCircle,
    Minus,
    Plus,
    RotateCw,
    Search,
    SlidersHorizontal,
    Square,
    Star,
    UserRound,
    Volume2,
    Wifi,
    X,
    Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { AdminShell, OrdersPage } from "./admin-view"
import { Photo } from "./ui"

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

/* Seltrax open on a shop's own computer: photo wallpaper, browser, taskbar. The
   wallpaper is loaded at about half size: it sits far back, so soft is right. */
export function Desktop({ className }: { className?: string }) {
    return (
        <div aria-hidden className={cn("relative h-[430px] select-none overflow-hidden rounded-[20px] border border-black/10 sm:h-[540px] lg:h-[664px]", className)}>
            <Photo src="/photos/shop.jpg" sizes="(min-width: 1242px) 640px, 60vw" wash priority />
            <BrowserWindow
                title="Orders"
                address="admin.seltrax.com/orders"
                className="absolute inset-x-3 bottom-[60px] top-4 sm:inset-x-8 sm:bottom-[72px] sm:top-8 lg:inset-x-[60px] lg:top-[59px] lg:h-[489px] xl:inset-x-[163px]"
            >
                <AdminShell page="Orders">
                    <OrdersPage />
                </AdminShell>
            </BrowserWindow>
            <Taskbar />
        </div>
    )
}

const app = "relative grid h-9 w-9 place-items-center rounded-[6px]"
const running = "after:absolute after:bottom-0 after:h-[3px] after:w-1.5 after:rounded-full after:bg-ink-subtle"

function Taskbar() {
    return (
        <div className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-center border-t border-white/40 bg-[#efeae2]/70 px-3 text-ink backdrop-blur-md">
            <div className="flex items-center gap-1">
                <span className={app}>
                    <span className="grid grid-cols-2 gap-[1.5px]">
                        {[0, 1, 2, 3].map((i) => (
                            <span key={i} className="h-[6px] w-[6px] rounded-[1px] bg-ink" />
                        ))}
                    </span>
                </span>
                <span className="mr-1.5 hidden h-[30px] w-[164px] items-center gap-2 rounded-full bg-black/[0.07] px-3 text-[12.5px] text-ink-muted sm:flex">
                    <Search className="h-3.5 w-3.5" /> Search
                </span>
                <span className={app}>
                    <Folder className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <span className={cn(app, "bg-black/[0.06] after:absolute after:bottom-0 after:h-[3px] after:w-3 after:rounded-full after:bg-ink")}>
                    <Globe className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <span className={cn(app, running)}>
                    <span className="grid h-[22px] w-[22px] place-items-center rounded-[5px] bg-ink">
                        <Zap className="h-3 w-3" color="#fff" fill="#fff" />
                    </span>
                </span>
                <span className={cn(app, running)}>
                    <MessageCircle className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <span className={cn(app, running, "hidden sm:grid")}>
                    <Calculator className="h-5 w-5" strokeWidth={1.7} />
                </span>
            </div>
            <div className="absolute right-4 hidden items-center gap-3 lg:flex">
                <ChevronUp className="h-3 w-3" />
                <Wifi className="h-3.5 w-3.5" />
                <Volume2 className="h-3.5 w-3.5" />
                <BatteryFull className="h-4 w-4" />
                <span className="text-right text-[10.5px] leading-[14px]">
                    10:24
                    <br />
                    Sat 12 Dec
                </span>
            </div>
        </div>
    )
}
