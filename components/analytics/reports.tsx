"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Container, Reveal, SectionBadge, h2Class, leadClass, sectionClass } from "@/components/home/ui"
import { Line, series } from "./chart"
import { groups, reportCount } from "./reports-data"

/* Every report in the admin: pick a question, see the report that answers it. */
export function Reports() {
    const [[group, report], setPicked] = React.useState<[number, number]>([1, 0])
    const preview = React.useRef<HTMLDivElement>(null)
    // On a phone the report sits under the list, so bring it into view.
    const pick = (i: number) => {
        setPicked([group, i])
        const box = preview.current?.getBoundingClientRect()
        if (!box || box.top < window.innerHeight * 0.6) return
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollBy({ top: box.top - 90, behavior: calm ? "auto" : "smooth" })
    }
    const shown = groups[group].reports[report]
    const values = React.useMemo(() => series(30, group * 7 + report + 3, shown.trend ?? 0.45), [group, report, shown])

    return (
        <section className={cn(sectionClass, "pt-0 sm:pt-0 lg:pt-0")}>
            <Container>
                <Reveal>
                    <SectionBadge>Reports</SectionBadge>
                    <h2 className={h2Class}>
                        Ask a question.
                        <br />
                        There&apos;s a report for it.
                    </h2>
                    <p className={cn(leadClass, "mx-auto mt-4 max-w-[560px] text-balance text-center")}>All {reportCount} are included, for any dates you pick.</p>
                </Reveal>
                <Reveal delay={0.08} className="mt-9 rounded-[28px] border border-line p-[11px] lg:mt-[50px]">
                    <div role="group" aria-label="Report type" className="flex gap-1 overflow-x-auto p-1 [scrollbar-width:none] sm:flex-wrap">
                        {groups.map((g, i) => (
                            <button
                                key={g.name}
                                type="button"
                                aria-pressed={i === group}
                                onClick={() => setPicked([i, 0])}
                                className={cn("inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] px-3.5 text-[14px] font-medium transition-colors", i === group ? "bg-ink text-white" : "text-ink-subtle hover:bg-sunken hover:text-ink")}
                            >
                                {g.name} <span className={cn("text-[12px] tabular-nums", i === group ? "text-white/60" : "text-ink-faint")}>{g.reports.length}</span>
                            </button>
                        ))}
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-3 lg:grid-cols-[400px_minmax(0,1fr)]">
                        <ul className="space-y-1 p-1 lg:min-h-[484px]">
                            {groups[group].reports.map((r, i) => (
                                <li key={r.name}>
                                    <button
                                        type="button"
                                        aria-pressed={i === report}
                                        onClick={() => pick(i)}
                                        className={cn("relative w-full rounded-[14px] border px-4 py-[11px] text-left transition-colors", i === report ? "border-ink bg-white" : "border-transparent hover:bg-surface")}
                                    >
                                        <span className="block text-[15px] font-medium leading-[21px]">{r.answers}</span>
                                        <span className="block text-[13px] leading-[18px] text-ink-subtle">{r.name}</span>
                                        {i === report && <span aria-hidden className="absolute -right-[18px] top-1/2 hidden h-[2px] w-[18px] bg-ink lg:block" />}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div ref={preview} className="min-w-0 rounded-[18px] border border-[#e8eaed] bg-[#f2f3f6] p-3 sm:p-5">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={shown.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                                    <p className="text-[12px] text-ink-subtle">Analytics / Reports / {groups[group].name}</p>
                                    <h3 className="mt-0.5 text-[18px] leading-[24px]">{shown.name}</h3>
                                    <div className="mt-3 rounded-[12px] border border-line bg-white">
                                        <p className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line px-4 py-3 text-[13px] font-medium">
                                            {shown.metric} <span className="text-[19px] font-semibold tabular-nums">{shown.total}</span>
                                        </p>
                                        <div className="p-4">
                                            <div className={cn("relative", shown.rows.length ? "h-[130px]" : "h-[290px]")}>
                                                <Line values={values} />
                                            </div>
                                        </div>
                                    </div>
                                    {shown.rows.length > 0 && (
                                        <div className="mt-2.5 overflow-x-auto rounded-[12px] border border-line bg-white px-4 py-1.5">
                                            <table className="w-full text-[13px]">
                                                <thead>
                                                    <tr className="text-ink-subtle">
                                                        {shown.columns.map((c, i) => (
                                                            <th key={c} scope="col" className={cn("whitespace-nowrap py-2 font-medium", i === 0 ? "text-left" : "pl-4 text-right")}>{c}</th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {shown.rows.map((row) => (
                                                        <tr key={String(row[0])} className="border-t border-line-soft">
                                                            {row.map((cell, i) => (
                                                                <td key={i} className={cn("py-2 tabular-nums", i === 0 ? "font-medium" : "whitespace-nowrap pl-4 text-right", String(cell).startsWith("−") && "text-[#c0362c]")}>{cell}</td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </Reveal>
                <p className="mt-4 text-center text-[13px] text-ink-subtle">Sample figures.</p>
            </Container>
        </section>
    )
}
