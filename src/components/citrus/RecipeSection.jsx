import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Clock, Search, ChefHat } from "lucide-react";

const LEMON_TART = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/2065fd865_generated_21f5893f.png";
const MOJITO = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/89bc32d7f_generated_3fbade7d.png";
const KEY_LIME_PIE = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/5ca1cf689_generated_6f06c3c4.png";
const LEMONADE = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/7b4f4a105_generated_6df64e26.png";

const recipes = [
  { name: "Classic Lemon Tart", category: "Dessert", time: "45 min", difficulty: "Medium", img: LEMON_TART, desc: "Buttery shortcrust pastry filled with silky lemon curd, topped with torched meringue peaks." },
  { name: "Key Lime Pie", category: "Dessert", time: "60 min", difficulty: "Medium", img: KEY_LIME_PIE, desc: "Tangy key lime filling on a graham cracker crust, crowned with billowy whipped cream." },
  { name: "Fresh Mojito", category: "Drinks", time: "5 min", difficulty: "Easy", img: MOJITO, desc: "Muddled mint and lime with white rum, simple syrup, and sparkling soda over crushed ice." },
  { name: "Golden Lemonade", category: "Drinks", time: "10 min", difficulty: "Easy", img: LEMONADE, desc: "Freshly squeezed lemons with raw honey and a sprig of rosemary — sunshine in a glass." },
  { name: "Lemon Herb Chicken", category: "Mains", time: "50 min", difficulty: "Medium", desc: "Roasted chicken thighs marinated in lemon, garlic, rosemary, and olive oil until golden and crispy." },
  { name: "Lime Ceviche", category: "Mains", time: "30 min", difficulty: "Easy", desc: "Fresh white fish cured in lime juice with red onion, cilantro, chili, and avocado." },
  { name: "Lemon Poppy Muffins", category: "Dessert", time: "35 min", difficulty: "Easy", desc: "Light, fluffy muffins bursting with lemon zest and studded with crunchy poppy seeds." },
  { name: "Lime Coconut Sorbet", category: "Dessert", time: "20 min", difficulty: "Easy", desc: "Refreshing dairy-free sorbet blending lime juice with creamy coconut milk and a hint of vanilla." },
];

const categories = ["All", "Dessert", "Drinks", "Mains"];

export default function RecipeSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { ref, isInView } = useScrollReveal();

  const filtered = recipes.filter((r) => {
    const matchCat = activeCategory === "All" || r.category === activeCategory;
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="recipes" className="section-padding bg-deep-green relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-lemon/5 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          title="Recipe Showcase"
          subtitle="From tangy tarts to refreshing drinks — curated citrus recipes to brighten your kitchen."
          light
        />

        <div ref={ref} className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-citrus text-deep-green"
                    : "bg-white/10 text-white/60 hover:bg-white/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-lime/50 transition-colors"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((recipe, i) => (
              <motion.div
                key={recipe.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-lime/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden bg-white/5">
                  {recipe.img ? (
                    <img src={recipe.img} alt={recipe.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ChefHat className="w-12 h-12 text-white/20" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-lime/20 text-lime font-medium">{recipe.category}</span>
                    <span className="text-xs text-white/40 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {recipe.time}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-white text-sm">{recipe.name}</h3>
                  <p className="text-xs text-white/50 mt-1.5 leading-relaxed line-clamp-2">{recipe.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}