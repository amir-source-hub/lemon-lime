import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Recipes", href: "#recipes" },
  { label: "Gallery", href: "#gallery" },
  { label: "Games", href: "#games" },
  { label: "Quiz", href: "#quiz" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-deep-green border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="#hero" className="inline-flex items-center gap-2 group">
              <span className="text-3xl">🍋</span>
              <span className="font-heading font-bold text-xl text-white">
                Lime <span className="text-white/40">&</span> Lemon
              </span>
            </a>
            <p className="text-white/40 text-sm mt-2 max-w-xs">
              An immersive journey into the vibrant world of citrus — science, history, and flavor.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> and citrus zest
          </p>
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Lime & Lemon. All rights reserved.
          </p>
        </div>

        {/* Decorative citrus leaves */}
        <div className="flex justify-center gap-2 mt-6">
          {["🍃", "🍋", "🍃", "🍈", "🍃"].map((e, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 0.4, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-lg"
            >
              {e}
            </motion.span>
          ))}
        </div>
      </div>
    </footer>
  );
}