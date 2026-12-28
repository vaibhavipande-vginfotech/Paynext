import Link from "next/link"
import { ArrowRight, ClipboardList, LayoutDashboard, LineChart, Car, ShieldAlert, Network, Landmark, ShieldCheck, BadgeCheck } from "lucide-react"
import { Container, Eyebrow, Reveal, IconTile } from "@/components/site/primitives"
import PageHero from "@/components/site/page-hero"
import CtaBand from "@/components/site/cta-band"
import { pageMeta } from "@/lib/seo"

// Content: "VISTA page redesign.pdf" (client, Dec 2026), verbatim. Nothing added beyond the mockup.
// RuPay aligned to the site-wide change (Visa, Mastercard, NPCI, American Express); "Live" badge omitted per the change doc.
export const metadata = pageMeta("/platform/vista", {
  title: "VISTA — One suite to run your acquiring and issuance business | PayNext",
  description:
    "VISTA brings together two purpose-built platforms. VISTA AMS covers merchant acquiring, from onboarding and field service to settlement, disputes, profitability and fraud. VISTA IMS covers card issuance, from customer onboarding to card controls and disputes.",
})

const suite = [
  {
    tag: "VISTA AMS",
    name: "Acquiring Management System",
    desc: "Run the full merchant acquiring lifecycle: onboarding, inventory, field support, transactions, settlement, disputes, transaction-level economics, NETC and fraud monitoring.",
    href: "#ams",
    label: "Explore VISTA AMS",
  },
  {
    tag: "VISTA IMS",
    name: "Issuance Management System",
    desc: "Launch and manage card programmes end to end: customer onboarding, instant, virtual and physical cards, card controls, money add, transaction monitoring and disputes.",
    href: "#ims",
    label: "Explore VISTA IMS",
  },
]

const amsModules = [
  {
    n: "01", name: "NrollMe", icon: ClipboardList,
    tagline: "Complete merchant onboarding, inventory and field-service management.",
    desc: "Onboard merchants your way, manage every device in the field, and resolve merchant issues fast with tickets routed to field engineers on a mobile app.",
    dashboards: ["Merchant onboarding", "Tickets pending & closed", "Inventory availability"],
    features: [
      { title: "Flexible merchant onboarding", desc: "Onboard a single merchant by data entry, many at once by bulk upload, or automatically through APIs." },
      { title: "Multi-bank & TSP ready", desc: "Onboard and manage merchants of other banks and TSPs on the same platform, without any hassle." },
      { title: "Document management", desc: "A complete document management system for merchant KYC and onboarding records." },
      { title: "Inventory management", desc: "Track every asset used in your POS and UPI business: POS terminals, sound boxes, SIM cards, paper rolls, cradles and more." },
      { title: "Tickets & field service", desc: "Merchants call customer support to raise a ticket. The ticket is assigned to a field engineer, who manages it on the NrollMe mobile app and visits the merchant to fix the problem on site." },
    ],
  },
  {
    n: "02", name: "M-Portal", icon: LayoutDashboard,
    tagline: "Transactions, settlement and dispute management in one portal.",
    desc: "Give merchants and aggregators full visibility of their transactions and settlements, and manage every dispute from first request to final ruling.",
    dashboards: ["Successful transactions", "Business declines", "Technical declines"],
    features: [
      { title: "Transaction view", desc: "Search and view every transaction in one place." },
      { title: "Settlement visibility", desc: "Complete visibility of settlement for merchants and aggregators." },
      { title: "End-to-end dispute management", desc: "Manage disputes from retrieval request to arbitration, with complete documents at every stage." },
    ],
    flow: ["Retrieval request", "Chargeback", "Pre-arbitration", "Arbitration"],
  },
  {
    n: "03", name: "Zindagi-O", icon: LineChart,
    tagline: "The complete life cycle and true economics of every transaction.",
    desc: "Trace any transaction from the moment it happens to its final settlement, refund or chargeback, and see exactly what it earned and what it cost.",
    features: [
      { title: "Transaction-level interchange", desc: "Interchange calculated for each individual transaction." },
      { title: "Switching cost per transaction", desc: "See the switching cost of every single transaction." },
      { title: "Merchant-level profitability", desc: "Know which merchants make you money and which don't." },
      { title: "Bank & aggregator profitability", desc: "Profitability rolled up at bank and aggregator level." },
      { title: "Hold & release tracking", desc: "Full information on transactions that were put on hold and when they were released." },
    ],
    steps: ["Transaction happens", "Staging done", "Settled to merchant", "Refund received", "Refund processed", "Chargeback received"],
  },
  {
    n: "04", name: "NETC-Portal", icon: Car,
    tagline: "Everything you need to run NETC (FASTag) acquiring.",
    bullets: ["Onboarding of NETC merchants", "Transaction monitoring of NETC transactions", "NETC dispute management", "A range of NETC reports"],
  },
  {
    n: "05", name: "Vu360", icon: ShieldAlert,
    tagline: "Rule-based fraud risk management for banks and fintechs.",
    desc: "A complete rule-based engine that monitors transactions and takes the right action based on the nature of each transaction.",
    flow: ["Transaction", "Rules engine", "Alert", "Hold"],
  },
]

const imsFeatures = [
  { title: "Customer onboarding", desc: "Onboard cardholders quickly and capture their details in one flow." },
  { title: "Insta card creation & management", desc: "Create and manage instant cards." },
  { title: "Virtual cards", desc: "Issue virtual cards that customers can start using straight away." },
  { title: "Physical cards & card inventory", desc: "Generate physical cards and manage card stock." },
  { title: "Profile management", desc: "Maintain and update customer and card profiles." },
  { title: "Block & re-issue", desc: "Block lost or compromised cards and re-issue replacements." },
  { title: "Card controls", desc: "Manage controls on each card." },
  { title: "Money add", desc: "Load funds onto cards." },
  { title: "Transaction monitoring", desc: "Monitor card transactions as they happen." },
  { title: "Dispute management", desc: "Complete dispute management for cardholder claims." },
  { title: "Reports", desc: "A range of operational and business reports." },
  { title: "One Issuance back office", desc: "Onboarding, cards, controls, money and disputes, all in one system." },
]

const ecosystem = [
  { icon: Network, title: "Network-ready", desc: "Designed to work with Visa, Mastercard, NPCI and American Express ecosystems." },
  { icon: Landmark, title: "Core banking integration", desc: "Integrates with your core banking system (CBS)." },
  { icon: ShieldCheck, title: "PCI-DSS compliant", desc: "Runs on PCI-DSS compliant infrastructure." },
  { icon: BadgeCheck, title: "Certified TSP", desc: "Delivered by PayNext, a Certified Technology Service Provider." },
]

function Chips({ label, items }) {
  return (
    <div className="mt-5">
      {label && <p className="text-xs font-semibold uppercase tracking-[0.12em] text-platinum">{label}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((c) => (
          <span key={c} className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">{c}</span>
        ))}
      </div>
    </div>
  )
}

function Flow({ items }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {items.map((c, i) => (
        <span key={c} className="flex items-center gap-2">
          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">{c}</span>
          {i < items.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-brand" aria-hidden="true" />}
        </span>
      ))}
    </div>
  )
}

export default function VistaPage() {
  const heroAside = (
    <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_30px_70px_-30px_rgba(26,16,51,0.25)]">
      <p className="text-sm font-semibold text-foreground">Transaction overview</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {["Successful", "Business declines", "Technical declines"].map((t) => (
          <div key={t} className="rounded-xl bg-muted p-3">
            <p className="text-[0.65rem] leading-tight text-muted-foreground">{t}</p>
            <p className="mt-2 text-lg font-bold text-brand">—</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">
        {[40, 58, 50, 76, 66, 94, 84].map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-brand-soft" style={{ height: `${h}px` }} />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {["NrollMe", "M-Portal", "Zindagi-O", "NETC-Portal", "Vu360", "VISTA IMS"].map((c) => (
          <span key={c} className="rounded-full bg-brand-soft px-2.5 py-1 text-[0.7rem] font-medium text-brand">{c}</span>
        ))}
      </div>
    </div>
  )

  return (
    <>
      <PageHero
        eyebrow="PayNext+ · VISTA Suite"
        title="VISTA"
        lead="One suite to run your acquiring and issuance business. VISTA brings together two purpose-built platforms. VISTA AMS covers merchant acquiring, from onboarding and field service to settlement, disputes, profitability and fraud. VISTA IMS covers card issuance, from customer onboarding to card controls and disputes."
        primary={{ label: "Schedule a consultation", href: "/contact" }}
        secondary={{ label: "Explore VISTA AMS", href: "#ams" }}
        aside={heroAside}
      />

      {/* Two products, one platform family */}
      <section className="py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>The VISTA Suite</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Two products, one platform family</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Whether you acquire merchants, issue cards, or both, VISTA gives your operations, finance and risk teams one connected view of the business.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {suite.map((s, i) => (
              <Reveal key={s.tag} variant={i % 2 ? "right" : "left"} delay={(i % 2) * 0.08} className="hover-card flex flex-col rounded-3xl border border-border bg-card p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">{s.tag}</p>
                <h3 className="mt-2 text-2xl font-semibold text-foreground">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.desc}</p>
                <Link href={s.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3 transition-[gap]">
                  {s.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* VISTA AMS */}
      <section id="ams" className="surface-lavender scroll-mt-20 py-24">
        <Container>
          <Reveal>
            <Eyebrow>VISTA AMS</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Acquiring Management System</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Run the full merchant acquiring lifecycle: onboarding, inventory, field support, transactions, settlement, disputes, transaction-level economics, NETC and fraud monitoring.
            </p>
          </Reveal>

          <div className="mt-12 space-y-5">
            {amsModules.map((m) => (
              <Reveal key={m.n} className="rounded-3xl border border-border bg-card p-8">
                <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
                  <div>
                    <div className="flex items-center gap-3">
                      <IconTile icon={m.icon} />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-platinum">Module {m.n}</span>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-foreground">{m.name}</h3>
                    <p className="mt-3 font-medium text-foreground">{m.tagline}</p>
                    {m.desc && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>}
                    {m.dashboards && <Chips label="Live dashboards" items={m.dashboards} />}
                  </div>
                  <div>
                    {m.features && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {m.features.map((f) => (
                          <div key={f.title} className="rounded-2xl border border-border bg-background/60 p-5">
                            <h4 className="text-sm font-semibold text-foreground">{f.title}</h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {m.bullets && (
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {m.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 rounded-2xl border border-border bg-background/60 p-4 text-sm text-foreground/90">
                            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {m.flow && <Flow items={m.flow} />}
                    {m.steps && (
                      <div className="mt-5 rounded-2xl border border-border bg-background/60 p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-platinum">The life of a transaction, as {m.name} shows it</p>
                        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {m.steps.map((s, i) => (
                            <div key={s} className="rounded-xl bg-muted p-3">
                              <span className="text-[0.65rem] font-bold text-platinum">0{i + 1}</span>
                              <p className="mt-1 text-xs font-medium leading-snug text-foreground">{s}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* VISTA IMS */}
      <section id="ims" className="scroll-mt-20 py-24">
        <Container>
          <Reveal>
            <Eyebrow>VISTA IMS</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Issuance Management System</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Everything an issuer needs to onboard customers, issue and manage cards, and keep every transaction under control.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {imsFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.05} className="hover-card rounded-2xl border border-border bg-card p-6">
                <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Built for the Indian payments ecosystem */}
      <section className="surface-lavender py-24">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Built for the Indian payments ecosystem</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((e, i) => (
              <Reveal key={e.title} delay={(i % 4) * 0.05} className="hover-card rounded-3xl border border-border bg-card p-6">
                <IconTile icon={e.icon} />
                <h3 className="mt-5 text-lg font-semibold text-foreground">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
