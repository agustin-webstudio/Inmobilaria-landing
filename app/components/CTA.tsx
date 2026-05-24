"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Key } from "lucide-react";

const WHATSAPP_NUMBER = "5491100000000";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola! Me gustaría agendar una visita privada a una propiedad de Aurum Real Estate."
);

export default function CTA() {
  return (
    <section className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle gold grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage: `linear-gradient(rgba(201,168,76,1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Ambient gold glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(201,168,76,0.055) 0%, transparent 65%)" }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)" }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative text-center">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="inline-flex items-center justify-center w-20 h-20 border-2 border-[#C9A84C] bg-[#C9A84C]/10 mb-10 animate-float"
        >
          <Key className="w-9 h-9 text-[#C9A84C]" strokeWidth={1.5} />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight"
        >
          Agende su{" "}
          <span className="gold-gradient">visita privada</span>
          <br />
          hoy mismo
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/45 text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Nuestros asesores están disponibles para acompañarle en una visita exclusiva
          a las propiedades de su interés. Sin compromiso, con total discreción.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-10 py-5 bg-[#C9A84C] text-white font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#A8892E] transition-all duration-300"
            whileHover={{ scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.97 }}
          >
            <Calendar className="w-5 h-5" />
            Agendar Visita Ahora
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola! Me gustaría consultar sobre el portafolio de propiedades de Aurum Real Estate.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-5 border border-white/18 text-white/65 font-bold text-xs tracking-[0.2em] uppercase hover:border-white/35 hover:text-white hover:bg-white/5 transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver portafolio
          </motion.a>
        </motion.div>

        {/* Trust signals */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-white/22 text-[11px] tracking-[0.2em] uppercase font-light"
        >
          Respuesta inmediata · Asesoramiento sin costo · Absoluta discreción
        </motion.p>
      </div>
    </section>
  );
}
