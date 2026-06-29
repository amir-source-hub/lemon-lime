import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";

const categories = [
  { key: "taste", label: "Taste", lemon: "Sour with a bright, tangy sweetness", lime: "Sharp, more bitter with a distinctive tartness", icon: "👅" },
  { key: "color", label: "Color", lemon: "Bright yellow when ripe, green when unripe", lime: "Green when ripe, yellowish when overripe", icon: "🎨" },
  { key: "size", label: "Size", lemon: "Larger — 7–12 cm long, oval-shaped", lime: "Smaller — 3–6 cm, rounder shape", icon: "📏" },
  { key: "acidity", label: "Acidity", lemon: "pH ~2.2 — strongly acidic", lime: "pH ~2.0 — slightly more acidic", icon: "⚗️" },
  { key: "vitaminc", label: "Vitamin C", lemon: "53mg per 100g — excellent source", lime: "29mg per 100g — good source", icon: "💊" },
  { key: "aroma", label: "Aroma", lemon: "Bright, fresh, and uplifting zest", lime: "Tropical, floral, and slightly bitter notes", icon: "🌸" },
  { key: "uses", label: "Culinary Uses", lemon: "Baking, dressings, seafood, beverages, preserves", lime: "Cocktails, curries, ceviches, marinades, salsas", icon: "🍳" },
  { key: "shelf", label: "Shelf Life", lemon: "Up to 4 weeks at room temperature", lime: "About 1–2 weeks at room temperature", icon: "📅" },
  { key: "calories", label: "Calories", lemon: "29 kcal per 100g", lime: "30 kcal per 100g", icon: "🔥" },
  { key: "origin", label: "Origin", lemon: "Northeast India, Myanmar, China", lime: "Southeast Asia, likely Indonesia", icon: "🌍" },
];

export default function ComparisonSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { ref, isInView } = useScrollReveal();
  const active = categories[activeIdx];

  return (
    <section id="comparison" className="section-padding bg-deep-green relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-lime/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-lemon/5 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          title="Head to Head"
          subtitle="Explore the key differences between these citrus rivals across ten categories."
          light
        />

        <div ref={ref} className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.key}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.04 }}
              onClick={() => setActiveIdx(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeIdx === i
                  ? "bg-gradient-citrus text-deep-green shadow-lg shadow-lime/20"
                  : "bg-white/10 text-white/60 hover:bg-white/15 hover:text-white/80"
              }`}
            >
              {cat.icon} {cat.label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {/* Lemon side */}
            <div className="p-8 rounded-3xl bg-lemon/10 border border-lemon/20 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🍋</span>
                <h3 className="text-2xl font-heading font-bold text-lemon">Lemon</h3>
              </div>
              <p className="text-white/80 text-lg leading-relaxed">{active.lemon}</p>
            </div>
            {/* Lime side */}
            <div className="p-8 rounded-3xl bg-lime/10 border border-lime/20 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🍈</span>
                <h3 className="text-2xl font-heading font-bold text-lime">Lime</h3>
              </div>
              <p className="text-white/80 text-lg leading-relaxed">{active.lime}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}