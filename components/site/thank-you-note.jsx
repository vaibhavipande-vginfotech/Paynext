"use client"

import { useSearchParams } from "next/navigation"
import { contact } from "@/lib/site-content"

// ?via=email means the enquiry was handed to the visitor's mail app rather than sent directly,
// so remind them to press Send there.
export default function ThankYouNote() {
  const viaEmail = useSearchParams().get("via") === "email"
  return (
    <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
      {viaEmail ? (
        <>
          Your enquiry is ready in your email app. Please press Send so it reaches{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold text-brand underline underline-offset-4">
            {contact.email}
          </a>
          .
        </>
      ) : (
        "Your enquiry has been sent to the PayNext team."
      )}{" "}
      {contact.response}
    </p>
  )
}
