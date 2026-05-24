"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Galería", href: "#galeria" },
  { label: "Testimonios", href: "#testimonios" },
];

const WHATSAPP_NUMBER = "5491100000000";
const WHATSAPP_MSG = encodeURIComponent("Hola! Me gustaría agendar una visita privada a una propiedad de Aurum Real Estate.");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/98 backdrop-blur-xl border-b border-[#EDE8DC] shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#inicio"
              onClick={(e) => { e.preventDefault(); handleNav("#inicio"); }}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="w-10 h-10 border-2 border-[#C9A84C] flex items-center justify-center flex-shrink-0">
                <span className="text-[#C9A84C] font-black text-xl tracking-wider">A</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-black text-base tracking-[0.25em] leading-tight transition-colors ${
                  scrolled ? "text-[#0A0A0A]" : "text-white"
                }`}>
                  AURUM
                </span>
                <span className="text-[9px] tracking-[0.35em] font-semibold text-[#C9A84C] leading-tight mt-0.5">
                  REAL ESTATE
                </span>
              </div>
            </motion.a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer tracking-wide ${
                    scrolled
                      ? "text-[#4A4A4A] hover:text-[#0A0A0A]"
                      : "text-white/75 hover:text-white"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center">
              <motion.a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 bg-[#C9A84C] text-white text-xs font-bold tracking-[0.15em] uppercase hover:bg-[#A8892E] transition-all duration-300"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone className="w-3.5 h-3.5" />
                Agendar Visita
              </motion.a>
            </div>

            {/* Mobile menu button */}
            <motion.button
              className={`md:hidden p-2 transition-colors ${
                scrolled ? "text-[#4A4A4A] hover:text-[#0A0A0A]" : "text-white/80 hover:text-white"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-20 left-0 right-0 z-40 bg-white/99 backdrop-blur-xl border-b border-[#EDE8DC] overflow-hidden shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => handleNav(link.href)}
                  className="w-full text-left px-4 py-3 text-[#4A4A4A] hover:text-[#0A0A0A] hover:bg-[#F5F0E8] transition-all cursor-pointer font-medium text-sm tracking-wide"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.07 }}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C9A84C] text-white font-bold text-xs tracking-[0.15em] uppercase"
              >
                <Phone className="w-4 h-4" />
                Agendar Visita
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
