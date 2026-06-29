import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function SectionHeading({ title, subtitle, align = "center", light = false }) {
  const { ref, isInView } = useScrollReveal();

  return (
    <div ref={ref} className={`mb-16 md:mb-20 ${align === "center" ? "text-center" : "text-left"}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: 80 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`h-1 rounded-full mb-6 ${align === "center" ? "mx-auto" : ""} bg-gradient-citrus`}
      />
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight ${light ? "text-white" : "text-foreground"}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className={`mt-4 text-lg md:text-xl max-w-2xl ${align === "center" ? "mx-auto" : ""} ${light ? "text-white/70" : "text-muted-foreground"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}