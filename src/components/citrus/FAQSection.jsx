import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "Are lemons and limes the same fruit?", a: "No. While they're both citrus fruits in the Rutaceae family, they're different species. Lemons (Citrus limon) are larger, oval, and yellow; limes (Citrus aurantiifolia) are smaller, rounder, and green. They have distinct flavor profiles and nutritional values." },
  { q: "Which has more Vitamin C — lemon or lime?", a: "Lemons contain nearly twice the Vitamin C of limes — about 53mg per 100g compared to lime's 29mg. However, both are excellent sources relative to the recommended daily intake." },
  { q: "Can you substitute lemon for lime in recipes?", a: "Often yes, but with caveats. Limes tend to be more bitter and aromatic, while lemons are brighter and sweeter. In cocktails, ceviche, or Thai dishes, the swap noticeably changes the flavor profile." },
  { q: "Why do lemons float but limes sink?", a: "Density! Lemons have a thicker, spongier rind (pith) that traps air, making them less dense than water. Limes have thinner rinds and are slightly denser overall, causing them to sink." },
  { q: "How should I store citrus fruits?", a: "At room temperature, lemons last 1–2 weeks and limes about 1 week. Refrigerated in a sealed bag, lemons can last up to 4 weeks and limes about 2–3 weeks. Cut citrus should be refrigerated and used within 3 days." },
  { q: "Are citrus seeds safe to eat?", a: "Yes, citrus seeds are non-toxic and safe to swallow. They're bitter-tasting but won't cause harm. Some people even use them for growing new citrus trees at home!" },
  { q: "What makes citrus fruits sour?", a: "Citric acid — lemons contain about 5–6% and limes about 5–6% as well. This organic acid gives them their characteristic tang and also acts as a natural preservative." },
  { q: "Can citrus fruits help with weight loss?", a: "Citrus fruits are low in calories, high in fiber, and contain compounds that may boost metabolism. While no single food causes weight loss, incorporating citrus into a balanced diet supports healthy eating." },
  { q: "Is it true lemons can generate electricity?", a: "Yes! The citric acid in lemons acts as an electrolyte. With zinc and copper electrodes, a single lemon can produce about 0.9 volts — enough to light a small LED." },
  { q: "What's the best way to get maximum juice from citrus?", a: "Roll the fruit firmly on a countertop before cutting, or microwave it for 10–15 seconds. This breaks down the internal membranes and releases significantly more juice." },
];

export default function FAQSection() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="Common Questions"
          subtitle="Everything you ever wanted to know about citrus — answered."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border/50 rounded-2xl px-6 data-[state=open]:aureate-halo transition-all duration-300 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-sm md:text-base hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}