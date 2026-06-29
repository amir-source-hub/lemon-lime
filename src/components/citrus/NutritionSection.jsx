import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";

const nutrients = [
  { name: "Calories", lemon: 29, lime: 30, unit: "kcal", max: 50 },
  { name: "Vitamin C", lemon: 53, lime: 29, unit: "mg", max: 60 },
  { name: "Carbs", lemon: 9.3, lime: 10.5, unit: "g", max: 15 },
  { name: "Fiber", lemon: 2.8, lime: 2.8, unit: "g", max: 5 },
  { name: "Sugar", lemon: 2.5, lime: 1.7, unit: "g", max: 5 },
  { name: "Potassium", lemon: 138, lime: 102, unit: "mg", max: 200 },
  { name: "Calcium", lemon: 26, lime: 33, unit: "mg", max: 50 },
];

function CircularProgress({ value, max, color, label, unit, delay }) {
  const { ref, isInView } = useScrollReveal();
  const pct = (value / max) * 100;
  const r = 54;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center"
    >
      <div className="relative w-32 h-32 md:w-36 md:h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/50" />
          <motion.circle
            cx="60" cy="60" r={r} fill="none"
            stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={isInView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl md:text-2xl font-heading font-bold">{value}</span>
          <span className="text-xs text-muted-foreground">{unit}</span>
        </div>
      </div>
      <span className="mt-3 text-sm font-medium text-muted-foreground">{label}</span>
    </motion.div>
  );
}

export default function NutritionSection() {
  const [fruit, setFruit] = useState("lemon");
  const data = fruit === "lemon" ? "lemon" : "lime";
  const color = fruit === "lemon" ? "#F9E219" : "#A4EB30";

  return (
    <section id="nutrition" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Nutrition Facts"
          subtitle="Per 100g of raw fruit — see how lemon and lime stack up nutritionally."
        />

        <div className="flex justify-center gap-3 mb-12">
          {["lemon", "lime"].map((f) => (
            <button
              key={f}
              onClick={() => setFruit(f)}
              className={`px-6 py-3 rounded-full font-heading font-semibold text-sm transition-all duration-300 ${
                fruit === f
                  ? f === "lemon" ? "bg-gradient-lemon text-deep-green shadow-lg" : "bg-gradient-lime text-deep-green shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {f === "lemon" ? "🍋 Lemon" : "🍈 Lime"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10 justify-items-center">
          {nutrients.map((n, i) => (
            <CircularProgress
              key={`${data}-${n.name}`}
              value={n[data]}
              max={n.max}
              color={color}
              label={n.name}
              unit={n.unit}
              delay={i * 0.08}
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-12"
        >
          Data based on USDA National Nutrient Database. Values per 100g of raw fruit.
        </motion.p>
      </div>
    </section>
  );
}