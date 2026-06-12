"use client"

import { Star } from "lucide-react"
import { reviews } from "@/lib/site-data"
import { Reveal } from "@/components/reveal"

export function Reviews() {
  return (
    <section className="bg-secondary py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl md:text-4xl">Happy Travelers</h2>
          <p className="mx-auto mt-2 max-w-sm text-center text-sm text-muted-foreground sm:max-w-lg sm:text-base">
            Unke alfaaz jo humare saath safar kar chuke hain.
          </p>
        </Reveal>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 60} className="w-[85vw] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none">
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-sm">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-xs leading-relaxed text-foreground sm:text-sm">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 border-t border-border pt-3">
                  <p className="text-sm font-semibold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.city}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
