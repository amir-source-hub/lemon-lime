import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Trophy, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

const COLS = 11;
const ROWS = 13;
const CELL = 26;

// directions
const DIRS = [
  { dx: 0, dy: -1, wall: 0 }, // N
  { dx: 1, dy: 0, wall: 1 },  // E
  { dx: 0, dy: 1, wall: 2 },  // S
  { dx: -1, dy: 0, wall: 3 }, // W
];

function generateMaze(cols, rows) {
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ walls: [true, true, true, true], visited: false }))
  );
  const stack = [[0, 0]];
  grid[0][0].visited = true;
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const neighbors = DIRS.filter((d) => {
      const nx = x + d.dx, ny = y + d.dy;
      return nx >= 0 && nx < cols && ny >= 0 && ny < rows && !grid[ny][nx].visited;
    }).map((d) => ({ d, nx: x + d.dx, ny: y + d.dy }));
    if (!neighbors.length) { stack.pop(); continue; }
    const { d, nx, ny } = neighbors[Math.floor(Math.random() * neighbors.length)];
    grid[y][x].walls[d.wall] = false;
    grid[ny][nx].walls[(d.wall + 2) % 4] = false;
    grid[ny][nx].visited = true;
    stack.push([nx, ny]);
  }
  return grid;
}

const HS_KEY = "zq_maze_best";

export default function MazeGame() {
  const canvasRef = useRef(null);
  const [maze, setMaze] = useState(() => generateMaze(COLS, ROWS));
  const [phase, setPhase] = useState("idle"); // idle | playing | won
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [best, setBest] = useState(null);
  const player = useRef({ x: 0, y: 0 });
  const trail = useRef([]);

  useEffect(() => {
    const v = localStorage.getItem(HS_KEY);
    if (v) setBest(JSON.parse(v));
  }, []);

  const reset = useCallback((start = false) => {
    setMaze(generateMaze(COLS, ROWS));
    player.current = { x: 0, y: 0 };
    trail.current = [];
    setMoves(0);
    setTime(0);
    setPhase(start ? "playing" : "idle");
  }, []);

  // timer
  useEffect(() => {
    if (phase !== "playing") return;
    const t = setInterval(() => setTime((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const tryMove = useCallback((dirIdx) => {
    if (phase !== "playing") return;
    const p = player.current;
    const cell = maze[p.y][p.x];
    if (cell.walls[dirIdx]) return;
    const d = DIRS[dirIdx];
    const nx = p.x + d.dx, ny = p.y + d.dy;
    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return;
    trail.current.push({ x: p.x, y: p.y });
    if (trail.current.length > 40) trail.current.shift();
    player.current = { x: nx, y: ny };
    setMoves((m) => m + 1);
    if (nx === COLS - 1 && ny === ROWS - 1) {
      setPhase("won");
      setBest((prev) => {
        if (!prev || moves + 1 < prev.moves || (moves + 1 === prev.moves && time < prev.time)) {
          const score = { moves: moves + 1, time };
          localStorage.setItem(HS_KEY, JSON.stringify(score));
          return score;
        }
        return prev;
      });
    }
  }, [maze, phase, moves, time]);

  // keyboard
  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (e) => {
      const map = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, w: 0, d: 1, s: 2, a: 3, W: 0, D: 1, S: 2, A: 3 };
      const dir = map[e.key];
      if (dir !== undefined) { e.preventDefault(); tryMove(dir); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tryMove, phase]);

  // draw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = COLS * CELL, H = ROWS * CELL;
    // bg
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#0a1f07");
    bg.addColorStop(1, "#162d10");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // trail
    trail.current.forEach((t, i) => {
      ctx.fillStyle = `rgba(249,226,25,${0.05 + (i / trail.current.length) * 0.12})`;
      ctx.fillRect(t.x * CELL + 6, t.y * CELL + 6, CELL - 12, CELL - 12);
    });

    // exit goal
    const gx = (COLS - 1) * CELL, gy = (ROWS - 1) * CELL;
    const pulse = (Math.sin(Date.now() / 300) + 1) / 2;
    ctx.fillStyle = `rgba(164,235,48,${0.15 + pulse * 0.25})`;
    ctx.fillRect(gx + 2, gy + 2, CELL - 4, CELL - 4);
    ctx.fillStyle = "#A4EB30";
    ctx.font = "bold 14px Inter";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("EXIT", gx + CELL / 2, gy + CELL / 2);

    // walls
    ctx.strokeStyle = "#7ED957";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const c = maze[y][x];
        const px = x * CELL, py = y * CELL;
        ctx.beginPath();
        if (c.walls[0]) { ctx.moveTo(px, py); ctx.lineTo(px + CELL, py); }
        if (c.walls[1]) { ctx.moveTo(px + CELL, py); ctx.lineTo(px + CELL, py + CELL); }
        if (c.walls[2]) { ctx.moveTo(px, py + CELL); ctx.lineTo(px + CELL, py + CELL); }
        if (c.walls[3]) { ctx.moveTo(px, py); ctx.lineTo(px, py + CELL); }
        ctx.stroke();
      }
    }

    // lemon player
    const lx = player.current.x * CELL + CELL / 2;
    const ly = player.current.y * CELL + CELL / 2;
    ctx.beginPath();
    ctx.arc(lx, ly, 9, 0, Math.PI * 2);
    const lg = ctx.createRadialGradient(lx - 3, ly - 3, 1, lx, ly, 9);
    lg.addColorStop(0, "#fffdf0");
    lg.addColorStop(0.4, "#F9E219");
    lg.addColorStop(1, "#b8a800");
    ctx.fillStyle = lg;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "#b8a800";
    ctx.stroke();
    // leaf
    ctx.beginPath();
    ctx.ellipse(lx + 1, ly - 9, 3, 1.5, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = "#3d7a1f";
    ctx.fill();
  }, [maze, moves, phase, time]);

  // animate exit pulse
  useEffect(() => {
    if (phase !== "playing") return;
    let raf;
    const tick = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        // cheap redraw of just the goal pulse
        const gx = (COLS - 1) * CELL, gy = (ROWS - 1) * CELL;
        const pulse = (Math.sin(Date.now() / 300) + 1) / 2;
        ctx.fillStyle = `rgba(164,235,48,${0.15 + pulse * 0.25})`;
        ctx.fillRect(gx + 2, gy + 2, CELL - 4, CELL - 4);
        ctx.fillStyle = "#A4EB30";
        ctx.font = "bold 14px Inter";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("EXIT", gx + CELL / 2, gy + CELL / 2);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
        <span>Moves: <span className="text-lime font-bold">{moves}</span></span>
        <span>Time: <span className="text-lemon font-bold tabular-nums">{fmt(time)}</span></span>
        {best && <span className="text-xs text-lemon flex items-center gap-1"><Trophy className="w-3 h-3" /> {best.moves}m · {fmt(best.time)}</span>}
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          className="rounded-2xl border border-lime/30 shadow-lg shadow-lime/10"
        />
        {phase === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-deep-green/85 backdrop-blur-sm rounded-2xl text-center px-4">
            <p className="text-white/80 text-sm px-2">Guide the lemon through the maze to the glowing exit. Use arrow keys, WASD, or the buttons below.</p>
            <Button onClick={() => reset(true)} className="mt-1 bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
              <Play className="w-4 h-4" /> Start
            </Button>
          </div>
        )}
        {phase === "won" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-deep-green/90 backdrop-blur-sm rounded-2xl">
            <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200 }}>
              <Trophy className="w-12 h-12 text-lemon drop-shadow-[0_0_12px_rgba(249,226,25,0.5)]" />
            </motion.div>
            <p className="font-heading font-bold text-lg text-white">You Made It!</p>
            <p className="text-white/80 text-sm">{moves} moves · {fmt(time)}</p>
            {best && moves === best.moves && time === best.time && <p className="text-lemon text-xs font-semibold">New Best!</p>}
            <Button onClick={() => reset(true)} className="mt-2 bg-gradient-citrus text-deep-green font-semibold rounded-full gap-2">
              <RotateCcw className="w-4 h-4" /> New Maze
            </Button>
          </div>
        )}
      </div>

      {/* touch controls */}
      {phase === "playing" && (
        <div className="mt-4 grid grid-cols-3 gap-2 w-40 select-none">
          <div />
          <button onClick={() => tryMove(0)} className="aspect-square rounded-xl bg-muted border border-border/50 flex items-center justify-center hover:bg-lime/20 active:scale-95 transition"><ArrowUp className="w-5 h-5" /></button>
          <div />
          <button onClick={() => tryMove(3)} className="aspect-square rounded-xl bg-muted border border-border/50 flex items-center justify-center hover:bg-lime/20 active:scale-95 transition"><ArrowLeft className="w-5 h-5" /></button>
          <button onClick={() => reset(true)} className="aspect-square rounded-xl bg-muted border border-border/50 flex items-center justify-center hover:bg-lime/20 active:scale-95 transition"><RotateCcw className="w-4 h-4" /></button>
          <button onClick={() => tryMove(1)} className="aspect-square rounded-xl bg-muted border border-border/50 flex items-center justify-center hover:bg-lime/20 active:scale-95 transition"><ArrowRight className="w-5 h-5" /></button>
          <div />
          <button onClick={() => tryMove(2)} className="aspect-square rounded-xl bg-muted border border-border/50 flex items-center justify-center hover:bg-lime/20 active:scale-95 transition"><ArrowDown className="w-5 h-5" /></button>
          <div />
        </div>
      )}
    </div>
  );
}