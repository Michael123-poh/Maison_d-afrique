import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1a2332] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Maison d'Afrique" className="h-12 w-auto" />
              <span className="font-serif text-xl font-bold">Maison d'Afrique</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              L'art de transformer votre habitat. Services de peinture et rénovation d'excellence depuis 2010.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-[#E63946] rounded-full flex items-center justify-center hover:bg-[#D62839] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#E63946] rounded-full flex items-center justify-center hover:bg-[#D62839] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#E63946] rounded-full flex items-center justify-center hover:bg-[#D62839] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <a href="#accueil" className="text-gray-400 hover:text-[#E63946] transition-colors text-sm">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-[#E63946] transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#realisations" className="text-gray-400 hover:text-[#E63946] transition-colors text-sm">
                  Réalisations
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#E63946] transition-colors text-sm">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#E63946] transition-colors text-sm">
                  À propos
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Nos Services</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-[#E63946] transition-colors cursor-pointer">Peinture intérieure</li>
              <li className="hover:text-[#E63946] transition-colors cursor-pointer">Peinture extérieure</li>
              <li className="hover:text-[#E63946] transition-colors cursor-pointer">Murs décoratifs</li>
              <li className="hover:text-[#E63946] transition-colors cursor-pointer">Finitions haut de gamme</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#E63946] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">+237 6 98 25 65 53</p>
                  <p className="text-gray-500 text-xs">Lun - Ven: 7h - 22h</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#E63946] flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:contact@maisondafrique.fr"
                  className="text-gray-400 text-sm hover:text-[#E63946] transition-colors"
                >
                  contact@maisondafrique.fr
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E63946] flex-shrink-0 mt-0.5" />
                <div className="text-gray-400 text-sm">
                  <p>Douala, Nyalla-Rail</p>
                  <p>BP 3390, DLA Cameroun</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">&copy; 2026 Maison d'Afrique. Tous droits réservés.</p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-[#E63946] transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-[#E63946] transition-colors">
                Politique de confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
