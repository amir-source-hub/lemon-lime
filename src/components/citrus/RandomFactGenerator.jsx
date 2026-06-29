import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Button } from "@/components/ui/button";
import { Shuffle } from "lucide-react";

const allFacts = [
  { type: "Fact", emoji: "💡", text: "A single lemon tree can produce between 500 and 600 pounds of lemons in a year." },
  { type: "Recipe", emoji: "🍳", text: "Mix lime juice, fish sauce, sugar, and chili for a perfect Thai dipping sauce." },
  { type: "Trivia", emoji: "🧠", text: "The word 'lemon' likely comes from the Old French 'limon,' borrowed from Arabic 'laymūn.'" },
  { type: "Country", emoji: "🌍", text: "Argentina's Tucumán province is called the 'Garden of the Republic' due to its massive lemon orchards." },
  { type: "Nutrition", emoji: "💊", text: "One medium lemon provides 31% of the recommended daily intake of Vitamin C." },
  { type: "Fact", emoji: "💡", text: "Lemons were so rare in the past that kings gave them as gifts at royal courts." },
  { type: "Recipe", emoji: "🍳", text: "Freeze lemon zest in ice cube trays with olive oil for instant cooking starters." },
  { type: "Trivia", emoji: "🧠", text: "Christopher Columbus brought citrus seeds to Hispaniola in 1493 on his second voyage." },
  { type: "Country", emoji: "🌍", text: "The Amalfi Coast in Italy has been growing lemons for over 1,000 years." },
  { type: "Nutrition", emoji: "💊", text: "Limes contain flavonoids with antioxidant and anti-cancer properties." },
  { type: "Fact", emoji: "💡", text: "In Victorian England, lemon trees were a status symbol, grown in special 'orangeries.'" },
  { type: "Recipe", emoji: "🍳", text: "Rub a cut lemon on your cutting board after handling garlic to remove the odor." },
];

export default function RandomFactGenerator() {
  const [fact, setFact] = useState(null);
  const { ref, isInView } = useScrollReveal();

  const generate = () => {
    const random = allFacts[Math.floor(Math.random() * allFacts.length)];
    setFact({ ...random, key: Date.now() });
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="max-w-2xl mx-auto text-center">
        <SectionHeading
          title="Citrus Fortune"
          subtitle="Feeling lucky? Hit the button for a random citrus surprise."
        />

        <div ref={ref}>
          <Button
            onClick={generate}
            size="lg"
            className="bg-gradient-citrus text-deep-green font-heading font-bold text-lg px-10 py-6 rounded-full hover:scale-105 transition-transform shadow-lg shadow-lime/20 gap-2"
          >
            <Shuffle className="w-5 h-5" />
            Give Me a Citrus Fact
          </Button>

          <div className="mt-10 min-h-[160px]" aria-live="polite">
            <AnimatePresence mode="wait">
              {fact && (
                <motion.div
                  key={fact.key}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="p-8 rounded-3xl bg-card border border-border/50 aureate-halo"
                >
                  <span className="text-4xl mb-3 block">{fact.emoji}</span>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-citrus text-deep-green mb-3">
                    {fact.type}
                  </span>
                  <p className="text-lg leading-relaxed text-foreground/80">{fact.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}