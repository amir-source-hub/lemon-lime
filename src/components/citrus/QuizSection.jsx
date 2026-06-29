import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

const questions = [
  { q: "Which fruit is typically more acidic?", options: ["Lemon", "Lime", "They're equal", "Orange"], answer: 1 },
  { q: "Which country produces the most lemons?", options: ["Mexico", "Spain", "India", "Brazil"], answer: 2 },
  { q: "What vitamin are citrus fruits famous for?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], answer: 2 },
  { q: "Do lemons float or sink in water?", options: ["Float", "Sink", "It depends on size", "Neither"], answer: 0 },
  { q: "Which fruit is used in a traditional Mojito?", options: ["Lemon", "Lime", "Orange", "Grapefruit"], answer: 1 },
  { q: "What is the approximate pH of lemon juice?", options: ["1.0", "2.2", "4.0", "6.5"], answer: 1 },
  { q: "Where did lemons originally come from?", options: ["Africa", "South America", "South Asia", "Europe"], answer: 2 },
  { q: "What gives citrus fruits their sour taste?", options: ["Vitamin C", "Citric acid", "Fructose", "Pectin"], answer: 1 },
  { q: "Which British sailors were nicknamed 'Limeys'?", options: ["Pirates", "Royal Navy", "Merchants", "Fishermen"], answer: 1 },
  { q: "How much Vitamin C does 100g of lemon contain?", options: ["23mg", "53mg", "83mg", "103mg"], answer: 1 },
  { q: "Which citrus is key to Italian Limoncello?", options: ["Lime", "Grapefruit", "Lemon", "Tangerine"], answer: 2 },
  { q: "Lemon trees can produce fruit in which seasons?", options: ["Spring only", "Summer only", "Winter only", "All year"], answer: 3 },
  { q: "Which region is Europe's lemon capital?", options: ["Provence", "Tuscany", "Murcia", "Algarve"], answer: 2 },
  { q: "What was lemon juice historically used as?", options: ["Hair dye", "Invisible ink", "Glue", "Fuel"], answer: 1 },
  { q: "Which country is the world's top lime producer?", options: ["India", "Mexico", "Brazil", "China"], answer: 1 },
];

export default function QuizSection() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const { ref, isInView } = useScrollReveal();

  const handleSelect = (idx) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === questions[current].answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
      confetti({ particleCount: 150, spread: 80, colors: ["#A4EB30", "#F9E219", "#FF8C00"] });
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
  };

  const pct = ((current + (showResult ? 1 : 0)) / questions.length) * 100;

  return (
    <section id="quiz" className="section-padding bg-deep-green relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-lime/5 blur-3xl" />

      <div className="max-w-2xl mx-auto relative z-10">
        <SectionHeading title="Citrus Quiz" subtitle="Test your knowledge — 15 questions about the wonderful world of citrus." light />

        <div ref={ref}>
          {!finished ? (
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8"
            >
              {/* Progress */}
              <div className="flex items-center justify-between mb-4 text-sm text-white/50">
                <span>Question {current + 1} of {questions.length}</span>
                <span className="font-semibold text-lime">{score} pts</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 mb-6">
                <motion.div
                  className="h-full rounded-full bg-gradient-citrus"
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <h3 className="text-lg md:text-xl font-heading font-semibold text-white mb-6">{questions[current].q}</h3>

              <div className="grid gap-3">
                {questions[current].options.map((opt, i) => {
                  const isCorrect = i === questions[current].answer;
                  const isSelected = i === selected;
                  let cls = "bg-white/10 border-white/10 text-white/80 hover:bg-white/15";
                  if (showResult) {
                    if (isCorrect) cls = "bg-lime/20 border-lime/40 text-lime";
                    else if (isSelected && !isCorrect) cls = "bg-red-500/20 border-red-500/40 text-red-400";
                    else cls = "bg-white/5 border-white/5 text-white/40";
                  }
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      className={`flex items-center gap-3 p-4 rounded-xl border text-left text-sm font-medium transition-all ${cls}`}
                    >
                      <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center text-xs flex-shrink-0">
                        {showResult && isCorrect ? <CheckCircle className="w-4 h-4" /> : showResult && isSelected ? <XCircle className="w-4 h-4" /> : String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {showResult && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex justify-end">
                  <Button onClick={handleNext} className="bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
                    {current < questions.length - 1 ? "Next" : "See Results"} <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center"
            >
              <Trophy className="w-16 h-16 text-lemon mx-auto mb-4" />
              <h3 className="text-3xl font-heading font-bold text-white mb-2">
                {score >= 12 ? "Citrus Master!" : score >= 8 ? "Great Job!" : score >= 5 ? "Not Bad!" : "Keep Learning!"}
              </h3>
              <p className="text-5xl font-heading font-black text-gradient-citrus mb-2">{score}/{questions.length}</p>
              <p className="text-white/50 mb-6">
                {score >= 12 ? "You're a true citrus expert." : score >= 8 ? "Impressive citrus knowledge!" : "Try again to improve your score."}
              </p>
              <Button onClick={restart} className="bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
                <RotateCcw className="w-4 h-4" /> Play Again
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}