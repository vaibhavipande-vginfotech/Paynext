import Link from "next/link"
import { ArrowRight, Landmark, Rocket, Share2, Store, Globe, ShoppingCart, Utensils, ShoppingBag, Car, Wifi } from "lucide-react"
import { Container, Eyebrow, Reveal, IconTile } from "@/components/site/primitives"
import PageHero from "@/components/site/page-hero"
import { pageMeta } from "@/lib/seo"

// Content: "Who we serve — redesign.pdf" (client, Dec 2026), verbatim. Nothing added beyond the mockup.
// Two change-doc overrides applied for site consistency: ₹36 Trillion+ (was ₹18T+) and the network
// certifications read Visa, Mastercard, NPCI, American Express (RuPay removed per the change doc).
// Client-name tiles removed per the change doc ("Remove the client names").
export const metadata = pageMeta("/who-we-serve", {
  title: "Who we serve — Built for everyone who moves money | PayNext",
  description:
    "Banks, fintechs, payment processors and merchants use PayNext to run acquiring, issuance and orchestration on one certified platform — in India and beyond.",
})

const roles = [
  {
    icon: Landmark, title: "Banks",
    tagline: "Run acquiring and issuance without stitching vendors together.",
    points: [
      "Core switching and card issuance on PerseusPay",
      "Merchant onboarding, interchange and payouts on VISTA, integrated with your CBS",
      "Recon, disputes, fraud and risk in one place",
    ],
    link: { label: "Explore PerseusPay & VISTA", href: "/products" },
  },
  {
    icon: Rocket, title: "Fintechs",
    tagline: "Launch payment products in weeks, not quarters.",
    points: [
      "API-first platform with a 1-week average implementation",
      "Accept across POS, IPG, UPI, NCMC and NETC",
      "Issue debit and prepaid cards with CMS and ACS",
    ],
    link: { label: "Talk to our team", href: "/contact" },
  },
  {
    icon: Share2, title: "Payment processors & aggregators",
    tagline: "Raise approval rates and lower cost per transaction.",
    points: [
      "Route across multiple banks with Europa, by pricing and success rate",
      "Multi-acquirer support",
      "Transaction-level network cost breakup",
    ],
    link: { label: "Explore Europa", href: "/products" },
  },
  {
    icon: Store, title: "Merchants & enterprises",
    tagline: "Accept every payment your customers want to make.",
    points: [
      "RuPay, Visa, Mastercard, Amex, UPI and Bharat QR",
      "POS, mPOS and e-commerce gateway",
      "Fast reconciliation and settlement",
    ],
    link: { label: "Explore POS / MPOS", href: "/products" },
  },
  {
    icon: Globe, title: "International",
    tagline: "Process cross-border payments with confidence.",
    points: [
      "Domestic and international card processing",
      "DCC and MCC support and settlement",
      "Cloud, on-premise or hybrid to meet local rules",
    ],
  },
]

const stats = [
  { value: "₹36 Trillion+", label: "Transaction volume processed" },
  { value: "99.99%", label: "Platform uptime" },
  { value: "1 week", label: "Average implementation" },
  { value: "4", label: "Network certifications: Visa, Mastercard, NPCI, American Express" },
]

const industries = [
  { icon: Landmark, title: "Banking & financial services", desc: "Acquiring switch, card issuance and the full acquiring back office for banks and co-operative banks." },
  { icon: ShoppingCart, title: "Retail & department stores", desc: "In-store and online acceptance, with POS, Bharat QR and payment gateway settled through one platform." },
  { icon: Utensils, title: "Restaurants & QSR", desc: "Fast tap, card and UPI payments at the counter or table, with daily settlement your finance team can reconcile." },
  { icon: ShoppingBag, title: "Grocery & mass merchandise", desc: "High-volume counters that need high-TPS switching and uptime you can depend on." },
  { icon: Car, title: "Transit, toll & fuel", desc: "NCMC for metro and bus, NETC/FASTag for tolls, and card and UPI at fuel stations." },
  { icon: Wifi, title: "Telecom & technology", desc: "Recurring and high-volume digital collections, routed across banks for the best success rate." },
]

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        title="Built for everyone who"
        highlight="moves money"
        lead="Banks, fintechs, payment processors and merchants use PayNext to run acquiring, issuance and orchestration on one certified platform — in India and beyond."
        primary={{ label: "Schedule a consultation", href: "/contact" }}
        secondary={{ label: "See our platforms", href: "/products" }}
        chips={["Certified TSP", "Visa", "Mastercard", "NPCI", "American Express"]}
      />

      {/* Find your fit */}
      <section className="py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Find your fit</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Whatever your role in the payments chain, PayNext covers it end to end.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {roles.map((r, i) => (
              <Reveal key={r.title} delay={(i % 2) * 0.08} className="hover-card flex flex-col rounded-3xl border border-border bg-card p-8">
                <IconTile icon={r.icon} />
                <h3 className="mt-5 text-xl font-semibold text-foreground">{r.title}</h3>
                <p className="mt-2 font-medium text-brand">{r.tagline}</p>
                <ul className="mt-4 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
                {r.link && (
                  <Link href={r.link.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3 transition-[gap]">
                    {r.link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </Reveal>
            ))}

            {/* Not sure where you fit? */}
            <Reveal className="panel-deep flex flex-col justify-center rounded-3xl p-8 text-white">
              <h3 className="text-xl font-semibold">Not sure where you fit?</h3>
              <p className="mt-3 leading-relaxed text-white/80">
                Tell us what you're building. Our solutions team replies within 24–48 hours.
              </p>
              <Link href="/contact" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:gap-3 transition-[gap]">
                Talk to an expert <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal className="mt-10 text-center">
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3 transition-[gap]">
              Explore PayNext+ <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Stats band */}
      <section className="pb-24">
        <Container>
          <div className="panel-deep grid gap-8 rounded-[2rem] px-8 py-12 text-center text-white sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <Reveal key={s.label}>
                <p className="text-3xl font-bold sm:text-4xl">{s.value}</p>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-snug text-white/70">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Use cases by industry */}
      <section className="surface-lavender py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">Use cases by industry</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              What PayNext powers behind the counter, the checkout and the toll gate.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 3) * 0.05} className="hover-card rounded-2xl border border-border bg-card p-6">
                <ind.icon className="h-5 w-5 text-brand" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-5 font-semibold text-foreground">{ind.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ind.desc}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="panel-deep flex flex-col items-start gap-6 rounded-[2rem] px-8 py-12 text-white sm:px-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Let's map PayNext to your business</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Book a technical consultation. We reply within 24–48 hours · info@paynext.co.in · +91 6262676764
              </p>
            </div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand hover:gap-3 transition-[gap]">
              Schedule a consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
