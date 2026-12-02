import Link from "next/link"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { Container } from "@/components/site/primitives"
import { brand, stats } from "@/lib/site-content"

// Home hero (Dec 2026, client feedback): calm light surface, one illustration.
// A short entrance plays once on load (CSS in globals.css, .hi-*), then everything stays still.
const uptime = stats.find((s) => s.label === "Platform Uptime")?.value
const volume = stats.find((s) => s.label === "Transaction Volume Processed")?.value

// Delay for the entrance, in milliseconds.
const d = (ms) => ({ "--d": `${ms}ms` })

// Illustration: payments dashboard with a card, a phone paying by QR and the networks the
// platform connects to (labels from the client documents).
function HeroIllustration() {
  const ink = { fill: "var(--art-ink)" }
  const card = { fill: "var(--art-card)", stroke: "var(--art-line)" }
  return (
    <svg viewBox="0 0 560 460" className="h-auto w-full" role="img" aria-label="PayNext payments dashboard with card and QR payments">
      <circle className="hi-pop" style={{ fill: "var(--ill-blob)", ...d(0) }} cx="300" cy="225" r="205" />

      {/* Dashboard window */}
      <g className="hi-pop" style={d(150)}>
        <rect x="70" y="60" width="400" height="280" rx="22" style={card} strokeWidth="2" />
        {[0, 1, 2].map((i) => <circle key={i} cx={96 + i * 15} cy="84" r="4.5" style={{ fill: "var(--ill-bar)" }} />)}
        <rect x="380" y="76" width="68" height="16" rx="8" fill="#E8FBEF" />
        <circle cx="393" cy="84" r="4" fill="#42BE5C" />
        <text x="402" y="88" fontSize="10" fontWeight="600" fill="#1E7A34">Live</text>

        <g className="hi-fade" style={d(450)}>
          <rect x="94" y="108" width="168" height="62" rx="12" style={{ fill: "var(--ill-tile)" }} />
          <text x="110" y="132" fontSize="11" style={{ fill: "var(--art-sub)" }}>Platform Uptime</text>
          <text x="110" y="156" fontSize="20" fontWeight="700" style={ink}>{uptime}</text>
        </g>
        <g className="hi-fade" style={d(550)}>
          <rect x="278" y="108" width="168" height="62" rx="12" style={{ fill: "var(--ill-tile)" }} />
          <text x="294" y="132" fontSize="11" style={{ fill: "var(--art-sub)" }}>Processed</text>
          <text x="294" y="156" fontSize="20" fontWeight="700" style={ink}>{volume}</text>
        </g>

        {[40, 58, 50, 76, 66, 94, 84, 108].map((h, i) => (
          <rect
            key={i}
            className="hi-grow"
            x={100 + i * 30}
            y={312 - h}
            width="18"
            height={h}
            rx="5"
            style={{ fill: i === 7 ? "var(--ill-accent)" : "var(--ill-bar)", ...d(600 + i * 60) }}
          />
        ))}
        <path className="hi-draw" style={d(900)} pathLength="1" d="M109 262 L139 248 L169 254 L199 230 L229 238 L259 206 L289 214 L319 190" stroke="#42BE5C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="hi-fade" style={d(1900)} cx="319" cy="190" r="5" fill="#42BE5C" />
        <circle cx="372" cy="250" r="27" fill="none" style={{ stroke: "var(--ill-bar)" }} strokeWidth="11" />
        <path className="hi-draw" pathLength="1" d="M372 223 a27 27 0 1 1 -25 37" fill="none" style={{ stroke: "var(--ill-accent)", ...d(1000) }} strokeWidth="11" />
      </g>

      {/* Card */}
      <g className="hi-left" style={d(500)}>
        <g className="hi-card-hover">
          <g transform="rotate(-9 130 370)">
            <rect x="30" y="318" width="200" height="124" rx="16" fill="#240046" />
            <rect x="30" y="318" width="200" height="124" rx="16" fill="url(#heroCard)" />
            <rect x="50" y="344" width="36" height="27" rx="5" fill="#D9D6E3" />
            <text x="50" y="410" fontSize="15" fontWeight="700" fill="#D9D6E3" letterSpacing="3">•••• 4821</text>
            <path d="M200 350 q8 10 0 20 M210 344 q14 16 0 32" stroke="#D9D6E3" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Phone paying by QR */}
      <g className="hi-right" style={d(650)}>
        <g className="hi-phone-hover">
          <rect x="420" y="190" width="118" height="232" rx="22" style={{ fill: "var(--art-device)" }} />
          <rect x="431" y="210" width="96" height="190" rx="12" fill="#FFFFFF" />
          <g transform="translate(446 232)">
            {Array.from({ length: 36 }, (_, i) => {
              const r = Math.floor(i / 6)
              const c = i % 6
              const corner = (r < 2 && c < 2) || (r < 2 && c > 3) || (r > 3 && c < 2)
              return corner || (r * 3 + c * 5) % 4 === 0 ? (
                <rect key={i} x={c * 11} y={r * 11} width="10" height="10" rx="2" fill="#1A1033" />
              ) : null
            })}
          </g>
          <g className="hi-pop" style={d(1500)}>
            <rect x="446" y="314" width="66" height="24" rx="12" fill="#42BE5C" />
            <path d="M468 326 l5 5 l10 -10" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="479" y="366" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1A1033">UPI</text>
        </g>
      </g>

      {/* Networks */}
      {["Visa", "Mastercard", "RuPay", "NPCI"].map((n, i) => (
        <g key={n} className="hi-up" style={d(300 + i * 90)}>
          <rect x={92 + i * 84} y="18" width={76} height="28" rx="14" style={card} />
          <text x={130 + i * 84} y="36" textAnchor="middle" fontSize="11" fontWeight="600" style={ink}>{n}</text>
        </g>
      ))}

      <defs>
        <linearGradient id="heroCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#240046" />
          <stop offset="1" stopColor="#3C096C" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function HomeHero() {
  return (
    <section className="pt-[63px]">
      <div className="hero-soft relative isolate overflow-hidden rounded-b-[2.5rem] border-b border-border pb-20 pt-12 sm:pb-24 sm:pt-16">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="hi-up inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border" style={d(0)}>
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--hero-tone)]" aria-hidden="true" /> Certified TSP · Visa · Mastercard · RuPay · NPCI
            </p>
            {/* PerseusPay tagline — Content Master Document */}
            <h1 className="hi-up mt-6 text-[2.6rem] leading-[1.05] text-foreground sm:text-5xl lg:text-[4rem]" style={d(80)}>
              One Switch. Every Channel. <span className="text-[var(--hero-tone)]">Total Control.</span>
            </h1>
            <p className="hi-up mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg" style={d(200)}>{brand.positioning}</p>
            <div className="hi-up mt-9 flex flex-wrap gap-3" style={d(320)}>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Schedule a consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                Core Platforms Overview
              </Link>
            </div>
          </div>
          <div className="hero-ill mx-auto w-full max-w-xl">
            <HeroIllustration />
          </div>
        </Container>
      </div>
    </section>
  )
}
