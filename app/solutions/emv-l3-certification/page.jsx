import { CreditCard, Smartphone, TabletSmartphone, Landmark, Store, Check } from "lucide-react"
import { Container, Eyebrow, Reveal, IconTile } from "@/components/site/primitives"
import PageHero from "@/components/site/page-hero"
import CtaBand from "@/components/site/cta-band"
import { pageMeta } from "@/lib/seo"

// Content: PayNext-EMV-L3-Certifications.pdf (client, Dec 2026), verbatim. No wording added beyond the mockup.
export const metadata = pageMeta("/solutions/emv-l3-certification", {
  title: "EMV L3 Certification | PayNext",
  description:
    "PayNext takes your acceptance devices through end-to-end EMV Level 3 certification: terminal, payment application and acquirer host tested together, so you can launch on every major card network with confidence.",
})

const devices = [
  { icon: CreditCard, name: "POS", desc: "Countertop and wireless card terminals for retail and enterprise merchants." },
  { icon: Smartphone, name: "mPOS", desc: "Card readers paired with a phone or tablet for small and on-the-move merchants." },
  { icon: TabletSmartphone, name: "SPOS", desc: "Android Smart POS terminals running payment and value-added apps on one device." },
  { icon: Landmark, name: "ATM", desc: "Cash withdrawal, balance enquiry and PIN services on bank and white-label ATMs." },
  { icon: Store, name: "Micro ATM", desc: "Assisted cash-out and banking terminals for BC agents and rural networks." },
]

const schemes = [
  { name: "Visa", sub: "VSDC · payWave" },
  { name: "Mastercard", sub: "M/Chip · Contactless" },
  { name: "RuPay", sub: "Contact · qSPARC" },
  { name: "Discover", sub: "D-PAS" },
  { name: "UnionPay", sub: "UICS · QuickPass" },
  { name: "JCB", sub: "J/Smart · J/Speedy" },
  { name: "Amex", sub: "AEIPS · ExpressPay" },
]

const steps = [
  { n: "01", title: "Readiness & gap analysis", desc: "Review terminal, kernel (L1/L2) approvals, application and host configuration against each scheme's requirements." },
  { n: "02", title: "Test plan & configuration", desc: "Scheme registration, test-case selection, terminal parameters (TAC, CVM, floor limits) and test card profiles." },
  { n: "03", title: "Pre-certification runs", desc: "Dry runs with scheme test tools and cards to catch and fix failures before formal testing." },
  { n: "04", title: "Formal execution & submission", desc: "Final test execution, log capture and report submission to the scheme, with follow-up on any observations." },
  { n: "05", title: "Approval & L3 certificate", desc: "Scheme review of the test results and issue of the EMV L3 certification approval." },
]

const tests = [
  "Contact chip, contactless and magstripe fallback",
  "Online PIN, offline PIN, signature and No-CVM flows",
  "Terminal Action Codes, CVM lists and floor limits",
  "Host and switch message validation on PerseusPay",
  "Re-certification for app, kernel or host changes",
]

export default function EmvL3Page() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="EMV L3 Certification."
        highlight="Every Device. Every Scheme."
        lead="PayNext takes your acceptance devices through end-to-end EMV Level 3 certification: terminal, payment application and acquirer host tested together, so you can launch on every major card network with confidence."
        primary={{ label: "Start your certification", href: "/contact" }}
        secondary={{ label: "All solutions", href: "/solutions" }}
      />

      {/* Devices we certify */}
      <section className="py-24">
        <Container>
          <Reveal className="text-center">
            <Eyebrow>Devices we certify</Eyebrow>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {devices.map((d, i) => (
              <Reveal key={d.name} delay={(i % 5) * 0.05} className="hover-card flex flex-col rounded-3xl border border-border bg-card p-6">
                <IconTile icon={d.icon} />
                <h2 className="mt-5 text-lg font-semibold text-foreground">{d.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Card schemes covered */}
      <section className="surface-lavender py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <Eyebrow>Card schemes covered</Eyebrow>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Contact and contactless L3 test suites for global and domestic networks.
              </p>
            </Reveal>
            <Reveal variant="scale" className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-brand ring-1 ring-border">
              <Check className="h-3.5 w-3.5 text-growth" aria-hidden="true" /> 7 schemes
            </Reveal>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {schemes.map((s, i) => (
              <Reveal key={s.name} delay={(i % 4) * 0.05} className="hover-card rounded-2xl border border-border bg-card p-6 text-center">
                <p className="text-lg font-bold text-foreground">{s.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.sub}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How certification works */}
      <section className="py-24">
        <Container>
          <Reveal>
            <Eyebrow>How certification works</Eyebrow>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal key={s.n} variant={i % 2 ? "right" : "left"} delay={(i % 2) * 0.08} className="hover-card flex gap-5 rounded-3xl border border-border bg-card p-8">
                <span className="text-sm font-bold text-platinum">{s.n}</span>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{s.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* What we test */}
      <section className="surface-lavender py-24">
        <Container>
          <Reveal className="text-center">
            <Eyebrow>What we test</Eyebrow>
          </Reveal>
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-border bg-card p-8 sm:p-10">
            <ul className="space-y-4">
              {tests.map((t) => (
                <li key={t} className="flex gap-3 text-sm font-medium text-foreground sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-growth">
                    <Check className="h-3 w-3 text-white dark:text-[#10002B]" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-border pt-6 text-lg font-semibold italic text-brand">Certify once. Accept everywhere.</p>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
