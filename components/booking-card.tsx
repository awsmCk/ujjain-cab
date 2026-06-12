"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, Phone } from "lucide-react"
import { waLink, PHONE } from "@/lib/site-data"

export function BookingCard() {
  const [pickup, setPickup] = useState("")
  const [drop, setDrop] = useState("")
  const [date, setDate] = useState("")
  const [car, setCar] = useState("Sedan")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const msg =
      `🚖 *New Booking Request*\n` +
      `👤 Name: ${name || "-"}\n` +
      `📞 Phone: ${phone || "-"}\n` +
      `📍 Pickup: ${pickup || "-"}\n` +
      `📍 Drop: ${drop || "-"}\n` +
      `📅 Date: ${date || "-"}\n` +
      `🚗 Car: ${car}`
    window.open(waLink(msg), "_blank")
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const field =
    "w-full rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-card p-4 shadow-2xl sm:p-5"
    >
      <h3 className="mb-3 text-center text-base font-bold text-primary sm:text-lg">
        🚖 Quick Booking
      </h3>

      {/* Name + Phone */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Aapka naam" className={field} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">Phone</label>
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Mobile no." className={field} />
        </div>
      </div>

      {/* Pickup + Drop */}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">Pickup</label>
          <input value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Ujjain Station" className={field} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">Drop</label>
          <input value={drop} onChange={e => setDrop(e.target.value)} placeholder="Omkareshwar" className={field} />
        </div>
      </div>

      {/* Date + Car */}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">Date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className={field} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-muted-foreground">Car Type</label>
          <select value={car} onChange={e => setCar(e.target.value)} className={field}>
            <option>Sedan</option>
            <option>MPV</option>
            <option>SUV</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="submit"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-primary py-3 text-sm font-semibold text-white"
        >
          {submitted ? "✅ Sent!" : <><ArrowRight className="h-4 w-4" /> WhatsApp</>}
        </button>
        <a
          href={`tel:${PHONE}`}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-accent py-3 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
      </div>
    </form>
  )
}
