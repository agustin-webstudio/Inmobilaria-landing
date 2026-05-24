"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Alejandro Martínez",
    location: "Buenos Aires",
    role: "Inversor inmobiliario",
    avatar: "AM",
    rating: 5,
    text: "Aurum Real Estate superó todas mis expectativas. El asesoramiento fue impecable desde el primer día: encontraron exactamente lo que buscaba en tiempo récord. La calidad de las propiedades y el servicio personalizado no tienen comparación en el mercado.",
  },
  {
    id: 2,
    name: "Valentina Rodríguez",
    location: "Rosario",
    role: "Compradora de primera propiedad",
    avatar: "VR",
    rating: 5,
    text: "Fue mi primera inversión inmobiliaria de alto valor y la experiencia con Aurum fue extraordinaria. Cada detalle estuvo cuidado, la documentación fue perfecta y el equipo estuvo disponible en todo momento. Definitivamente volveré a trabajar con ellos.",
  },
  {
    id: 3,
    name: "Carlos Fontaine",
    location: "Miami, USA",
    role: "Inversor internacional",
    avatar: "CF",
    rating: 5,
    text: "Como inversor extranjero, necesitaba una empresa de confianza en Argentina. Aurum me brindó exactamente eso: transparencia, conocimiento profundo del mercado local y una red de contactos impresionante. Cerré la operación en menos de 30 días.",
  },
  {
    id: 4,
    name: "Gabriela Ponce",
    location: "Córdoba",
    role: "Familia compradora",
    avatar: "GP",
    rating: 5,
    text: "Buscábamos la casa perfecta para nuestra familia en Buenos Aires y Aurum encontró exactamente lo que soñábamos. El proceso fue fluido, seguro y sin sorpresas. El nivel de atención y dedicación es lo que los distingue verdaderamente del resto.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px section-divider" />
        <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-bold tracking-[0.3em] uppercase">Testimonios</span>
            <div className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0A0A0A] mb-5 tracking-tight">
            Lo que dicen{" "}
            <span className="gold-gradient">nuestros clientes</span>
          </h2>
          <p className="text-[#6B6B6B] text-lg max-w-xl mx-auto font-light">
            La confianza de más de 200 familias e inversores nos respalda.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative bg-[#FAFAF8] border border-[#EDE8DC] p-8 hover:border-[#C9A84C]/40 hover:shadow-xl hover:shadow-[#C9A84C]/6 transition-all duration-500"
            >
              {/* Top gold line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Quote icon */}
              <Quote className="w-8 h-8 text-[#C9A84C]/20 mb-5" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#C9A84C] fill-[#C9A84C]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#4A4A4A] leading-relaxed mb-8 text-base font-light italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-[#EDE8DC]">
                <div
                  className="w-12 h-12 flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #A8892E, #C9A84C)" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-[#0A0A0A] font-bold text-sm tracking-wide">{t.name}</div>
                  <div className="text-[#8A8A8A] text-xs mt-0.5 font-light">{t.role} · {t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8 sm:gap-16 py-10 border-t border-[#EDE8DC]"
        >
          {[
            { value: "200+", label: "Clientes satisfechos" },
            { value: "4.9", label: "Calificación promedio" },
            { value: "$500M+", label: "En transacciones" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-black text-[#0A0A0A]">{stat.value}</div>
              <div className="text-[#8A8A8A] text-[11px] mt-1.5 tracking-[0.2em] uppercase font-light">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
