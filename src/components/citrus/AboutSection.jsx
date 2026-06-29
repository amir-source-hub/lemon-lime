import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Leaf, Droplets, Sun, Globe } from "lucide-react";

const LEMON_IMG = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/0b600f101_generated_4ae7d4f7.png";
const LIME_IMG = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/e85e11d88_generated_3fc61241.png";

const lemonFacts = [
  { icon: Leaf, title: "Citrus limon", text: "Lemons belong to the Rutaceae family and are thought to be a hybrid of bitter orange and citron, originating in South Asia." },
  { icon: Sun, title: "Year-Round Harvest", text: "Lemon trees are evergreen and can produce fruit continuously throughout the year in warm climates." },
  { icon: Droplets, title: "6% Citric Acid", text: "The juice of a lemon is about 5–6% citric acid, giving it a distinctive sour taste and a pH of around 2.2." },
  { icon: Globe, title: "Global Reach", text: "India, Mexico, and China are the world's top producers, with over 20 million tonnes harvested annually." },
];

const limeFacts = [
  { icon: Leaf, title: "Citrus aurantiifolia", text: "Limes are smaller, rounder citrus fruits with thinner skin. Key limes and Persian limes are the most common varieties." },
  { icon: Sun, title: "Tropical Origins", text: "Native to Southeast Asia, limes thrive in tropical and subtropical climates, preferring warm, humid conditions." },
  { icon: Droplets, title: "Higher Acidity", text: "Limes are slightly more acidic than lemons, with a pH around 2.0, and contain less sugar, giving them a sharper bite." },
  { icon: Globe, title: "Culinary Essential", text: "Central to Mexican, Thai, Indian, and Caribbean cuisines — used in everything from ceviche to curries to cocktails." },
];

function FruitCard({ img, name, facts, direction }) {
  const { ref, isInView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: direction === "left" ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center"
    >
      <div className="relative mb-8 group">
        <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden aureate-halo">
          <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </div>
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-lime/20 pointer-events-none" />
      </div>
      <h3 className="text-3xl md:text-4xl font-heading font-bold mb-8">{name}</h3>
      <div className="grid gap-4 w-full">
        {facts.map((fact, i) => (
          <motion.div
            key={fact.title}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:aureate-halo transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-citrus flex items-center justify-center flex-shrink-0">
              <fact.icon className="w-5 h-5 text-deep-green" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-sm">{fact.title}</h4>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{fact.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="The Citrus Duo"
          subtitle="Two fruits, millions of years of evolution, and an endless world of flavor. Meet the stars of our story."
        />
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <FruitCard img={LEMON_IMG} name="Lemon" facts={lemonFacts} direction="left" />
          <FruitCard img={LIME_IMG} name="Lime" facts={limeFacts} direction="right" />
        </div>
      </div>
    </section>
  );
}