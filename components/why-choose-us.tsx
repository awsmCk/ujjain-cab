"use client"

import { ShieldCheck, Clock, IndianRupee, Headphones } from "lucide-react"
import { Reveal } from "@/components/reveal"

const features = [
  { icon: ShieldCheck, title: "100% Safe Travel", desc: "Verified drivers & fully insured vehicles." },
  { icon: Clock, title: "Always On Time", desc: "Punctuality guaranteed on every trip." },
  { icon: IndianRupee, title: "Best Price", desc: "Fair, transparent rates. No hidden charges." },
  { icon: Headphones, title: "24/7 Support", desc: "Always available on call & WhatsApp." },
]

export function WhyChooseUs() {
  return (
    <section className="bg-primary py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Why Choose Us
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-center text-sm text-white/70 sm:max-w-lg sm:text-base">
            Hazaron travelers ka bharosa — safe, comfortable journeys across MP.
          </p>
        </Reveal>

        {/* 2-col grid on all sizes */}
        <div className="mt-8 grid grid-cols-2 gap-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/5 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
                  <f.icon className="h-5 w-5 text-white" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white sm:text-base">{f.title}</h3>
                  <p className="mt-0.5 text-xs text-white/70 sm:text-sm">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
