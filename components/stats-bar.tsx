"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { value: 5000, suffix: "+", label: "Happy Clients" },
  { value: 15, suffix: "+", label: "Cars in Fleet" },
  { value: 8, suffix: "+", label: "Years Service" },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          const duration = 1500
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            setCount(Math.floor(progress * value))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-2xl font-bold text-primary sm:text-3xl md:text-4xl">
      {count.toLocaleString("en-IN")}{suffix}
    </div>
  )
}

export function StatsBar() {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-4xl grid-cols-3 gap-2 px-4 py-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <Counter value={s.value} suffix={s.suffix} />
            <p className="mt-0.5 text-xs font-medium text-muted-foreground sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
