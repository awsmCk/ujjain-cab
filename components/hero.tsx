"use client"

import { Phone, MapPin } from "lucide-react"
import { PHONE } from "@/lib/site-data"
import { BookingCard } from "@/components/booking-card"

export function Hero() {
  return (
    <section id="home" className="relative">
      <div className="relative overflow-hidden bg-primary">
        <img
          src="/hero-ujjain.png"
          alt="Mahakaleshwar temple"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80" />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-20 pt-20 text-center sm:pb-28 md:pt-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <span className="text-accent">★</span> Trusted Taxi & Tour Service in Ujjain
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            Explore Ujjain &<br />
            <span className="text-accent">Beyond</span> with Us
          </h1>

          <p className="mt-3 text-sm text-white/80 sm:text-base">
            Safe · Comfortable · Affordable · 24/7 Available
          </p>

          <div className="mt-6 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white"
            >
              <Phone className="h-5 w-5" /> Book Now
            </a>
            <a
              href="#packages"
              className="flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white"
            >
              <MapPin className="h-5 w-5" /> View Packages
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-10 max-w-4xl px-3 sm:-mt-16 md:-mt-24">
        <BookingCard />
      </div>
    </section>
  )
}
