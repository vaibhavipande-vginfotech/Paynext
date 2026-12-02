import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container, Reveal } from "@/components/site/primitives"
import { Art } from "@/components/site/art"

// Inner-page hero: soft lavender panel with a rounded bottom; violet is used only as an accent.
// With `art` (or `aside`) it becomes a two-column, left-aligned hero; otherwise it is centred.
// `chips` renders a row of small pills under the lead, as on the template's Solutions page.
export default function PageHero({ eyebrow, title, highlight, lead, primary, secondary, chips, art, aside, children }) {
  const side = aside || (art && <Art kind={art} />)
  const center = !side
  return (
    <section className="pt-[63px]">
      <div className="hero-soft relative isolate overflow-hidden rounded-b-[2.5rem] border-b border-border pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/[0.05] scroll-drift" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-primary/[0.04] scroll-drift" />
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <Container className={`relative ${center ? "" : "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]"}`}>
          <div className={center ? "mx-auto max-w-4xl text-center" : "min-w-0"}>
            {eyebrow && (
              <Reveal as="p" className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand">{eyebrow}</Reveal>
            )}
            <Reveal as="h1" delay={0.08} className="mt-5 text-[2.2rem] leading-[1.08] text-foreground min-[400px]:text-[2.5rem] sm:text-5xl lg:text-[3.6rem]">
              {title}
              {highlight && <> <span className="text-brand-gradient">{highlight}</span></>}
            </Reveal>
            {lead && <Reveal as="p" delay={0.16} className={`mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg ${center ? "mx-auto" : ""}`}>{lead}</Reveal>}
            {chips?.length > 0 && (
              <ul className={`mt-7 flex flex-wrap gap-2 ${center ? "justify-center" : ""}`}>
                {chips.map((c, i) => (
                  <Reveal as="li" variant="scale" delay={0.22 + i * 0.04} key={c} className="rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border">
                    {c}
                  </Reveal>
                ))}
              </ul>
            )}
            {(primary || secondary) && (
              <Reveal delay={0.28} className={`mt-9 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
                {primary && (
                  <Link
                    href={primary.href}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px_rgba(123, 44, 191,0.5)] transition-transform hover:-translate-y-0.5"
                  >
                    {primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                {secondary && (
                  <Link
                    href={secondary.href}
                    className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
                  >
                    {secondary.label}
                  </Link>
                )}
              </Reveal>
            )}
          </div>
          {aside && <Reveal variant="right" delay={0.15} className="min-w-0">{aside}</Reveal>}
          {!aside && art && (
            <Reveal variant="right" delay={0.15} className="mx-auto w-full max-w-lg overflow-hidden rounded-[1.75rem] ring-1 ring-border shadow-[0_30px_70px_-30px_rgba(26,16,51,0.25)]">{side}</Reveal>
          )}
        </Container>
        {children && <Container className="relative">{children}</Container>}
      </div>
    </section>
  )
}
