import { motion } from "framer-motion";

export default function FloatingFruit({ emoji = "🍋", size = 40, top, left, right, bottom, delay = 0, duration = 6 }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none z-0"
      style={{ top, left, right, bottom, fontSize: size }}
      animate={{
        y: [0, -20, 0, 15, 0],
        rotate: [0, 5, -3, 8, 0],
        scale: [1, 1.05, 0.98, 1.02, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      {emoji}
    </motion.div>
  );
}