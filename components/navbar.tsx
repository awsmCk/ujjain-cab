"use client"

import { useEffect, useState } from "react"
import { Phone, Menu, X } from "lucide-react"
import { PHONE } from "@/lib/site-data"

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-primary shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex min-w-0 items-center gap-2">
          <img
            src="/brand-logo.png"
            alt="Sanwariya Sarkar Travels logo"
            className="h-9 w-9 shrink-0 rounded-full bg-white object-cover ring-2 ring-accent sm:h-10 sm:w-10"
          />
          <span className="truncate text-base font-bold leading-none sm:text-lg">
            <span className="text-primary-foreground">Sanwariya Sarkar</span>{" "}
            <span className="text-accent">Travels</span>
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-primary-foreground md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden bg-primary transition-all duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-primary-foreground/90 hover:bg-white/10"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${PHONE}`}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-accent-foreground"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </div>
    </header>
  )
}
