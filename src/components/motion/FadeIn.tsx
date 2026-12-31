"use client"

import { motion } from "framer-motion"

type Props = {
    children: React.ReactNode
    delay?: number
}

export default function FadeIn({ children, delay = 0 }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay,
            }}
        >
            {children}
        </motion.div>
    )
}
