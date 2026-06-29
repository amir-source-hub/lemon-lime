import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
  { value: 20, suffix: "M+", label: "Tonnes produced annually", prefix: "" },
  { value: 170, suffix: "+", label: "Countries grow citrus", prefix: "" },
  { value: 4000, suffix: "+", label: "Years of cultivation", prefix: "" },
  { value: 100, suffix: "+", label: "Known citrus varieties", prefix: "" },
];

function AnimatedCounter({ target, suffix, prefix, duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = target / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-gradient-citrus">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const ORCHARD = "https://media.base44.com/images/public/6a42642a442e0fa3c0aa26cd/9f1b5242b_generated_bbc8c1e3.png";

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={ORCHARD} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="text-center"
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <p className="mt-2 text-sm md:text-base text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}