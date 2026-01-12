"use client"

import Tilt from "react-parallax-tilt"
import { CheckCircle } from "lucide-react"

export function About() {
  const qualities = [
    "Artisans expérimentés et professionnels",
    "Communication sûre et transparente",
    "Ponctualité et propreté à chaque étape",
    "Tarification claire et sans surprises",
  ]

  return (
    <section className="py-20 bg-[#FAF9F6]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-[#E63946]/10 rounded-full blur-3xl -z-10 scale-75"></div>
            <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} perspective={1000} scale={1.02} transitionSpeed={2000}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
                  alt="Artisan professionnel"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </Tilt>
          </div>

          <div>
            <p className="text-sm font-medium text-[#E63946] mb-2">À propos de nous</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Un artisan local sur qui <em className="italic">vous</em> pouvez compter
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Maison d'Afrique est une entreprise locale offrant des services de peinture et rénovation de qualité
              supérieure. Notre expertise professionnelle garantit une expérience fluide et un résultat qui dépasse vos
              attentes.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nous sommes fiers d'être membres de la Guilde des Artisans Professionnels. Nos peintres sont certifiés et
              apportent des années d'expérience méticuleux à chaque projet. Lorsque vous travaillez avec Maison
              d'Afrique, vous travaillez avec quelqu'un qui traite votre maison avec le même soin que la sienne.
            </p>

            <div className="space-y-3 mb-8">
              {qualities.map((quality, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#E63946] flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{quality}</span>
                </div>
              ))}
            </div>

            <button className="bg-[#E63946] hover:bg-[#D62839] text-white px-8 py-3 rounded-full transition-colors font-medium">
              En savoir plus
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
