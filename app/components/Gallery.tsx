"use client";

import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import Image from "next/image";

const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
    alt: "Sala de living de lujo",
    label: "Interiores Premium",
    span: "col-span-1 row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    alt: "Residencia moderna exterior",
    label: "Residencias",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    alt: "Villa con piscina",
    label: "Villas de Lujo",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    alt: "Casa de lujo exterior",
    label: "Casas Premium",
    span: "col-span-2 row-span-1",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    alt: "Suite principal",
    label: "Suite Principal",
    span: "col-span-1 row-span-1",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    alt: "Cocina de diseño",
    label: "Diseño de Interiores",
    span: "col-span-1 row-span-1",
  },
];

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Gallery() {
  return (
    <section id="galeria" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-[11px] font-bold tracking-[0.3em] uppercase">Galería</span>
            <div className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 tracking-tight">
            Espacios que{" "}
            <span className="gold-gradient">inspiran</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light">
            Una selección visual de las propiedades más exclusivas de nuestro portafolio.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[220px]">
          {galleryItems.map((galleryItem, index) => (
            <motion.div
              key={galleryItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
              className={`group relative overflow-hidden bg-[#1A1A1A] ${galleryItem.span}`}
            >
              <Image
                src={galleryItem.src}
                alt={galleryItem.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5">
                <div className="flex items-center justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <p className="text-white text-sm font-semibold tracking-wide">{galleryItem.label}</p>
                  <div className="w-8 h-8 border border-white/30 flex items-center justify-center">
                    <Expand className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              </div>

              {/* Gold top line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A84C] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-7 py-3.5 border border-white/12 text-white/50 font-medium text-sm tracking-wide hover:border-[#C9A84C]/50 hover:text-white hover:bg-[#C9A84C]/8 transition-all duration-300"
          >
            <IconInstagram className="w-4 h-4 group-hover:text-[#C9A84C] transition-colors" />
            Seguir en Instagram
            <span className="text-[#C9A84C] text-xs font-semibold tracking-wide">@aurumrealestate</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
