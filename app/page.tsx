import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Rooms from "@/components/rooms"
import Experience from "@/components/experience"
import Testimonials from "@/components/testimonials"
import CtaBanner from "@/components/cta-banner"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Rooms />
      <Experience />
      <Testimonials />
      <CtaBanner />
      <Footer />
    </main>
  )
}
