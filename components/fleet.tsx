"use client"

import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Snowflake, Users, Phone } from "lucide-react"
import { fleet, PHONE } from "@/lib/site-data"
import { Reveal } from "@/components/reveal"

export function Fleet() {
  const scroller = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)
  const STEP = 200 + 12 // card width + gap

  function scrollBy(dir: number) {
    scroller.current?.scrollBy({ left: dir * STEP, behavior: "smooth" })
  }

  function onScroll() {
    const el = scroller.current
    if (!el) return
    const idx = Math.round(el.scrollLeft / STEP)
    setActiveDot(Math.max(0, Math.min(idx, fleet.length - 1)))
  }

  function goToDot(i: number) {
    scroller.current?.scrollTo({ left: i * STEP, behavior: "smooth" })
  }

  return (
    <section id="fleet" className="bg-secondary py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-primary sm:text-3xl md:text-4xl">Our Fleet</h2>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                Clean vehicles for every group size.
              </p>
            </div>
            {/* Always visible scroll buttons */}
            <div className="flex gap-2">
              <button
                aria-label="Scroll left"
                onClick={() => scrollBy(-1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-primary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                aria-label="Scroll right"
                onClick={() => scrollBy(1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-primary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={scroller}
          onScroll={onScroll}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
        >
          {fleet.map((car) => (
            <div
              key={car.name}
              className="w-[200px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={car.image || "/placeholder.svg"}
                  alt={car.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-foreground">{car.name}</h3>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium">
                    <Users className="h-3 w-3" /> {car.capacity}
                  </span>
                  {car.ac && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                      <Snowflake className="h-3 w-3" /> AC
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm font-bold text-primary">{car.price}</p>
                <a
                  href={`tel:${PHONE}`}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white"
                >
                  <Phone className="h-3.5 w-3.5" /> Book Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="mt-4 flex justify-center gap-2">
          {fleet.map((_, i) => (
            <button
              key={i}
              onClick={() => goToDot(i)}
              aria-label={`Go to ${fleet[i].name}`}
              className={`h-2 rounded-full transition-all ${activeDot === i ? "w-6 bg-accent" : "w-2 bg-border"}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
