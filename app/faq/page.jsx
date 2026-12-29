import Link from 'next/link'
import { ArrowRight, Building2, Cloud, Shield, Calendar, Zap, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import PageHero from '@/components/site/page-hero'
import { Container, Reveal, IconTile, SectionHeader } from '@/components/site/primitives'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta("/faq", {
  title: 'FAQ | PayNext',
  description: 'Frequently asked questions about PayNext payment solutions and services.',
})

// Enterprise FAQ Highlights
const enterpriseHighlights = [
  { icon: Building2, title: 'Multi-acquirer support', value: 'Yes' },
  { icon: Shield, title: 'CBS integration (VISTA)', value: 'Yes' },
  { icon: Cloud, title: 'Cloud-native deployment', value: 'Yes' },
  { icon: Zap, title: 'DCC settlement support', value: 'Yes' },
  { icon: Calendar, title: 'Average implementation timeline', value: '1 Week' },
]

// Q&A compiled from existing, approved site content (brand positioning, platforms, solutions,
// technology, compliance and metrics). No new facts introduced.
const faqs = [
  {
    q: 'What is PayNext?',
    a: 'PayNext is a Certified Technology Service Provider (TSP) delivering unified payment infrastructure across acquiring, issuance and orchestration ecosystems. It provides bank-grade switching, operational intelligence and dynamic routing infrastructure for institutions operating at scale.',
  },
  {
    q: 'What are PayNext\u2019s core platforms?',
    a: 'PayNext is built on three platforms: PerseusPay (Core Switching & Card Processing Platform), VISTA (Acquiring Management Platform) and Europa (Payment Orchestration Platform).',
  },
  {
    q: 'Which payment channels does PayNext support?',
    a: 'PayNext supports multi-channel acquiring across POS, SoftPOS, IPG, UPI, IMPS, NCMC, NETC and Micro ATM.',
  },
  {
    q: 'Which card schemes and networks are supported?',
    a: 'PayNext is designed to work with the Visa, Mastercard, NPCI and American Express ecosystems. Across its product pages it also supports RuPay and RuPay International Affiliates (Diners, Discover, JCB and CUP).',
  },
  {
    q: 'Is PayNext\u2019s infrastructure secure and compliant?',
    a: 'Yes. PayNext runs on PCI-DSS compliant infrastructure and supports ISO 8583 message handling, a secure API framework, real-time monitoring, and load balancing and failover.',
  },
  {
    q: 'What deployment options does PayNext offer?',
    a: 'PayNext can be deployed cloud-native, on-premise or hybrid, depending on your institution\u2019s requirements.',
  },
  {
    q: 'How long does implementation take?',
    a: 'The average implementation timeline is 1 week.',
  },
  {
    q: 'Does PayNext integrate with core banking systems (CBS)?',
    a: 'Yes. VISTA integrates with your core banking system (CBS), covering merchant onboarding, interchange, payouts, reconciliation and settlement.',
  },
  {
    q: 'Does PayNext support multi-bank / multi-acquirer routing?',
    a: 'Yes. Europa provides dynamic multi-bank routing with an API-based rule engine, routing based on pricing and success rate for improved authorization and cost optimization. PayNext also offers multi-acquirer infrastructure support.',
  },
  {
    q: 'Does PayNext support international and DCC/MCC transactions?',
    a: 'Yes. PayNext supports domestic and international processing, including DCC and MCC transaction support and settlement.',
  },
  {
    q: 'What scale does PayNext operate at?',
    a: 'PayNext has processed \u20B936 Trillion+ in transaction volume, with 99.99% platform uptime and 8+ years of operations.',
  },
  {
    q: 'Who does PayNext serve?',
    a: 'PayNext serves banks, fintechs, NBFCs, merchants and payment processors \u2014 in India and globally.',
  },
  {
    q: 'What solutions does PayNext provide?',
    a: 'PayNext offers E-Commerce Gateway, POS / MPOS / SoftPOS, UPI, NCMC, ATM Switching, NETC and Bharat QR solutions.',
  },
  {
    q: 'How do I get started?',
    a: 'Schedule a technical consultation through our Contact page. Our solutions team responds within 24\u201348 hours at info@paynext.co.in.',
  },
]

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked"
        highlight="Questions"
        lead="Find answers to common questions about our products, services, and company. Can't find what you're looking for? Contact our team."
      />

      {/* Enterprise FAQ Highlights */}
      <section className="py-24">
        <Container>
          <SectionHeader title="Enterprise FAQ" highlight="Highlights" />

          <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {enterpriseHighlights.map((item, index) => (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.06}
                className="hover-card flex items-center gap-4 rounded-3xl border border-border bg-card p-6"
              >
                <IconTile icon={item.icon} className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                  <p className="text-xl font-semibold text-foreground">{item.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ questions & answers */}
      <section className="surface-lavender py-24">
        <Container>
          <SectionHeader title="Common" highlight="Questions" />

          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 4) * 0.05}>
                <details className="group rounded-2xl border border-border bg-card px-6 py-5 transition-colors open:bg-card">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24">
        <Container>
          <Reveal className="mx-auto max-w-4xl rounded-[2rem] border border-border bg-card px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Still Have Questions?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Our solutions team is here to help. Reach out to us and we'll get back to you within 24–48 hours.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="min-h-11">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-h-11">
                <Link href="mailto:info@paynext.co.in">Email Support</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
