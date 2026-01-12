export function Hero() {
  return (
    <section id="accueil" className="relative min-h-[600px] flex items-center">
      <div className="absolute inset-0 z-0">
        <img src="/luxury-white-living-room-interior-with-elegant-mol.jpg" alt="Luxury Interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/95 to-[#FAF9F6]/50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
            L'art de transformer votre habitat
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Maison d'Afrique offre des services de peinture et rénovation d'intérieur haut de gamme. Nous transformons
            vos espaces en véritables œuvres d'art.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#E63946] hover:bg-[#D62839] text-white px-8 py-4 rounded transition-colors font-medium">
              Découvrir nos services
            </button>
            <button className="border-2 border-[#E63946] text-[#E63946] hover:bg-[#E63946] hover:text-white px-8 py-4 rounded transition-colors font-medium">
              Voir nos réalisations
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
