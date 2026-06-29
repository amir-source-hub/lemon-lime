import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import MemoryGame from "./MemoryGame";
import FruitCatchGame from "./FruitCatchGame";
import MazeGame from "./MazeGame";
import { Grid3X3, Target, Route } from "lucide-react";

const games = [
  { id: "catch", name: "Fruit Catch", icon: Target, desc: "Catch falling citrus, dodge the rotten ones, build combos!" },
  { id: "memory", name: "Memory Match", icon: Grid3X3, desc: "Flip the cards and match all 8 citrus pairs against the clock." },
  { id: "maze", name: "Lemon Maze", icon: Route, desc: "Guide the lemon through a maze to the glowing exit." },
];

export default function GamesSection() {
  const [activeGame, setActiveGame] = useState("catch");
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="games" className="section-padding relative overflow-hidden bg-gradient-to-b from-background to-cream/40">
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-lime/10 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-lemon/10 blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          title="Mini Games"
          subtitle="Take a break and play — test your reflexes and memory with these citrus-themed games."
        />

        {/* Game selector */}
        <div ref={ref} className="flex flex-col sm:flex-row justify-center gap-3 mb-8">
          {games.map((g) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              onClick={() => setActiveGame(g.id)}
              className={`flex items-start gap-3 px-5 py-3 rounded-2xl text-left transition-all border ${
                activeGame === g.id
                  ? "bg-gradient-citrus text-deep-green border-transparent shadow-lg shadow-lime/30"
                  : "bg-card/60 text-muted-foreground border-border/50 hover:border-lime/40 hover:text-foreground"
              }`}
            >
              <g.icon className="w-5 h-5 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-heading font-semibold">{g.name}</div>
                <div className={`text-xs ${activeGame === g.id ? "text-deep-green/70" : "text-muted-foreground/80"}`}>{g.desc}</div>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div
          key={activeGame}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-md mx-auto p-5 sm:p-6 rounded-3xl bg-card border border-border/50 aureate-halo"
        >
          {activeGame === "catch" && <FruitCatchGame />}
          {activeGame === "memory" && <MemoryGame />}
          {activeGame === "maze" && <MazeGame />}
        </motion.div>
      </div>
    </section>
  );
}