import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Trophy } from "lucide-react";

const GAME_W = 340;
const GAME_H = 420;
const BASKET_W = 70;
const BASKET_H = 18;

const FRUIT_TYPES = [
  { kind: "lime", color: "#7ED957", ring: "#4d8a2a", points: 1 },
  { kind: "lemon", color: "#F9E219", ring: "#b8a800", points: 1 },
  { kind: "orange", color: "#FF8C00", ring: "#a85a00", points: 2 },
];
const ROT_COLOR = "#3a2a1a";

function drawFruit(ctx, f) {
  const r = 13;
  // glow
  ctx.beginPath();
  ctx.arc(f.x, f.y, r + 3, 0, Math.PI * 2);
  ctx.fillStyle = f.bad ? "rgba(80,40,20,0.25)" : `${f.color}33`;
  ctx.fill();
  // body
  const grad = ctx.createRadialGradient(f.x - 4, f.y - 4, 2, f.x, f.y, r);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.35, f.color);
  grad.addColorStop(1, f.ring);
  ctx.beginPath();
  ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  // rim
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = f.bad ? "#1a0f08" : f.ring;
  ctx.stroke();
  // leaf for good fruits
  if (!f.bad) {
    ctx.beginPath();
    ctx.ellipse(f.x + 2, f.y - r - 2, 4, 2, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = "#3d7a1f";
    ctx.fill();
  }
  // rotten spots
  if (f.bad) {
    ctx.beginPath();
    ctx.arc(f.x - 4, f.y - 2, 2, 0, Math.PI * 2);
    ctx.arc(f.x + 3, f.y + 3, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = "#1a0f08";
    ctx.fill();
  }
}

function drawBasket(ctx, x, y) {
  // bowl
  ctx.beginPath();
  ctx.moveTo(x - BASKET_W / 2, y - BASKET_H);
  ctx.quadraticCurveTo(x, y + 12, x + BASKET_W / 2, y - BASKET_H);
  ctx.lineTo(x + BASKET_W / 2 - 6, y - BASKET_H - 4);
  ctx.quadraticCurveTo(x, y - 2, x - BASKET_W / 2 + 6, y - BASKET_H - 4);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, y - BASKET_H, 0, y + 10);
  g.addColorStop(0, "#c98a3d");
  g.addColorStop(1, "#7a4a1a");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#5a3413";
  ctx.stroke();
  // rim
  ctx.beginPath();
  ctx.ellipse(x, y - BASKET_H - 3, BASKET_W / 2 - 4, 4, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#a86a2a";
  ctx.fill();
}

function drawHeart(ctx, x, y, filled) {
  ctx.beginPath();
  ctx.moveTo(x, y + 5);
  ctx.bezierCurveTo(x, y, x - 7, y - 2, x - 7, y + 2);
  ctx.bezierCurveTo(x - 7, y + 6, x, y + 9, x, y + 11);
  ctx.bezierCurveTo(x, y + 9, x + 7, y + 6, x + 7, y + 2);
  ctx.bezierCurveTo(x + 7, y - 2, x, y, x, y + 5);
  ctx.closePath();
  ctx.fillStyle = filled ? "#ff4d6d" : "rgba(255,255,255,0.15)";
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = filled ? "#ff4d6d" : "rgba(255,255,255,0.3)";
  ctx.stroke();
}

const HS_KEY = "zq_catch_highscore";

export default function FruitCatchGame() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | playing | over
  const [highScore, setHighScore] = useState(0);
  const gameState = useRef({
    basketX: GAME_W / 2, fruits: [], spawnTimer: 0, score: 0, lives: 3,
    combo: 0, frame: 0, difficulty: 1, popups: [],
  });

  useEffect(() => {
    const v = parseInt(localStorage.getItem(HS_KEY) || "0", 10);
    if (!Number.isNaN(v)) setHighScore(v);
  }, []);

  const startGame = () => {
    gameState.current = {
      basketX: GAME_W / 2, fruits: [], spawnTimer: 0, score: 0, lives: 3,
      combo: 0, frame: 0, difficulty: 1, popups: [],
    };
    setScore(0);
    setLives(3);
    setCombo(0);
    setPhase("playing");
  };

  const handleMove = useCallback((clientX) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = GAME_W / rect.width;
    gameState.current.basketX = Math.max(
      BASKET_W / 2,
      Math.min(GAME_W - BASKET_W / 2, (clientX - rect.left) * scaleX)
    );
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;

    const onMouse = (e) => handleMove(e.clientX);
    const onTouch = (e) => { e.preventDefault(); handleMove(e.touches[0].clientX); };
    canvas.addEventListener("mousemove", onMouse);
    canvas.addEventListener("touchmove", onTouch, { passive: false });
    canvas.addEventListener("touchstart", onTouch, { passive: false });

    const loop = () => {
      const gs = gameState.current;
      gs.frame++;
      gs.spawnTimer++;
      gs.difficulty = 1 + gs.frame / 2400; // ramps up slowly

      const spawnEvery = Math.max(18, 42 - gs.difficulty * 6);
      if (gs.spawnTimer > spawnEvery) {
        gs.spawnTimer = 0;
        const isBad = Math.random() < 0.12 + Math.min(0.12, gs.difficulty * 0.03);
        const type = FRUIT_TYPES[Math.floor(Math.random() * FRUIT_TYPES.length)];
        gs.fruits.push({
          x: Math.random() * (GAME_W - 50) + 25,
          y: -20,
          speed: 1.4 + Math.random() * 1.8 + gs.difficulty * 0.5,
          bad: isBad,
          color: isBad ? ROT_COLOR : type.color,
          ring: isBad ? "#1a0f08" : type.ring,
          points: type.points,
          rot: Math.random() * Math.PI,
        });
      }

      gs.fruits.forEach((f) => { f.y += f.speed; f.rot += 0.05; });

      const basketY = GAME_H - 28;
      gs.fruits = gs.fruits.filter((f) => {
        // catch
        if (f.y > basketY - 16 && f.y < basketY + 10 && Math.abs(f.x - gs.basketX) < BASKET_W / 2) {
          if (f.bad) {
            gs.lives--; gs.combo = 0; setLives(gs.lives); setCombo(0);
            gs.popups.push({ x: f.x, y: basketY, text: "-1 ❤", color: "#ff4d6d", life: 40 });
          } else {
            gs.combo++;
            const mult = 1 + Math.floor(gs.combo / 5);
            const gained = f.points * mult;
            gs.score += gained; setScore(gs.score); setCombo(gs.combo);
            gs.popups.push({ x: f.x, y: basketY, text: `+${gained}${mult > 1 ? ` x${mult}` : ""}`, color: "#A4EB30", life: 40 });
          }
          return false;
        }
        if (f.y > GAME_H + 20) {
          if (!f.bad) { gs.combo = 0; setCombo(0); }
          return false;
        }
        return true;
      });

      gs.popups = gs.popups.filter((p) => { p.life--; p.y -= 0.8; return p.life > 0; });

      if (gs.lives <= 0) {
        const final = gs.score;
        setHighScore((prev) => {
          const nh = Math.max(prev, final);
          localStorage.setItem(HS_KEY, String(nh));
          return nh;
        });
        setPhase("over");
        return;
      }

      // --- render ---
      const bg = ctx.createLinearGradient(0, 0, 0, GAME_H);
      bg.addColorStop(0, "#0a1f07");
      bg.addColorStop(1, "#1a3d15");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, GAME_W, GAME_H);

      // subtle vignette dots
      ctx.fillStyle = "rgba(164,235,48,0.03)";
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.arc((i * 53) % GAME_W, (i * 71) % GAME_H, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      gs.fruits.forEach((f) => drawFruit(ctx, f));
      drawBasket(ctx, gs.basketX, basketY);

      // popups
      gs.popups.forEach((p) => {
        ctx.globalAlpha = Math.min(1, p.life / 40);
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      });
      ctx.globalAlpha = 1;

      // HUD
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "#A4EB30";
      ctx.fillText(`Score ${gs.score}`, 12, 22);
      if (gs.combo >= 2) {
        ctx.fillStyle = "#F9E219";
        ctx.fillText(`Combo x${1 + Math.floor(gs.combo / 5)}`, 12, 38);
      }
      // hearts
      for (let i = 0; i < 3; i++) drawHeart(ctx, GAME_W - 22 - i * 18, 14, i < gs.lives);

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMouse);
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("touchstart", onTouch);
    };
  }, [phase, handleMove]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[340px]">
        <canvas
          ref={canvasRef}
          width={GAME_W}
          height={GAME_H}
          className="rounded-2xl border border-lime/30 w-full touch-none shadow-lg shadow-lime/10"
        />
        {/* Idle overlay */}
        {phase === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-deep-green/85 backdrop-blur-sm rounded-2xl">
            <p className="text-white/70 text-sm text-center px-6">Catch the falling citrus. Avoid the rotten ones. Build combos for bonus points!</p>
            <Button onClick={startGame} className="bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
              <Play className="w-4 h-4" /> Start Game
            </Button>
            {highScore > 0 && <p className="text-lemon text-xs flex items-center gap-1"><Trophy className="w-3 h-3" /> Best: {highScore}</p>}
          </div>
        )}
        {/* Game over overlay */}
        {phase === "over" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-deep-green/90 backdrop-blur-sm rounded-2xl">
            <Trophy className="w-10 h-10 text-lemon" />
            <p className="font-heading font-bold text-lg text-white">Game Over</p>
            <p className="text-white/80 text-sm">Score: <span className="text-lime font-bold">{score}</span></p>
            {score >= highScore && score > 0 && <p className="text-lemon text-xs font-semibold">New Best!</p>}
            {score < highScore && <p className="text-white/50 text-xs">Best: {highScore}</p>}
            <Button onClick={startGame} className="mt-2 bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
              <RotateCcw className="w-4 h-4" /> Play Again
            </Button>
          </div>
        )}
      </div>
      {/* live stats */}
      <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
        <span>Score: <span className="text-lime font-bold">{score}</span></span>
        <span>❤️ {lives}</span>
        <span>Combo: <span className="text-lemon font-bold">{combo}</span></span>
      </div>
    </div>
  );
}