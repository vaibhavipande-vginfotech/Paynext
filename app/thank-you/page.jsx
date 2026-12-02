import { Suspense } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Mail, Phone, Clock } from "lucide-react"
import { Container, Reveal } from "@/components/site/primitives"
import ThankYouNote from "@/components/site/thank-you-note"
import { contact } from "@/lib/site-content"

// Shown after a contact / enquiry form is submitted. Not indexed and not in the sitemap.
export const metadata = {
  title: "Thank you | PayNext",
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <section className="pt-[76px]">
      <div className="hero-soft relative overflow-hidden rounded-b-[2.5rem] border-b border-border pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/[0.05]" />
        <Container className="relative text-center">
          <Reveal variant="scale">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-soft ring-1 ring-border">
              <CheckCircle2 className="h-10 w-10 text-brand" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal as="h1" delay={0.08} className="mt-7 text-4xl leading-tight text-foreground sm:text-5xl">
            Thank you
          </Reveal>
          <Reveal delay={0.16}>
            <Suspense fallback={<p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{contact.response}</p>}>
              <ThankYouNote />
            </Suspense>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-10px_rgba(123, 44, 191,0.5)] transition-transform hover:-translate-y-0.5"
            >
              PayNext <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
            >
              Core Platforms Overview
            </Link>
          </Reveal>
        </Container>
      </div>

      <Container className="py-16">
        <Reveal as="ul" className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
          <li className="hover-card rounded-2xl border border-border bg-card p-6 text-center">
            <Mail className="mx-auto h-5 w-5 text-brand" aria-hidden="true" />
            <p className="mt-3 text-sm text-muted-foreground">{contact.enterprise}</p>
            <a href={`mailto:${contact.email}`} className="mt-1 inline-block font-semibold text-foreground hover:text-brand">
              {contact.email}
            </a>
          </li>
          <li className="hover-card rounded-2xl border border-border bg-card p-6 text-center">
            <Phone className="mx-auto h-5 w-5 text-brand" aria-hidden="true" />
            <p className="mt-3 text-sm text-muted-foreground">{contact.office}</p>
            <a href={contact.phoneHref} className="mt-1 inline-block font-semibold text-foreground hover:text-brand">
              {contact.phone}
            </a>
          </li>
          <li className="hover-card rounded-2xl border border-border bg-card p-6 text-center">
            <Clock className="mx-auto h-5 w-5 text-brand" aria-hidden="true" />
            <p className="mt-3 font-semibold text-foreground">{contact.response}</p>
          </li>
        </Reveal>
      </Container>
    </section>
  )
}
