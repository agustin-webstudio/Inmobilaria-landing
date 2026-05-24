"use client";

import { motion } from "framer-motion";
import { Bed, Bath, Maximize2, MapPin, ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";

const WHATSAPP_NUMBER = "5491100000000";

const properties = [
  {
    id: 1,
    name: "Penthouse Puerto Madero",
    location: "Puerto Madero, CABA",
    price: "USD 2.850.000",
    badge: "Exclusiva",
    badgeVariant: "gold",
    bedrooms: 4,
    bathrooms: 3,
    sqm: 380,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    description: "Penthouse de ultra lujo con vistas panorámicas al río. Acabados de primera calidad, domótica integral y amenities premium.",
    msg: "Hola! Me interesa el Penthouse en Puerto Madero. ¿Puedo agendar una visita privada?",
  },
  {
    id: 2,
    name: "Departamento Palermo Soho",
    location: "Palermo Soho, CABA",
    price: "USD 680.000",
    badge: "Nuevo",
    badgeVariant: "dark",
    bedrooms: 2,
    bathrooms: 2,
    sqm: 120,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
    description: "Diseño contemporáneo en el corazón de Palermo. Luminoso, moderno y con terraza privada de 30 m².",
    msg: "Hola! Me interesa el departamento en Palermo Soho. ¿Puedo agendar una visita?",
  },
  {
    id: 3,
    name: "Casa Country Nordelta",
    location: "Nordelta, Buenos Aires",
    price: "USD 1.250.000",
    badge: "Destacada",
    badgeVariant: "gold",
    bedrooms: 5,
    bathrooms: 4,
    sqm: 520,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    description: "Amplia residencia en country premium. Jardín, piscina climatizada y garage para tres vehículos.",
    msg: "Hola! Me interesa la casa en Nordelta. ¿Puedo agendar una visita?",
  },
  {
    id: 4,
    name: "Loft Recoleta",
    location: "Recoleta, CABA",
    price: "USD 420.000",
    badge: null,
    badgeVariant: "",
    bedrooms: 1,
    bathrooms: 1,
    sqm: 85,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    description: "Loft minimalista en el barrio más elegante de Buenos Aires. A pasos de las mejores galerías y restaurantes.",
    msg: "Hola! Me interesa el Loft en Recoleta. ¿Puedo agendar una visita?",
  },
  {
    id: 5,
    name: "Villa San Isidro",
    location: "San Isidro, Buenos Aires",
    price: "USD 3.200.000",
    badge: "Ultra Lujo",
    badgeVariant: "gold",
    bedrooms: 6,
    bathrooms: 5,
    sqm: 850,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80",
    description: "Villa de ensueño con parque inglés, piscina infinita y vistas al río. La residencia más exclusiva de la zona norte.",
    msg: "Hola! Me interesa la Villa en San Isidro. ¿Puedo agendar una visita?",
  },
  {
    id: 6,
    name: "Apartamento Belgrano R",
    location: "Belgrano R, CABA",
    price: "USD 550.000",
    badge: null,
    badgeVariant: "",
    bedrooms: 3,
    bathrooms: 2,
    sqm: 180,
    image: "https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=600&q=80",
    description: "Elegante apartamento en Belgrano R. Materiales de excelencia, amenities completos y seguridad 24 hs.",
    msg: "Hola! Me interesa el apartamento en Belgrano R. ¿Puedo agendar una visita?",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Products() {
  return (
    <section id="propiedades" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-bold tracking-[0.3em] uppercase">Propiedades Destacadas</span>
            <div className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0A0A0A] mb-5 tracking-tight">
            Residencias{" "}
            <span className="gold-gradient">de excepción</span>
          </h2>
          <p className="text-[#6B6B6B] text-lg max-w-xl mx-auto font-light">
            Cada propiedad es seleccionada por su ubicación privilegiada, calidad constructiva y valor de inversión.
          </p>
        </motion.div>

        {/* Properties grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {properties.map((property) => (
            <motion.div
              key={property.id}
              variants={item}
              className="group relative bg-white border border-[#EDE8DC] overflow-hidden hover:border-[#C9A84C]/40 hover:shadow-2xl hover:shadow-[#C9A84C]/8 transition-all duration-500"
              whileHover={{ y: -6 }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F0E8]">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Badge */}
                {property.badge && (
                  <div className={`absolute top-4 left-4 px-3 py-1.5 text-[10px] font-bold tracking-[0.15em] uppercase ${
                    property.badgeVariant === "gold"
                      ? "bg-[#C9A84C] text-white"
                      : "bg-[#0A0A0A] text-white"
                  }`}>
                    {property.badge}
                  </div>
                )}

                {/* Gold top line on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-2xl font-black text-[#0A0A0A] mb-1 tracking-tight">
                  {property.price}
                </div>
                <h3 className="text-base font-bold text-[#0A0A0A] mb-2 group-hover:text-[#C9A84C] transition-colors duration-300 tracking-wide">
                  {property.name}
                </h3>
                <div className="flex items-center gap-1.5 text-[#8A8A8A] text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A84C] flex-shrink-0" />
                  <span className="font-light">{property.location}</span>
                </div>

                <p className="text-[#6B6B6B] text-sm leading-relaxed mb-5 font-light line-clamp-2">
                  {property.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-5 py-4 border-t border-[#EDE8DC] mb-5">
                  <div className="flex items-center gap-1.5 text-[#4A4A4A] text-sm">
                    <Bed className="w-4 h-4 text-[#C9A84C]" />
                    <span className="font-semibold">{property.bedrooms}</span>
                    <span className="text-[#8A8A8A] font-light text-xs">hab</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#4A4A4A] text-sm">
                    <Bath className="w-4 h-4 text-[#C9A84C]" />
                    <span className="font-semibold">{property.bathrooms}</span>
                    <span className="text-[#8A8A8A] font-light text-xs">baños</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#4A4A4A] text-sm">
                    <Maximize2 className="w-4 h-4 text-[#C9A84C]" />
                    <span className="font-semibold">{property.sqm}</span>
                    <span className="text-[#8A8A8A] font-light text-xs">m²</span>
                  </div>
                </div>

                {/* CTA */}
                <motion.a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(property.msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex items-center justify-center gap-2 w-full py-3 border border-[#C9A84C] text-[#C9A84C] text-xs font-bold tracking-[0.15em] uppercase hover:bg-[#C9A84C] hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Agendar Visita
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Me gustaría ver el portafolio completo de propiedades de Aurum Real Estate.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3.5 border border-[#0A0A0A] text-[#0A0A0A] font-bold text-xs tracking-[0.18em] uppercase hover:bg-[#0A0A0A] hover:text-white transition-all duration-300"
          >
            Ver portafolio completo
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
