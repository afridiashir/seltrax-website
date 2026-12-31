"use client"

import type { CSSProperties, ReactNode } from "react"
import { motion } from "framer-motion"

/* Fade-up on scroll. Reduced-motion users get the opacity fade only (see MotionProvider). */
export function Reveal({
    children,
    className,
    delay = 0,
    style,
}: {
    children: ReactNode
    className?: string
    delay?: number
    style?: CSSProperties
}) {
    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    )
}
