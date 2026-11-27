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

// Returns "sent" when delivered to the endpoint, "email" when the mail app was opened.
export async function submitEnquiry(fields, source) {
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
