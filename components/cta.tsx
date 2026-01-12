"use client"

import Tilt from "react-parallax-tilt"

export function CTA() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} perspective={1500} scale={1.02} transitionSpeed={2000}>
            <div className="relative rounded-3xl overflow-hidden p-12 bg-gradient-to-br from-[#E63946] via-[#E85D68] to-[#F77F8A] text-white shadow-2xl">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
              </div>

              <div className="relative z-10">
                <p className="text-sm font-medium mb-3 opacity-90">Prêt à démarrer ?</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">
                  Prêt à rafraîchir votre maison ?
                </h2>
                <p className="text-sm leading-relaxed mb-8 opacity-90">
                  Obtenez un devis de peinture gratuit, sans obligation, adapté à vos besoins. Nous fournirons un plan
                  détaillé pour transformer votre espace.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="bg-white text-[#E63946] hover:bg-gray-50 px-6 py-3 rounded-full transition-colors font-medium">
                    Demander un devis
                  </button>
                  <button className="border-2 border-white hover:bg-white/10 px-6 py-3 rounded-full transition-colors font-medium">
                    Appelez-nous
                  </button>
                </div>
              </div>
            </div>
          </Tilt>

          <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} perspective={1000} scale={1.02} transitionSpeed={2000}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-[400px]">
              <img
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80"
                alt="Peinture professionnelle"
                className="w-full h-full object-cover"
              />
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  )
}
