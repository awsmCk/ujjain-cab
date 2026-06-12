"use client"

import { Phone, MessageCircle, Clock, Users, Check } from "lucide-react"
import { packages, PHONE, waLink } from "@/lib/site-data"
import { Reveal } from "@/components/reveal"

export function Packages() {
  return (
    <section id="packages" className="mx-auto max-w-5xl px-4 py-12 md:py-20">
      <Reveal>
        <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl md:text-4xl">Tour Packages</h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm text-muted-foreground sm:max-w-lg sm:text-base">
          Pilgrimage & sightseeing trips — transparent, all-inclusive pricing.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-col gap-4">
        {packages.map((pkg, i) => (
          <Reveal key={pkg.title} delay={i * 50}>
            <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              {/* Mobile: stacked, Desktop: side by side */}
              <div className="grid grid-cols-1 md:grid-cols-[280px_1fr]">
                <div className="aspect-[16/8] overflow-hidden bg-secondary md:aspect-auto">
                  <img
                    src={pkg.image || "/placeholder.svg"}
                    alt={pkg.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 md:p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-foreground sm:text-lg">{pkg.title}</h3>
                    <span className="shrink-0 text-lg font-bold text-accent sm:text-xl">{pkg.price}</span>
                  </div>

                  <div className="mt-2 flex gap-4 text-xs text-muted-foreground sm:text-sm">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-accent" /> {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-accent" /> {pkg.seats}
                    </span>
                  </div>

                  {/* Covers - 2 col grid always */}
                  <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1">
                    {pkg.covers.map((c) => (
                      <li key={c} className="inline-flex items-center gap-1.5 text-xs text-foreground sm:text-sm">
                        <Check className="h-3.5 w-3.5 shrink-0 text-accent" /> {c}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${PHONE}`}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-primary px-3 py-2.5 text-xs font-semibold text-primary sm:text-sm"
                    >
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                    <a
                      href={waLink(`Hello, I'm interested in the "${pkg.title}" package (${pkg.price}).`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2.5 text-xs font-semibold text-white sm:text-sm"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
