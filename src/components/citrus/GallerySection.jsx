import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { X, ZoomIn } from "lucide-react";

const HERO_BG = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/9f4928ef9_generated_1e933c11.png";
const LEMON_SLICE = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/0b600f101_generated_4ae7d4f7.png";
const LIME_SLICE = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/e85e11d88_generated_3fc61241.png";
const ORCHARD = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/9f1b5242b_generated_bbc8c1e3.png";
const TART = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/2065fd865_generated_21f5893f.png";
const MOJITO = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/89bc32d7f_generated_3fbade7d.png";
const COLLECTION = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/97cc65bd1_generated_095e8dc0.png";
const LEAF = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/9f9027618_generated_f93ff0b7.png";

const images = [
  { src: HERO_BG, alt: "Lemon and lime macro", span: "col-span-2 row-span-2" },
  { src: LEMON_SLICE, alt: "Lemon cross-section", span: "" },
  { src: LIME_SLICE, alt: "Lime cross-section", span: "" },
  { src: ORCHARD, alt: "Citrus orchard", span: "col-span-2" },
  { src: TART, alt: "Lemon tart", span: "" },
  { src: MOJITO, alt: "Fresh mojito", span: "" },
  { src: LEAF, alt: "Citrus leaf dew", span: "" },
  { src: COLLECTION, alt: "Citrus collection", span: "col-span-2" },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null);
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Citrus Gallery"
          subtitle="A visual celebration of the textures, colors, and beauty of citrus."
        />

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
            />
            <button
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}