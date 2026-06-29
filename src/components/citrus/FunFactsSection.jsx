import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Plus, X, Waves, Droplet, Ship, Trees, Zap, Scale, Sparkles, Eye } from "lucide-react";

const facts = [
  { icon: Waves, title: "Lemons Float", category: "Physics", fact: "Lemons are less dense than water due to their thick rind and internal air pockets, so they bob on the surface." },
  { icon: Droplet, title: "Limes Sink", category: "Physics", fact: "Limes are denser than lemons. Their thinner rind means less trapped air — they slowly sink in water." },
  { icon: Ship, title: "Scurvy Cure", category: "History", fact: "In the 18th century, British sailors ate lemons and limes to prevent scurvy. It earned them the nickname 'Limeys.'" },
  { icon: Trees, title: "Ever-Bearing Trees", category: "Botany", fact: "Lemon trees are unique among fruit trees — they can produce fruit continuously throughout the entire year." },
  { icon: Zap, title: "Natural Battery", category: "Science", fact: "A single lemon can generate about 0.9 volts of electricity — enough to power a small LED light." },
  { icon: Scale, title: "Giant Lemons", category: "Records", fact: "The world's heaviest lemon weighed 5.265 kg (11.6 lbs), grown in Israel in 2003. That's the size of a bowling ball!" },
  { icon: Sparkles, title: "Natural Cleaner", category: "Household", fact: "The citric acid in lemons is a natural antibacterial agent — used to clean cutting boards, remove stains, and deodorize." },
  { icon: Eye, title: "Invisible Ink", category: "Espionage", fact: "Lemon juice has been used as invisible ink for centuries. The writing becomes visible when heated — a spy favorite." },
];

function FactCard({ fact, index, delay }) {
  const [open, setOpen] = useState(false);
  const { ref, isInView } = useScrollReveal();
  const Icon = fact.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="relative cursor-pointer group"
      onClick={() => setOpen(!open)}
    >
      <div className={`relative h-64 rounded-3xl border p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ${open ? "border-lime/40 bg-lime/[0.08]" : "border-white/10 bg-white/[0.04] group-hover:border-lime/40 group-hover:bg-white/[0.06]"}`}>
        {/* Index watermark */}
        <span className="absolute top-3 right-4 text-6xl font-heading font-black text-white/[0.04] leading-none select-none pointer-events-none">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Icon badge */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lime to-lemon flex items-center justify-center shadow-lg shadow-lime/20">
          <Icon className="w-7 h-7 text-deep-green" strokeWidth={2.2} />
        </div>

        {/* Title + category */}
        <div>
          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-lime mb-2">
            {fact.category}
          </span>
          <h3 className="text-xl font-heading font-bold text-white leading-tight">
            {fact.title}
          </h3>
        </div>

        {/* Hint / close */}
        <span className="flex items-center gap-1.5 text-xs text-white/40 group-hover:text-lime/80 transition-colors">
          {open ? (<><X className="w-3.5 h-3.5" /> Close</>) : (<><Plus className="w-3.5 h-3.5" /> Tap to reveal</>)}
        </span>

        {/* Slide-up reveal panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-lime to-lemon p-6 flex flex-col justify-between z-10"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-deep-green/15 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-deep-green" strokeWidth={2.2} />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-green/70">
                  {fact.category}
                </span>
              </div>
              <p className="text-base leading-relaxed text-deep-green font-medium">{fact.fact}</p>
              <span className="flex items-center gap-1.5 text-xs text-deep-green/70">
                <X className="w-3.5 h-3.5" /> Tap to close
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function FunFactsSection() {
  return (
    <section id="funfacts" className="section-padding bg-deep-green relative overflow-hidden">
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-lemon/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full bg-lime/5 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          title="Surprising Facts"
          subtitle="Tap a card to discover fascinating citrus trivia you probably didn't know."
          light
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {facts.map((f, i) => (
            <FactCard key={i} fact={f} index={i} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  );
}