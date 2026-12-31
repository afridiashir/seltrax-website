import { BatteryFull, Calculator, ChevronUp, Folder, Globe, MessageCircle, Search, Volume2, Wifi, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { AdminVideo } from "./admin-video"
import { Photo } from "./ui"

/* Seltrax open on a shop's own computer: photo wallpaper, browser, taskbar. The
   wallpaper is loaded at about half size: it sits far back, so soft is right. */
export function Desktop({ className }: { className?: string }) {
    return (
        <div className={cn("relative select-none overflow-hidden rounded-[20px] border border-black/10 px-3 pb-[60px] pt-4 sm:px-8 sm:pb-[76px] sm:pt-8 lg:pb-[92px] lg:pt-12", className)}>
            <Photo src="/photos/shop.jpg" sizes="(min-width: 1242px) 640px, 60vw" wash priority />
            <Taskbar />
            <AdminVideo className="relative mx-auto max-w-[874px]" />
        </div>
    )
}

const app = "relative grid h-9 w-9 place-items-center rounded-[6px]"
const running = "after:absolute after:bottom-0 after:h-[3px] after:w-1.5 after:rounded-full after:bg-ink-subtle"

function Taskbar() {
    return (
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-center border-t border-white/40 bg-[#efeae2]/70 px-3 text-ink backdrop-blur-md">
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
