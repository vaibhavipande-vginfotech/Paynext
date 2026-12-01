// Sends a website enquiry, then the caller redirects to /thank-you.
//
// If NEXT_PUBLIC_FORM_ENDPOINT is set at build time (a Formspree / Web3Forms / company endpoint that
// accepts a JSON POST), the enquiry is delivered directly and the visitor needs no mail app.
// Without it, the visitor's mail app opens with the enquiry pre-filled (the previous behaviour).
import { contact } from "@/lib/site-content"

export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || ""

const LABELS = {
  name: "Name",
  email: "Work Email",
  company: "Organisation",
  phone: "Phone",
  interest: "Interested in",
  message: "Message",
}

// Hidden "honeypot" field: real visitors never see or fill it; spam bots usually do.
export const HONEYPOT = "website"

// Field length limits (also set as maxLength on the inputs) so oversized payloads are never sent.
export const MAX = { name: 100, email: 254, company: 150, phone: 20, interest: 60, message: 2000 }

// Returns "sent" when delivered to the endpoint, "email" when the mail app was opened.
export async function submitEnquiry(rawFields, source) {
  // Bot filled the honeypot: pretend success, send nothing.
  if (rawFields[HONEYPOT]) return "sent"
  const fields = Object.fromEntries(
    Object.keys(MAX).map((k) => [k, String(rawFields[k] ?? "").trim().slice(0, MAX[k])]),
  )
  const subject = `New enquiry from ${fields.name || "PayNext website"} (${source})`

  if (FORM_ENDPOINT) {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, source, subject, _subject: subject }),
    })
    if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`)
    return "sent"
  }

  const body = Object.entries(LABELS)
    .map(([k, label]) => (k === "message" ? `\n${label}:\n${fields[k] || ""}` : `${label}: ${fields[k] || "-"}`))
    .join("\n")
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return "email"
}
