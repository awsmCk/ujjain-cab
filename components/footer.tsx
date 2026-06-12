import { MapPin, Phone, MessageCircle } from "lucide-react"
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/site-data"

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Cars", href: "#fleet" },
  { label: "Packages", href: "#packages" },
]

export function Footer() {
  return (
    <footer id="contact" className="bg-primary">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <a href="#home" className="flex items-center gap-2">
            <img
              src="/brand-logo.png"
              alt="Sanwariya Sarkar Travels logo"
              className="h-10 w-10 rounded-full bg-white object-cover ring-2 ring-accent"
            />
            <span className="text-base font-bold sm:text-lg">
              <span className="text-white">Sanwariya Sarkar</span>{" "}
              <span className="text-accent">Travels</span>
            </span>
          </a>

          <p className="max-w-xs text-xs text-white/70 sm:max-w-sm sm:text-sm">
            Ujjain ki best cab & tour service. Mahakal Darshan, Omkareshwar & local sightseeing.
          </p>

          {/* Contact buttons */}
          <div className="flex gap-3">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-accent" /> {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs font-medium text-white/80 hover:text-accent sm:text-sm"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <p className="inline-flex items-center gap-1.5 text-xs text-white/60">
            <MapPin className="h-3.5 w-3.5 text-accent" /> Ujjain, Madhya Pradesh · 24/7 Available
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-3">
        <p className="text-center text-xs text-white/50">
          © 2025 Sanwariya Sarkar Travels · Ujjain, MP
        </p>
      </div>
    </footer>
  )
}
