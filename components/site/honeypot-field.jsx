import { HONEYPOT } from "@/lib/submit-enquiry"

// Spam trap: off-screen, skipped by keyboard and screen readers. Bots that fill every field get caught.
export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}
