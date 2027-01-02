import type { ReactNode } from "react"
import Image from "next/image"
import localFont from "next/font/local"
import {
    Activity,
    ArrowLeft,
    BatteryMedium,
    CircleCheck,
    Copy,
    Ellipsis,
    MessageCircle,
    Mic,
    Package,
    Pencil,
    Phone,
    PhoneMissed,
    RefreshCw,
    Signal,
    TriangleAlert,
    Truck,
    Undo2,
    User,
    Wifi,
    type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* Screens of the Seltrax mobile app with sample data. Font, colours, sizes and
   icons are the app's own (apps/mobile, OrderDetailScreen), laid out at its
   360 px width and scaled down to fit the phone. */
const nunito = localFont({
    src: [
        { path: "../../app/fonts/Nunito-400.woff2", weight: "400" },
        { path: "../../app/fonts/Nunito-600.woff2", weight: "600" },
        { path: "../../app/fonts/Nunito-700.woff2", weight: "700" },
    ],
    preload: false,
})

const WIDTH = 360
const SHOWN = 252

export function AppScreen({ className, children }: { className?: string; children: ReactNode }) {
    return (
        <div
            className={cn(nunito.className, "relative flex origin-top-left flex-col overflow-hidden text-[14px] font-normal leading-[20px] tracking-normal text-[#1B1B1B]", className)}
            style={{ width: WIDTH, height: `${(WIDTH / SHOWN) * 100}%`, transform: `scale(${SHOWN / WIDTH})` }}
        >
            {children}
        </div>
    )
}

export function StatusBar({ time, className }: { time: string; className?: string }) {
    return (
        <p className={cn("relative flex h-[46px] shrink-0 items-center justify-between px-7 pt-1.5 text-[14px] font-semibold text-[#5b5b5b]", className)}>
            {time}
            <span className="absolute left-1/2 top-[13px] h-[22px] w-[22px] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1.5">
                <Wifi className="h-4 w-4" />
                <Signal className="h-4 w-4" />
                <BatteryMedium className="h-5 w-5" />
            </span>
        </p>
    )
}

/* The app's icon, as on the Play Store. */
export function AppIcon({ className }: { className?: string }) {
    return (
        <span className={cn("grid shrink-0 place-items-center bg-[#E6F4FE]", className)}>
            <svg viewBox="350 279 380 522" className="h-[52%]" aria-hidden>
                <path d="M564 279v213h166L516 801V587H350Z" fill="#2F5FDF" />
            </svg>
        </span>
    )
}

/* A button where the screen can be used, plain text where it only plays. */
function Tap({ onClick, label, className, children }: { onClick?: () => void; label?: string; className?: string; children: ReactNode }) {
    if (!onClick) return <span className={className}>{children}</span>
    return (
        <button type="button" aria-label={label} onClick={onClick} className={className}>
            {children}
        </button>
    )
}

const label = "text-[12px] font-semibold uppercase leading-[16px] tracking-[0.4px] text-[#737373]"
export const arrive = "transition duration-300 ease-out starting:translate-y-2 starting:opacity-0"

function Card({ title, icon: Icon, action, className, children }: { title?: string; icon?: LucideIcon; action?: string; className?: string; children: ReactNode }) {
    return (
        <div className={cn("mx-4 mt-2.5 rounded-[14px] border border-black/[0.08] bg-white p-4", className)}>
            {title && (
                <p className={cn(label, "mb-2.5 flex items-center gap-1.5")}>
                    {Icon && <Icon className="h-3.5 w-3.5" />} {title}
                    {action && <span className="ml-auto text-[13px] font-bold normal-case tracking-normal text-[#2B7FFF]">{action}</span>}
                </p>
            )}
            {children}
        </div>
    )
}

function Badge({ color, children }: { color: string; children: ReactNode }) {
    return (
        <span className="mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold leading-[16px]" style={{ color, background: `${color}1A` }}>
            {children}
        </span>
    )
}

export type Event = [message: string, time: string, icon: LucideIcon]

export function Timeline({ events }: { events: Event[] }) {
    return (
        <Card title="Timeline" icon={Activity}>
            {events.map(([message, time, Icon], i) => (
                <div key={message} className={cn("relative flex gap-3", i < events.length - 1 && "pb-3.5", arrive)}>
                    {i < events.length - 1 && <span className="absolute bottom-0.5 left-[14px] top-[30px] w-px bg-black/10" />}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/[0.08] bg-black/[0.04]">
                        <Icon className="h-[13px] w-[13px] text-[#2B7FFF]" />
                    </span>
                    <span>
                        <span className="block text-[13px] font-semibold leading-[17px]">{message}</span>
                        <span className="block text-[11px] leading-[15px] text-[#737373]">{time}</span>
                    </span>
                </div>
            ))}
        </Card>
    )
}

/* The order page: header, status, whatever is passed in, and the bar at the bottom. */
export function OrderPage({
    time,
    status,
    color,
    alert,
    secondary: Secondary,
    secondaryLabel,
    primary,
    pressed,
    toast,
    onPrimary,
    onBack,
    children,
}: {
    time: string
    status: string
    color: string
    alert?: ReactNode
    secondary: LucideIcon
    secondaryLabel: string
    primary?: string
    pressed?: boolean
    toast?: string
    onPrimary?: () => void
    onBack?: () => void
    children: ReactNode
}) {
    return (
        <AppScreen className="bg-[#f5f5f7]">
            <StatusBar time={time} />
            <p className="relative flex h-[52px] shrink-0 items-center justify-center gap-1.5 border-b border-black/[0.08] text-[16px] font-bold">
                <Tap onClick={onBack} label="Back to orders" className="absolute left-2 grid h-10 w-10 place-items-center">
                    <ArrowLeft className="h-5 w-5" />
                </Tap>
                #1042 <Copy className="h-[13px] w-[13px] text-[#737373]" />
            </p>
            {alert && (
                <p className="mx-4 mt-4 flex gap-2 rounded-[12px] border border-[#F59E0B]/35 bg-[#F59E0B]/[0.12] p-3 text-[13px] leading-[19px] text-[#B45309]">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{alert}</span>
                </p>
            )}
            <Card className={alert ? undefined : "mt-4"}>
                <div className="flex justify-between">
                    <span>
                        <span className={cn(label, "block")}>Order status</span>
                        <Badge color={color}>{status}</Badge>
                    </span>
                    <span className="text-right">
                        <span className={cn(label, "block")}>Payment</span>
                        <Badge color="#F59E0B">
                            Pending <Pencil className="h-[11px] w-[11px]" />
                        </Badge>
                    </span>
                </div>
                <p className="mt-3 text-[12px] leading-[16px] text-[#737373]">Placed Dec 12, 2026, 10:21 AM</p>
            </Card>
            {children}
            <div className="absolute inset-x-0 bottom-0 flex gap-2.5 border-t border-black/[0.08] bg-white px-4 pb-7 pt-3 font-bold">
                <span className={cn("flex h-[46px] items-center justify-center gap-1.5 rounded-[12px] border border-black/[0.08] px-4", !primary && "flex-1")}>
                    <Secondary className="h-[18px] w-[18px]" /> {secondaryLabel}
                </span>
                {primary && <Tap onClick={onPrimary} className={cn("relative grid h-[46px] flex-1 place-items-center rounded-[12px] bg-[#2B7FFF] text-white transition duration-150", pressed && "scale-[0.97] opacity-80")}>
                    {primary}
                    {onPrimary && <span className="demo-next" />}
                </Tap>}
                <span className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-black/60" />
            </div>
            {toast && (
                <p className={cn("absolute inset-x-6 bottom-[100px] flex items-center gap-2 rounded-[12px] bg-[#111]/[0.92] px-3.5 py-3 text-[13px] font-semibold text-white", arrive)}>
                    <CircleCheck className="h-4 w-4" /> {toast}
                </p>
            )}
        </AppScreen>
    )
}

function SummaryRow({ name, value, bold }: { name: string; value: string; bold?: boolean }) {
    return (
        <span className={cn("flex items-center justify-between py-[3px]", bold ? "font-bold" : "font-semibold")}>
            <span className={cn("text-[13px]", !bold && "font-normal text-[#737373]")}>{name}</span>
            {value}
        </span>
    )
}

/* The order with its details, its WhatsApp button, the chat, and the order
   again, confirmed. The toast leaves at the end, so the total stays readable. */
export function ConfirmScreen({ beat }: { beat: number }) {
    if (beat === 2 || beat === 3) return <Chat answered={beat === 3} />
    return <OrderDetails confirmed={beat > 3} toast={beat === 4} messaging={beat === 1} />
}

export function OrderDetails({ confirmed, toast, messaging, onConfirm, onBack }: { confirmed: boolean; toast?: boolean; messaging?: boolean; onConfirm?: () => void; onBack?: () => void }) {
    return (
        <OrderPage
            time="10:24"
            status={confirmed ? "Confirmed" : "Pending"}
            color={confirmed ? "#3B82F6" : "#F59E0B"}
            secondary={Ellipsis}
            secondaryLabel="More"
            primary={confirmed ? "Mark Processing" : "Confirm Order"}
            toast={toast ? "Order status updated to CONFIRMED" : undefined}
            onPrimary={confirmed ? undefined : onConfirm}
            onBack={onBack}
        >
            <Card title="Customer" icon={User} action="Edit">
                <span className="block text-[11px] font-semibold leading-[15px] tracking-[0.3px] text-[#737373]">Name</span>
                <span className="flex items-center justify-between font-bold">
                    Hina Raza <Copy className="h-3.5 w-3.5 text-[#737373]" />
                </span>
                <span className="mt-2 flex items-center gap-2">
                    <span className="flex-1">
                        <span className="block text-[11px] font-semibold leading-[15px] tracking-[0.3px] text-[#737373]">Phone</span>
                        0300 1234567
                    </span>
                    <Copy className="mr-1 h-3.5 w-3.5 text-[#737373]" />
                    <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-black/[0.04]">
                        <Phone className="h-[15px] w-[15px] text-[#2B7FFF]" />
                    </span>
                    <span className={cn("grid h-[34px] w-[34px] place-items-center rounded-full bg-black/[0.04] transition duration-150", messaging && "scale-90 bg-[#10B981]/25")}>
                        <MessageCircle className="h-[15px] w-[15px] text-[#10B981]" />
                    </span>
                </span>
                <span className="mt-2 flex items-center gap-2 border-t border-black/[0.08] pt-2">
                    <span className="flex-1">
                        <span className="block text-[11px] font-semibold leading-[15px] tracking-[0.3px] text-[#737373]">Shipping address</span>
                        House 12, Street 4, Gulberg, Lahore
                    </span>
                    <Copy className="h-3.5 w-3.5 text-[#737373]" />
                </span>
            </Card>
            <Card title="Items (1)" icon={Package} action="Edit">
                <span className="flex items-center gap-3">
                    <Image src="/photos/shawl.jpg" alt="" width={48} height={48} sizes="48px" className="h-12 w-12 rounded-[10px] object-cover" />
                    <span className="flex-1">
                        <span className="block font-semibold">Handwoven shawl</span>
                        <span className="block text-[12px] leading-[16px] text-[#737373]">Rs 4,999 × 1</span>
                    </span>
                    <span className="font-bold">Rs 4,999</span>
                </span>
            </Card>
            <Card title="Summary">
                <SummaryRow name="Shipping" value="Rs 0" />
                <span className="my-1 block h-px bg-black/[0.08]" />
                <SummaryRow name="Total" value="Rs 4,999" bold />
            </Card>
        </OrderPage>
    )
}

export function Chat({ answered }: { answered: boolean }) {
    return (
        <AppScreen className="bg-[#efeae2] text-[15px]">
            <div className="bg-white">
                <StatusBar time="10:24" />
                <p className="flex items-center gap-3 px-4 pb-3">
                    <ArrowLeft className="h-5 w-5" />
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#dfe5e7] text-[#8696a0]">
                        <User className="h-5 w-5" />
                    </span>
                    <span className="text-[16px] font-bold">Hina Raza</span>
                    <Phone className="ml-auto h-5 w-5" />
                </p>
            </div>
            <div className="flex-1 space-y-2.5 p-4">
                <div className="ml-auto w-fit max-w-[88%] space-y-2.5 rounded-[12px] rounded-tr-[3px] bg-[#d9fdd3] px-3 py-2">
                    <p>Hi Hina, this is Mehr Studio. Please confirm your order:</p>
                    <p>
                        <b className="font-bold">Order #1042</b>
                        <br />
                        Handwoven shawl × 1
                        <br />
                        Total: Rs 4,999, cash on delivery
                    </p>
                    <p>
                        <b className="font-bold">Deliver to</b>
                        <br />
                        House 12, Street 4, Gulberg, Lahore
                    </p>
                    <p>Shall we send it?</p>
                </div>
                {answered && <p className={cn("w-fit rounded-[12px] rounded-tl-[3px] bg-white px-3 py-2", arrive)}>Yes, please send it.</p>}
            </div>
            <div className="flex gap-2 p-3 pb-7">
                <span className="flex h-11 flex-1 items-center rounded-full bg-white px-4 text-[#8696a0]">Message</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1fa855] text-white">
                    <Mic className="h-5 w-5" />
                </span>
            </div>
        </AppScreen>
    )
}

const refusal = { time: "16:12", date: "Tue, Dec 15", title: "Order #1042 was refused", body: "Hina Raza didn't pick up the call, as reported by TCS." }

export function LockScreen({ beat, notice = refusal }: { beat: number; notice?: typeof refusal }) {
    return (
        <AppScreen className="bg-ink text-white">
            <Image src="/photos/lake.jpg" alt="" fill sizes="400px" className="object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.3),transparent_60%)]" />
            <StatusBar time={notice.time} className="text-white" />
            <p className="relative mt-10 text-center text-[92px] font-semibold leading-[92px] tracking-[-2px]">{notice.time}</p>
            <p className="relative mt-2 text-center text-[17px] font-semibold">{notice.date}</p>
            {beat > 0 && (
                <div className={cn("relative mx-3.5 mt-12 flex gap-3 rounded-[24px] bg-white/95 p-4 text-[#1B1B1B] transition duration-500 ease-out starting:-translate-y-8 starting:opacity-0", beat > 1 && "scale-[0.97]")}>
                    <AppIcon className="h-10 w-10 rounded-full" />
                    <span className="min-w-0 flex-1">
                        <span className="block text-[12px] leading-[16px] text-[#737373]">Seltrax · now</span>
                        <span className="block text-[15px] font-bold leading-[20px]">{notice.title}</span>
                        <span className="mt-0.5 block text-[14px] leading-[19px] text-[#4b4b4b]">{notice.body}</span>
                    </span>
                </div>
            )}
            <span className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/80" />
        </AppScreen>
    )
}

const refused: Event[] = [
    ["Customer didn't pick up the call", "just now", PhoneMissed],
    ["Booked with TCS", "2 days ago", Truck],
    ["Order confirmed", "3 days ago", CircleCheck],
]

export function RefusedScreen({ beat }: { beat: number }) {
    const asked = beat > 1

    return (
        <OrderPage
            time="16:12"
            status="Shipped"
            color="#06B6D4"
            alert={
                <>
                    <b className="font-bold">Refused.</b> Hina Raza didn&apos;t pick up the rider&apos;s call. Try the delivery again, or reject it and get the parcel back.
                </>
            }
            secondary={Undo2}
            secondaryLabel="Reject"
            primary="Reattempt"
            pressed={beat === 1}
            toast={asked ? "Reattempt request sent to TCS" : undefined}
        >
            <Timeline events={asked ? [["Reattempt requested", "just now", RefreshCw], ...refused] : refused} />
        </OrderPage>
    )
}
