"use client";

import { motion } from "framer-motion";
import { Award, TrendingUp, Building2, Users, Shield, Globe } from "lucide-react";

const features = [
  {
    icon: Award,
    number: "01",
    title: "Asesoramiento Experto",
    description: "Nuestro equipo con más de 15 años de trayectoria te guía en cada etapa, desde la búsqueda inicial hasta la firma del escritura.",
  },
  {
    icon: TrendingUp,
    number: "02",
    title: "Inversiones Inteligentes",
    description: "Identificamos las mejores oportunidades del mercado para maximizar el retorno de su inversión inmobiliaria a corto y largo plazo.",
  },
  {
    icon: Building2,
    number: "03",
    title: "Propiedades Exclusivas",
    description: "Acceda a un portafolio de propiedades que no están disponibles en el mercado abierto. Joyas inmobiliarias reservadas para nuestros clientes.",
  },
  {
    icon: Users,
    number: "04",
    title: "Atención Personalizada",
    description: "Cada cliente cuenta con un asesor dedicado que conoce sus necesidades en profundidad. Discreción y confidencialidad absolutas garantizadas.",
  },
  {
    icon: Shield,
    number: "05",
    title: "Seguridad Jurídica",
    description: "Respaldamos cada operación con un equipo legal especializado. Documentación impecable, procesos transparentes y sin sorpresas.",
  },
  {
    icon: Globe,
    number: "06",
    title: "Presencia Internacional",
    description: "Conectamos compradores e inversores de todo el mundo con las mejores propiedades en Argentina. Red global, expertise local.",
  },
];

export default function WhyUs() {
  return (
    <section id="nosotros" className="py-28 bg-[#FAFAF8] relative overflow-hidden">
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
            <span className="text-[#C9A84C] text-[11px] font-bold tracking-[0.3em] uppercase">Por Qué Elegirnos</span>
            <div className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#0A0A0A] mb-5 tracking-tight">
            Excelencia en cada{" "}
            <span className="gold-gradient">detalle</span>
          </h2>
          <p className="text-[#6B6B6B] text-lg max-w-2xl mx-auto font-light">
            Somos más que una inmobiliaria. Somos su socio estratégico en el mundo del real estate de lujo.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group relative p-8 bg-white border border-[#EDE8DC] hover:border-[#C9A84C]/40 hover:shadow-xl hover:shadow-[#C9A84C]/6 transition-all duration-500 cursor-default"
              >
                {/* Top gold line on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Large background number */}
                <div className="text-[#F5F0E8] font-black text-5xl tracking-tighter mb-4 leading-none group-hover:text-[#C9A84C]/15 transition-colors duration-500 select-none">
                  {feature.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 border border-[#C9A84C]/30 bg-[#C9A84C]/8 flex items-center justify-center mb-5 group-hover:bg-[#C9A84C] group-hover:border-[#C9A84C] transition-all duration-300">
                  <Icon className="w-5 h-5 text-[#C9A84C] group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="text-[#0A0A0A] font-bold text-lg mb-3 leading-tight tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-[#6B6B6B] text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
