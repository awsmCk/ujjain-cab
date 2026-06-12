import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { StatsBar } from "@/components/stats-bar"
import { Services } from "@/components/services"
import { Fleet } from "@/components/fleet"
import { Packages } from "@/components/packages"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Reviews } from "@/components/reviews"
import { ContactStrip } from "@/components/contact-strip"
import { Footer } from "@/components/footer"
import { FloatingButtons } from "@/components/floating-buttons"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <Fleet />
      <Packages />
      <WhyChooseUs />
      <Reviews />
      <ContactStrip />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
