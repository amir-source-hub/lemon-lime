import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RotateCcw, Trophy, Timer, FlipHorizontal } from "lucide-react";
import { Citrus, Leaf, Sun, Droplet, Sprout, Flower2, Wind, Snowflake } from "lucide-react";

const ICONS = [
  { Icon: Citrus, color: "#A4EB30", ring: "#5a8a1a", name: "Lime" },
  { Icon: Sun, color: "#F9E219", ring: "#b8a800", name: "Sun" },
  { Icon: Droplet, color: "#7ED957", ring: "#3d7a1f", name: "Dew" },
  { Icon: Leaf, color: "#4d8a2a", ring: "#2a4d14", name: "Leaf" },
  { Icon: Sprout, color: "#A4EB30", ring: "#5a8a1a", name: "Sprout" },
  { Icon: Flower2, color: "#FF8C00", ring: "#a85a00", name: "Bloom" },
  { Icon: Wind, color: "#c5f06e", ring: "#7a9a3a", name: "Wind" },
  { Icon: Snowflake, color: "#9ad7ff", ring: "#4a7aa8", name: "Frost" },
];

const HS_KEY = "zq_memory_best";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MemoryGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [won, setWon] = useState(false);
  const [best, setBest] = useState(null);
  const lockRef = useRef(false);

  useEffect(() => {
    const v = localStorage.getItem(HS_KEY);
    if (v) setBest(JSON.parse(v));
  }, []);

  const initGame = useCallback(() => {
    const deck = shuffle([...ICONS, ...ICONS].map((d, i) => ({ ...d, id: i })));
    setCards(deck);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTime(0);
    setWon(false);
    setRunning(false);
    lockRef.current = false;
  }, []);

  useEffect(() => { initGame(); }, [initGame]);

  // timer
  useEffect(() => {
    if (!running || won) return;
    const t = setInterval(() => setTime((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running, won]);

  // match logic
  useEffect(() => {
    if (flipped.length !== 2) return;
    lockRef.current = true;
    const [a, b] = flipped;
    setMoves((m) => m + 1);
    if (cards[a].name === cards[b].name) {
      setMatched((prev) => [...prev, cards[a].name]);
      setFlipped([]);
      lockRef.current = false;
    } else {
      setTimeout(() => { setFlipped([]); lockRef.current = false; }, 800);
    }
  }, [flipped, cards]);

  // win check
  useEffect(() => {
    if (matched.length === ICONS.length && matched.length > 0) {
      setWon(true);
      setRunning(false);
      setBest((prev) => {
        const score = { moves, time };
        if (!prev || moves < prev.moves || (moves === prev.moves && time < prev.time)) {
          localStorage.setItem(HS_KEY, JSON.stringify(score));
          return score;
        }
        return prev;
      });
    }
  }, [matched, moves, time]);

  const handleClick = (idx) => {
    if (lockRef.current || flipped.includes(idx) || matched.includes(cards[idx].name) || won) return;
    if (!running) setRunning(true);
    setFlipped((prev) => [...prev, idx]);
  };

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="text-center">
      {/* Stats bar */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <FlipHorizontal className="w-3.5 h-3.5" /> <span className="font-bold text-foreground">{moves}</span>
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Timer className="w-3.5 h-3.5" /> <span className="font-bold text-foreground tabular-nums">{fmt(time)}</span>
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={initGame} className="gap-1 h-8">
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </Button>
      </div>

      {won ? (
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="py-10 flex flex-col items-center gap-3"
        >
          <motion.div
            initial={{ rotate: -20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 220 }}
          >
            <Trophy className="w-14 h-14 text-lemon drop-shadow-[0_0_12px_rgba(249,226,25,0.5)]" />
          </motion.div>
          <h3 className="text-2xl font-heading font-bold text-gradient-citrus">You Won!</h3>
          <p className="text-muted-foreground text-sm">
            {moves} moves · {fmt(time)}
          </p>
          {best && (
            <p className="text-xs text-lemon flex items-center gap-1">
              <Trophy className="w-3 h-3" /> Best: {best.moves} moves · {fmt(best.time)}
            </p>
          )}
          <Button onClick={initGame} className="mt-3 bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
            <RotateCcw className="w-4 h-4" /> Play Again
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-4 gap-2.5">
          {cards.map((card, i) => {
            const isFlipped = flipped.includes(i) || matched.includes(card.name);
            const isMatched = matched.includes(card.name);
            const { Icon } = card;
            return (
              <motion.button
                key={card.id}
                whileTap={{ scale: 0.92 }}
                onClick={() => handleClick(i)}
                className="relative aspect-square rounded-xl [perspective:800px]"
              >
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                >
                  {/* back */}
                  <div
                    className="absolute inset-0 rounded-xl border flex items-center justify-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-lime/15 to-lemon/15 border border-lime/25 group-hover:from-lime/25" />
                    <span className="relative font-heading font-black text-2xl text-gradient-citrus select-none">?</span>
                  </div>
                  {/* front */}
                  <div
                    className={`absolute inset-0 rounded-xl border flex items-center justify-center ${isMatched ? "bg-gradient-to-br from-lime/30 to-lemon/30 border-lime/60" : "bg-gradient-to-br from-lime/20 to-lemon/20 border-lime/40"}`}
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <Icon
                      className="w-7 h-7"
                      style={{ color: card.color }}
                      strokeWidth={2.2}
                    />
                  </div>
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}