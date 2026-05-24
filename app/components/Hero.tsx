"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Search, MapPin, Home, ChevronDown } from "lucide-react";

const WHATSAPP_NUMBER = "5491100000000";
const WHATSAPP_MSG = encodeURIComponent("Hola! Me gustaría agendar una visita privada a una propiedad de Aurum Real Estate.");

export default function Hero() {
  const scrollToProperties = () => {
    document.querySelector("#propiedades")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      {/* Gold ambient glow */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/3 right-1/4 w-[800px] h-[800px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-36 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 px-5 py-2 border border-[#C9A84C]/35 bg-black/25 text-[#E8C875] text-[11px] font-medium mb-10 tracking-[0.28em] uppercase backdrop-blur-sm"
        >
          <span className="w-1 h-1 bg-[#C9A84C]" />
          Propiedades de Lujo · Argentina
          <span className="w-1 h-1 bg-[#C9A84C]" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[90px] font-black tracking-tight leading-[1.0] mb-8"
        >
          <span className="text-white block">Donde el lujo</span>
          <span className="gold-gradient block">encuentra su hogar</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light tracking-wide"
        >
          Propiedades exclusivas en las mejores ubicaciones del país.
          Asesoramiento de élite para quienes exigen lo mejor.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-9 py-4 bg-[#C9A84C] text-white font-bold text-xs tracking-[0.18em] uppercase hover:bg-[#A8892E] transition-all duration-300"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Calendar className="w-4 h-4" />
            Agendar Visita
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.button
            onClick={scrollToProperties}
            className="flex items-center gap-3 px-9 py-4 border border-white/25 text-white font-bold text-xs tracking-[0.18em] uppercase backdrop-blur-sm hover:bg-white/10 hover:border-white/40 transition-all duration-300 cursor-pointer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver Propiedades
          </motion.button>
        </motion.div>

        {/* Elegant Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white/95 backdrop-blur-xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl shadow-black/25">
            <div className="flex-1 flex items-center gap-3 px-4 py-3 border border-[#EDE8DC]">
              <MapPin className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
              <select className="w-full bg-transparent text-[#0A0A0A] text-sm outline-none cursor-pointer appearance-none font-medium">
                <option value="">Ubicación</option>
                <option>Puerto Madero</option>
                <option>Recoleta</option>
                <option>Palermo</option>
                <option>San Isidro</option>
                <option>Nordelta</option>
              </select>
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 py-3 border border-[#EDE8DC]">
              <Home className="w-4 h-4 text-[#C9A84C] flex-shrink-0" />
              <select className="w-full bg-transparent text-[#0A0A0A] text-sm outline-none cursor-pointer appearance-none font-medium">
                <option value="">Tipo de propiedad</option>
                <option>Penthouse</option>
                <option>Departamento</option>
                <option>Casa</option>
                <option>Villa</option>
                <option>Loft</option>
              </select>
            </div>
            <motion.button
              onClick={scrollToProperties}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-[#0A0A0A] text-white text-xs font-bold tracking-[0.18em] uppercase hover:bg-[#1A1A1A] transition-colors whitespace-nowrap cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Search className="w-4 h-4" />
              Buscar
            </motion.button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto"
        >
          {[
            { value: "200+", label: "Propiedades" },
            { value: "15+", label: "Años" },
            { value: "98%", label: "Satisfacción" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-[#C9A84C]">{stat.value}</div>
              <div className="text-[10px] text-white/40 mt-1.5 font-medium tracking-[0.22em] uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-[#C9A84C] transition-colors cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-[10px] font-medium tracking-[0.3em] uppercase">Explorar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
