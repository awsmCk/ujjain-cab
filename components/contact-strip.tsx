"use client"

import { Phone, MessageCircle } from "lucide-react"
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/site-data"
import { Reveal } from "@/components/reveal"

export function ContactStrip() {
  return (
    <section className="bg-accent py-12 md:py-20">
      <Reveal className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">Ready to Travel?</h2>
        <p className="mx-auto mt-2 max-w-xs text-sm text-white/90 sm:max-w-md sm:text-base">
          24/7 available — call karo ya WhatsApp karo, hum hain!
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white"
          >
            <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-card px-6 py-3 font-semibold text-foreground"
          >
            <MessageCircle className="h-5 w-5" /> WhatsApp Us
          </a>
        </div>
      </Reveal>
    </section>
  )
}
