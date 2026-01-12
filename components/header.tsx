"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Maison d'Afrique" className="h-12 w-auto" />
          <span className="font-serif text-2xl font-bold text-foreground">Maison d'Afrique</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#accueil" className="text-foreground hover:text-[#E63946] transition-colors">
            Accueil
          </a>
          <a href="#services" className="text-foreground hover:text-[#E63946] transition-colors">
            Services
          </a>
          <a href="#realisations" className="text-foreground hover:text-[#E63946] transition-colors">
            Réalisations
          </a>
          <a href="#contact" className="text-foreground hover:text-[#E63946] transition-colors">
            Contact
          </a>
          <Button className="bg-[#E63946] hover:bg-[#D62839] text-white px-6">Devis Gratuit</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a href="#accueil" className="text-foreground hover:text-[#E63946]">
              Accueil
            </a>
            <a href="#services" className="text-foreground hover:text-[#E63946]">
              Services
            </a>
            <a href="#realisations" className="text-foreground hover:text-[#E63946]">
              Réalisations
            </a>
            <a href="#contact" className="text-foreground hover:text-[#E63946]">
              Contact
            </a>
            <Button className="bg-[#E63946] hover:bg-[#D62839] text-white">Devis Gratuit</Button>
          </div>
        </div>
      )}
    </header>
  )
}
