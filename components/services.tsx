"use client"

import { Building2, Route, Plane, Landmark, Users, Briefcase } from "lucide-react"
import { Reveal } from "@/components/reveal"

const services = [
  { icon: Building2, title: "Local Taxi", desc: "Ujjain mein kahi bhi, kabhi bhi." },
  { icon: Route, title: "Outstation", desc: "Long distance one-way & round trips." },
  { icon: Plane, title: "Airport Drop", desc: "Indore & Bhopal airport on-time." },
  { icon: Landmark, title: "Temple Tours", desc: "Mahakal, Omkareshwar darshan." },
  { icon: Users, title: "Family Trips", desc: "Puri family ke liye spacious gaadi." },
  { icon: Briefcase, title: "Corporate", desc: "Business meetings ke liye reliable." },
]

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-5xl px-4 py-12 md:py-20">
      <Reveal>
        <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl md:text-4xl">Our Services</h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-sm text-muted-foreground sm:max-w-lg sm:text-base">
          City ride se lekar pilgrimage tour tak, sab covered hai.
        </p>
      </Reveal>

      {/* 2-col grid on mobile, 3-col on desktop */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 50}>
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-shadow hover:shadow-md">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                <s.icon className="h-5 w-5 text-accent" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground sm:text-base">{s.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
