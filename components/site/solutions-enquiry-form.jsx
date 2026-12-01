"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Send } from "lucide-react"
import { submitEnquiry, MAX } from "@/lib/submit-enquiry"
import HoneypotField from "@/components/site/honeypot-field"
import { Button } from "@/components/ui/button"

const fieldCls =
  "w-full min-h-11 rounded-xl border border-input bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand"
const labelCls = "mb-2 block text-sm font-medium text-foreground"

export default function SolutionsEnquiryForm() {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(false)
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const via = await submitEnquiry(fields, "Solutions page")
      setTimeout(() => router.push(`/thank-you${via === "email" ? "?via=email" : ""}`), via === "email" ? 600 : 0)
    } catch {
      setError(true)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <HoneypotField />
      {error && (
        <p role="alert" className="mb-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
          Sorry, your message could not be sent. Please email{" "}
          <a href="mailto:info@paynext.co.in" className="font-semibold text-brand hover:underline">info@paynext.co.in</a>.
        </p>
      )}
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sol-name" className={labelCls}>
              Full Name
            </label>
            <input id="sol-name" type="text" name="name" maxLength={MAX.name} className={fieldCls} placeholder="John Doe" required />
          </div>
          <div>
            <label htmlFor="sol-email" className={labelCls}>
              Work Email
            </label>
            <input
              id="sol-email"
              type="email"
              name="email" maxLength={MAX.email}
              className={fieldCls}
              placeholder="john@yourbank.com"
              required
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sol-company" className={labelCls}>
              Organisation Name
            </label>
            <input id="sol-company" type="text" name="company" maxLength={MAX.company} className={fieldCls} placeholder="Your Bank / Fintech" />
          </div>
          <div>
            <label htmlFor="sol-phone" className={labelCls}>
              Phone Number
            </label>
            <input id="sol-phone" type="tel" name="phone" maxLength={MAX.phone} className={fieldCls} placeholder="+91 98765 43210" />
          </div>
        </div>
        <div>
          <label htmlFor="sol-interest" className={labelCls}>
            I'm interested in
          </label>
          <select id="sol-interest" name="interest" className={fieldCls}>
            <option value="">Select a solution</option>
            <option value="pos">POS / MPOS Solutions</option>
            <option value="ecommerce">E-Commerce Gateway</option>
            <option value="bharatqr">Bharat QR & UPI</option>
            <option value="fraud">Advanced Fraud Management</option>
            <option value="analytics">Analytics / Business Intelligence</option>
            <option value="demo">Request a Demo</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="sol-message" className={labelCls}>
            Message
          </label>
          <textarea
            id="sol-message"
            name="message" maxLength={MAX.message}
            rows={5}
            className={fieldCls}
            placeholder="Tell us about your payment requirements..."
            required
          ></textarea>
        </div>
        <Button type="submit" size="lg" className="min-h-11 w-full" disabled={busy}>
          {busy ? "Sending..." : "Send Message"}
          <Send aria-hidden="true" />
        </Button>
      </div>
    </form>
  )
}
