import { motion } from "framer-motion";
import { ChevronDown, Sparkles, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_BG = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/9f4928ef9_generated_1e933c11.png";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={HERO_BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/80 text-sm font-medium">
            <Sparkles className="w-4 h-4 text-lemon" />
            The Citrus Experience
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-black tracking-tight text-white leading-none"
        >
          <span className="text-gradient-lime">Lime</span>
          <span className="text-white/40 mx-2 md:mx-4">&</span>
          <span className="text-gradient-lemon">Lemon</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-6 md:mt-8 text-lg md:text-2xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Discover the surprising world behind nature's most iconic citrus fruits — their science, history, and delicious secrets.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#about">
            <Button size="lg" className="bg-gradient-citrus text-deep-green font-heading font-semibold text-lg px-8 py-6 rounded-full hover:scale-105 transition-transform shadow-lg shadow-lime/30">
              <Sparkles className="w-5 h-5 mr-2" />
              Explore
            </Button>
          </a>
          <a href="#quiz">
            <Button size="lg" variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm font-heading font-semibold text-lg px-8 py-6 rounded-full hover:bg-white/20 transition-all">
              <Gamepad2 className="w-5 h-5 mr-2" />
              Play Quiz
            </Button>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors">
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </motion.div>
    </section>
  );
}