"use client"

import * as React from "react"
import { Check, ChevronDown, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Category } from "./data"

type Option = Category & { count: number }

/* Category dropdown with search. A native <select> can't show icons or a search
   box, so this is the ARIA combobox pattern: focus stays in the search field
   while the arrow keys move the highlighted option. */
export function CategorySelect({ options, value, onChange }: { options: Option[]; value: string; onChange: (slug: string) => void }) {
    const id = React.useId()
    const root = React.useRef<HTMLDivElement>(null)
    const trigger = React.useRef<HTMLButtonElement>(null)
    const list = React.useRef<HTMLUListElement>(null)
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState("")
    const [active, setActive] = React.useState(0)

    const selected = options.find((o) => o.slug === value) ?? options[0]
    const matches = options.filter((o) => o.name.toLowerCase().includes(query.trim().toLowerCase()))

    React.useEffect(() => {
        if (!open) return
        const onPointerDown = (e: PointerEvent) => {
            if (!root.current?.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener("pointerdown", onPointerDown)
        return () => document.removeEventListener("pointerdown", onPointerDown)
    }, [open])

    React.useEffect(() => {
        if (open) list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" })
    }, [open, active])

    const show = () => {
        setQuery("")
        setActive(Math.max(0, options.findIndex((o) => o.slug === value)))
        setOpen(true)
    }
    const close = () => {
        setOpen(false)
        trigger.current?.focus()
    }
    const pick = (slug: string) => {
        onChange(slug)
        close()
    }

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            e.preventDefault()
            close()
        } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault()
            if (matches[active]) pick(matches[active].slug)
        } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && matches.length) {
            e.preventDefault()
            setActive((active + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length)
        }
    }

    return (
        <div
            ref={root}
            className="relative z-20 w-full shrink-0 sm:w-[260px]"
            onBlur={(e) => {
                // Tabbing out closes it. A null target is a click on something unfocusable, handled above.
                if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
            }}
        >
            <button
                ref={trigger}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={`Filter designs by category: ${selected.name}`}
                onClick={() => (open ? close() : show())}
                onKeyDown={(e) => {
                    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
                        e.preventDefault()
                        show()
                    }
                }}
                className="flex w-full items-center gap-2.5 rounded-full border border-[#D9DCD3] bg-white px-4 py-2.5 text-left text-[14px] font-medium transition-colors hover:bg-[#F6F7F3]"
            >
                <selected.icon className="h-4 w-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{selected.name}</span>
                <span className="text-[12px] tabular-nums text-[#6B6F66]">{selected.count}</span>
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-[#5C6058] transition-transform", open && "rotate-180")} />
            </button>

            {open && (
                <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#E4E6DF] bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.35)]">
                    <div className="flex items-center gap-2.5 border-b border-[#EEF0EA] px-4">
                        <Search className="h-4 w-4 shrink-0 text-[#6B6F66]" />
                        {/* 16px text on phones: anything smaller makes iOS zoom in on focus. */}
                        <input
                            autoFocus
                            type="text"
                            role="combobox"
                            aria-label="Search categories"
                            aria-expanded
                            aria-controls={`${id}-list`}
                            aria-autocomplete="list"
                            aria-activedescendant={matches[active] ? `${id}-${matches[active].slug}` : undefined}
                            autoComplete="off"
                            placeholder="Search categories"
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value)
                                setActive(0)
                            }}
                            onKeyDown={onKeyDown}
                            className="w-full min-w-0 bg-transparent py-3 text-[16px] outline-none placeholder:text-[#6B6F66] sm:text-[14px]"
                        />
                    </div>
                    <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Design categories" className="max-h-[280px] overflow-y-auto p-1.5">
                        {matches.map((o, i) => (
                            <li
                                key={o.slug}
                                id={`${id}-${o.slug}`}
                                role="option"
                                aria-selected={o.slug === value}
                                data-active={i === active}
                                // Keeps focus in the search field, so blur doesn't close the list before the click lands.
                                onMouseDown={(e) => e.preventDefault()}
                                onMouseMove={() => i !== active && setActive(i)}
                                onClick={() => pick(o.slug)}
                                className={cn("flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[14px]", i === active && "bg-[#F3F4F0]", o.slug === value && "font-medium")}
                            >
                                <o.icon className="h-4 w-4 shrink-0 text-[#3A3D37]" />
                                <span className="min-w-0 flex-1 truncate">{o.name}</span>
                                {o.slug === value && <Check className="h-4 w-4 shrink-0" />}
                                <span className="text-[12px] tabular-nums text-[#6B6F66]">{o.count}</span>
                            </li>
                        ))}
                    </ul>
                    {matches.length === 0 && (
                        <p role="status" className="px-4 pb-4 pt-1 text-[13px] text-[#6B6F66]">
                            No category matches “{query.trim()}”.
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}
