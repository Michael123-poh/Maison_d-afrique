import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Transformations } from "@/components/transformations"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { About } from "@/components/about"
import { CTA } from "@/components/cta"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <Header />
      <Hero />
      <Services />
      <Process />
      <Transformations />
      <About />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}
