"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Contact Direct</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Parlons de votre projet de rénovation. Notre équipe est à votre disposition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#E63946] rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Téléphone</h3>
                <p className="text-muted-foreground">+237 6 98 25 65 53</p>
                <p className="text-muted-foreground">Lun - Ven: 7h - 22h</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#E63946] rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground">contact@maisondafrique.fr</p>
                <p className="text-muted-foreground">Réponse sous 24h</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#E63946] rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Adresse</h3>
                <p className="text-muted-foreground">Douala, Nyalla-Rail</p>
                <p className="text-muted-foreground">BP 3390, DLA Cameroun</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                placeholder="Votre nom"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#FAF9F6]"
                required
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-[#FAF9F6]"
                required
              />
            </div>
            <div>
              <Input
                type="tel"
                placeholder="Votre téléphone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-[#FAF9F6]"
                required
              />
            </div>
            <div>
              <Textarea
                placeholder="Décrivez votre projet..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-[#FAF9F6] min-h-[150px]"
                required
              />
            </div>
            <Button type="submit" className="w-full bg-[#E63946] hover:bg-[#D62839] text-white py-6 text-lg">
              Demander un Devis Gratuit
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
