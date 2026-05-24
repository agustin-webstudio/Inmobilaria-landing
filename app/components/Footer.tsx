"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconLinkedIn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const WHATSAPP_NUMBER = "5491100000000";

const footerLinks = {
  propiedades: [
    { label: "Penthouses", href: "#propiedades" },
    { label: "Departamentos", href: "#propiedades" },
    { label: "Casas y Villas", href: "#propiedades" },
    { label: "Lofts", href: "#propiedades" },
    { label: "Inversiones", href: "#propiedades" },
  ],
  empresa: [
    { label: "Sobre Nosotros", href: "#nosotros" },
    { label: "Galería", href: "#galeria" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0C0C0C] border-t border-white/6 relative overflow-hidden">
      {/* Top gold accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C9A84C, #E8C875, #C9A84C, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-10 border-2 border-[#C9A84C] flex items-center justify-center flex-shrink-0">
                <span className="text-[#C9A84C] font-black text-xl">A</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-black text-base tracking-[0.25em] text-white">AURUM</span>
                <span className="text-[9px] tracking-[0.35em] font-semibold text-[#C9A84C] mt-0.5">REAL ESTATE</span>
              </div>
            </motion.div>

            <p className="text-white/30 text-sm leading-relaxed mb-8 font-light">
              La inmobiliaria de lujo de referencia en Argentina. Propiedades exclusivas, asesoramiento experto y resultados excepcionales.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: IconInstagram, href: "https://instagram.com/", label: "Instagram" },
                { icon: IconLinkedIn, href: "https://linkedin.com/", label: "LinkedIn" },
                { icon: IconFacebook, href: "https://facebook.com/", label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-white/25 hover:text-[#C9A84C] hover:border-[#C9A84C]/40 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Properties links */}
          <div>
            <h4 className="text-white/60 font-bold text-[10px] mb-6 tracking-[0.28em] uppercase">Propiedades</h4>
            <ul className="space-y-3">
              {footerLinks.propiedades.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/28 hover:text-[#C9A84C] text-sm font-light transition-colors duration-200 cursor-pointer text-left tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-white/60 font-bold text-[10px] mb-6 tracking-[0.28em] uppercase">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/28 hover:text-[#C9A84C] text-sm font-light transition-colors duration-200 cursor-pointer text-left tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white/60 font-bold text-[10px] mb-6 tracking-[0.28em] uppercase">Contacto</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/28 hover:text-[#C9A84C] transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-light">+54 9 11 0000-0000</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contacto@aurumrealestate.com"
                  className="flex items-start gap-3 text-white/28 hover:text-[#C9A84C] transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-light">contacto@aurumrealestate.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/28">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm font-light">Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-start gap-3 text-white/28">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm font-light">Lun–Vie 9:00–19:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/18 text-xs tracking-wide font-light">
            © {currentYear} Aurum Real Estate. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <button className="text-white/18 hover:text-[#C9A84C] text-xs font-light transition-colors cursor-pointer tracking-wide">
              Política de privacidad
            </button>
            <button className="text-white/18 hover:text-[#C9A84C] text-xs font-light transition-colors cursor-pointer tracking-wide">
              Términos de uso
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
