"use client"

import Tilt from "react-parallax-tilt"
import { Paintbrush, Home, Sparkles } from "lucide-react"

const services = [
  {
    icon: Paintbrush,
    title: "Peinture d'intérieur",
    description: "Transformez vos espaces intérieurs",
    details:
      "Revitalisez vos murs, plafonds et boiseries avec nos techniques de peinture professionnelles et une sélection soignée de teintes.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80",
  },
  {
    icon: Home,
    title: "Peinture d'extérieur",
    description: "Protégez et embellissez votre façade",
    details:
      "Peinture extérieure durable, résistante aux intempéries, qui protège et embellit votre propriété pour les années à venir.",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80",
  },
  {
    icon: Sparkles,
    title: "Murs décoratifs",
    description: "Créez des espaces uniques",
    details:
      "Murs d'accent sur mesure, finitions texturées et designs innovants qui créent un impact visuel distinctif.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Peinture professionnelle pour l'endroit que vous appelez chez vous
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Une gamme complète de services pour tous vos besoins en peinture et décoration
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col"
              >
                <Tilt
                  tiltMaxAngleX={8}
                  tiltMaxAngleY={8}
                  perspective={1000}
                  scale={1.05}
                  transitionSpeed={2000}
                  gyroscope={true}
                  className="rounded-xl overflow-hidden"
                >
                  <div className="relative h-64 overflow-hidden rounded-xl m-4">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Tilt>
                <div className="p-6 flex-grow">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">{service.description}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.details}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
