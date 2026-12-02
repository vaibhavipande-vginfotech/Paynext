"use client"

import { motion, useReducedMotion } from "framer-motion"

// Illustration is uncovered from the bottom up the first time it scrolls into view.
// The outer box is what is watched for visibility (a fully clipped box would never count as
// "in view"), the inner box carries the clip.
export default function WipeReveal({ children, className = "" }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
    >
      <motion.div
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0% round 24px)" },
          shown: { clipPath: "inset(0% 0% 0% 0% round 24px)", transition: { duration: 1, ease: [0.65, 0, 0.35, 1] } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
