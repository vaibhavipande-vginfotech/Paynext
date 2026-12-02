"use client"

import { motion, useReducedMotion } from "framer-motion"

const EASE = [0.22, 1, 0.36, 1]

// Section title that reveals word by word the first time it scrolls into view.
// Text is unchanged: the words are only wrapped so each can rise in turn.
// Screen readers get the plain sentence via aria-label; reduced-motion users see it at once.
export default function WordReveal({ as = "h2", text, highlight, className = "" }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const words = [
    ...String(text).split(" ").filter(Boolean).map((w) => ({ w, hi: false })),
    ...(highlight ? String(highlight).split(" ").filter(Boolean).map((w) => ({ w, hi: true })) : []),
  ]
  const label = highlight ? `${text} ${highlight}` : String(text)

  return (
    <Tag
      className={className}
      aria-label={label}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
    >
      {words.map(({ w, hi }, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${hi ? "text-brand-gradient" : ""}`}
            variants={{
              hidden: { y: "105%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: 0.6, ease: EASE } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  )
}
