"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { BeforeAfterSlider } from "@/components/before-after-slider"
import { Button } from "@/components/ui/button"

const transformations = [
  {
    id: 1,
    before: "/old-worn-kitchen-with-peeling-paint.jpg",
    after: "/modern-renovated-kitchen-with-blue-cabinets.jpg",
    title: "Cuisine Moderne",
  },
  {
    id: 2,
    before: "/old-dated-living-room-with-worn-walls.jpg",
    after: "/bright-modern-living-room-white-and-minimalist.jpg",
    title: "Salon Lumineux",
  },
  {
    id: 3,
    before: "/old-bedroom-with-damaged-walls.jpg",
    after: "/elegant-modern-bedroom-with-perfect-walls.jpg",
    title: "Chambre Élégante",
  },
  {
    id: 4,
    before: "/old-bathroom-with-cracked-paint.jpg",
    after: "/luxury-modern-bathroom-renovation.jpg",
    title: "Salle de Bain Luxueuse",
  },
]

export function Transformations() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 650
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="realisations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Nos Métamorphoses</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Découvrez nos réalisations avant/après et voyez comment nous transformons vos espaces avec notre expertise
            en peinture et rénovation.
          </p>
        </div>

        <div className="relative">
          {/* Scroll Buttons */}
          <div className="absolute -top-16 right-0 flex gap-2 z-10">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              className="bg-white hover:bg-[#E63946] hover:text-white border-border"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              className="bg-white hover:bg-[#E63946] hover:text-white border-border"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Horizontal Scroll Container */}
          <div ref={scrollRef} className="flex gap-6 overflow-x-auto pb-4 horizontal-scroll snap-x snap-mandatory">
            {transformations.map((transformation) => (
              <div key={transformation.id} className="flex-shrink-0 w-[600px] snap-start">
                <BeforeAfterSlider
                  beforeImage={transformation.before}
                  afterImage={transformation.after}
                  title={transformation.title}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
