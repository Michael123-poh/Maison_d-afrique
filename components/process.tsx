export function Process() {
  const steps = [
    {
      number: 1,
      title: "Consultation & Estimation",
      description: "Nous évaluons vos besoins et établissons un devis détaillé transparent.",
    },
    {
      number: 2,
      title: "Préparation & Protection",
      description: "Protection soignée de vos meubles, sols et surfaces avant de commencer.",
    },
    {
      number: 3,
      title: "Peinture Premium",
      description: "Application experte de peintures haut de gamme avec finitions impeccables.",
    },
    {
      number: 4,
      title: "Restauration Finale",
      description: "Nettoyage complet et remise en place pour un résultat parfait.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-[#E63946] via-[#E85D68] to-[#F77F8A] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-medium mb-2 opacity-90">Notre Processus</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Comment nous travaillons dans <em className="italic">votre</em> maison
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 border-2 border-white/40">
                <span className="font-serif text-2xl font-bold">{step.number}</span>
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-sm leading-relaxed opacity-90">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
