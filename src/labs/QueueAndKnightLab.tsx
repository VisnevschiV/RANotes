import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

// --- Part A: Queueing System Lab (Section 5.7.2) ---
export const QueueLab: React.FC = () => {
  const cap = 6;
  const [lambda, setLambda] = useState<number>(0.35);
  const [mu, setMu] = useState<number>(0.45);
  const [qLen, setQLen] = useState<number>(0);
  const [hist, setHist] = useState<number[]>(() => [1, 0, 0, 0, 0, 0, 0]);
  const [playing, setPlaying] = useState<boolean>(false);

  // Ensure lambda + mu <= 1
  const safeMu = Math.min(mu, 0.95 - lambda);
  const ratio = lambda / Math.max(0.05, safeMu);

  const stationary = useMemo(() => {
    const raw = Array.from({ length: cap + 1 }, (_, j) => Math.pow(ratio, j));
    const sum = raw.reduce((a, b) => a + b, 0);
    return raw.map((v) => v / sum);
  }, [ratio]);

  const reset = () => {
    setPlaying(false);
    setQLen(0);
    setHist([1, 0, 0, 0, 0, 0, 0]);
  };

  const stepQueue = (steps = 1) => {
    let curr = qLen;
    const h = [...hist];
    for (let s = 0; s < steps; s++) {
      const r = Math.random();
      if (curr < cap && r < lambda) curr++;
      else if (curr > 0 && r >= lambda && r < lambda + safeMu) curr--;
      h[curr]++;
    }
    setQLen(curr);
    setHist(h);
  };

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => stepQueue(1), 160);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, qLen, hist, lambda, safeMu]);

  const totalSteps = hist.reduce((a, b) => a + b, 0);

  return (
    <InteractiveLabShell
      title="Finite Queueing System Simulator (Section 5.7.2)"
      subtitle="Slide arrival rate λ and departure rate μ (λ + μ ≤ 1). Watch the queue's empirical histogram lock onto πⱼ ∝ (λ/μ)ʲ!"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Arrival Probability λ</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">λ = {lambda.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0.1}
            max={0.65}
            step={0.05}
            value={lambda}
            onChange={(e) => {
              setLambda(parseFloat(e.target.value));
              reset();
            }}
            className="w-full accent-indigo-600"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Departure Probability μ (capped at 1−λ)</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">
              μ = {safeMu.toFixed(2)} · λ/μ = {ratio.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.1}
            max={0.65}
            step={0.05}
            value={safeMu}
            onChange={(e) => {
              setMu(parseFloat(e.target.value));
              reset();
            }}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : 'Animate Queue'}
        </button>
        <button
          onClick={() => stepQueue(2000)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-violet-600 text-white cursor-pointer"
        >
          <FastForward className="w-3.5 h-3.5" /> +2,000 Time Slots
        </button>
        <button
          onClick={reset}
          className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <span className="ml-auto text-xs font-mono text-slate-500">
          Slots: {totalSteps - 1} · Current Queue: {qLen}/{cap}
        </span>
      </div>

      {/* Live Queue Visual */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold text-slate-500">Queue Slots (cap n={cap}):</span>
          <div className="flex gap-1.5 flex-1">
            {Array.from({ length: cap }, (_, i) => (
              <div
                key={i}
                className={`h-9 flex-1 rounded-lg border-2 flex items-center justify-center font-mono text-xs font-bold transition-all ${
                  i < qLen
                    ? 'bg-indigo-500 border-indigo-600 text-white scale-100'
                    : 'bg-slate-50 dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-700 text-slate-400'
                }`}
              >
                {i < qLen ? `P${i + 1}` : '—'}
              </div>
            ))}
          </div>
        </div>

        {/* Distribution Comparison Bars */}
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
          Empirical Occupancy (indigo) vs. Exact Stationary πⱼ = (λ/μ)ʲ / ∑(λ/μ)ⁱ (amber line)
        </div>
        <div className="h-32 flex items-end gap-2 pt-3">
          {stationary.map((pi, j) => {
            const emp = hist[j] / Math.max(1, totalSteps);
            const scaleMax = Math.max(...stationary, ...hist.map((h) => h / Math.max(1, totalSteps)), 0.25);
            return (
              <div key={j} className="flex-1 h-full flex flex-col items-center justify-end relative">
                <div className="w-full h-full flex items-end relative">
                  <div
                    className="w-full bg-indigo-500/85 rounded-t-md transition-all duration-200"
                    style={{ height: `${(emp / scaleMax) * 100}%` }}
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 border-t-3 border-amber-500 pointer-events-none"
                    style={{ height: `${(pi / scaleMax) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1">
                  j={j} ({(pi * 100).toFixed(0)}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </InteractiveLabShell>
  );
};

// --- Part B: Random Chessboard Knight Lab (Section 5.7.3 · Example 5.37) ---
const KNIGHT_MOVES = [
  [-2, -1], [-2, 1], [-1, -2], [-1, 2],
  [1, -2], [1, 2], [2, -1], [2, 1],
];

function knightNeighbors(r: number, c: number): [number, number][] {
  return KNIGHT_MOVES.map(([dr, dc]) => [r + dr, c + dc] as [number, number]).filter(
    ([nr, nc]) => nr >= 0 && nr < 8 && nc >= 0 && nc < 8
  );
}

export const ChessboardKnightLab: React.FC = () => {
  const [startSq, setStartSq] = useState<[number, number]>([0, 0]); // Corner (degree 2 -> s_i = 168!)
  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const [steps, setSteps] = useState<number>(0);
  const [returns, setReturns] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  const resetTo = (r: number, c: number) => {
    setPlaying(false);
    setStartSq([r, c]);
    setPos([r, c]);
    setSteps(0);
    setReturns(0);
  };

  const hop = (count = 1) => {
    let [r, c] = pos;
    let rets = 0;
    for (let i = 0; i < count; i++) {
      const nbrs = knightNeighbors(r, c);
      const next = nbrs[Math.floor(Math.random() * nbrs.length)];
      r = next[0];
      c = next[1];
      if (r === startSq[0] && c === startSq[1]) rets++;
    }
    setPos([r, c]);
    setSteps((s) => s + count);
    if (rets > 0) setReturns((rt) => rt + rets);
  };

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => hop(1), 160);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, steps]);

  const startDeg = knightNeighbors(startSq[0], startSq[1]).length;
  const exactReturnTime = 336 / startDeg; // 2|E| = 336!
  const empReturnTime = returns > 0 ? steps / returns : null;

  return (
    <InteractiveLabShell
      title="Random Chessboard Knight Explorer (Example 5.37 · Theorem 5.36)"
      subtitle="Click any square to set the knight's home! Each square shows its degree d(i) and exact expected return time sᵢ = 2|E|/d(i) = 336/d(i)."
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : 'Animate Knight'}
        </button>
        <button
          onClick={() => hop(10000)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
        >
          <FastForward className="w-3.5 h-3.5" /> +10,000 Random Moves
        </button>
        <button
          onClick={() => resetTo(0, 0)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 cursor-pointer"
        >
          Corner (Ex 5.37: s = 168)
        </button>
        <button
          onClick={() => resetTo(3, 3)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-100 dark:bg-sky-900/50 text-sky-900 dark:text-sky-200 cursor-pointer"
        >
          Center (d = 8: s = 42)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* 8x8 Chessboard */}
        <div className="bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-8 gap-0.5 aspect-square max-w-[300px] mx-auto">
            {Array.from({ length: 64 }, (_, idx) => {
              const r = Math.floor(idx / 8);
              const c = idx % 8;
              const deg = knightNeighbors(r, c).length;
              const isKnight = pos[0] === r && pos[1] === c;
              const isHome = startSq[0] === r && startSq[1] === c;
              const bgByDeg =
                deg === 2
                  ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200'
                  : deg === 3
                  ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200'
                  : deg === 4
                  ? 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200'
                  : deg === 6
                  ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200'
                  : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200';
              return (
                <button
                  key={idx}
                  onClick={() => resetTo(r, c)}
                  title={`Square (${r + 1},${c + 1}) · Degree d=${deg} · Expected return time s=${336 / deg}`}
                  className={`flex items-center justify-center rounded-xs text-[11px] font-mono font-bold transition cursor-pointer relative ${
                    isKnight
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 scale-105 z-10 shadow'
                      : bgByDeg
                  } ${isHome ? 'ring-2 ring-amber-500 z-10' : ''}`}
                >
                  {isKnight ? '♞' : deg}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exact vs Empirical Stats */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs">
          <div className="font-bold text-slate-800 dark:text-slate-100 text-sm">
            Home Square ({startSq[0] + 1}, {startSq[1] + 1}) · Degree d(i) = {startDeg}
          </div>
          <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-1">
            <div className="text-slate-600 dark:text-slate-400">Sum of all 64 degrees:</div>
            <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
              2|E| = 4·2 + 8·3 + 20·4 + 16·6 + 16·8 = 336
            </div>
            <div className="text-slate-600 dark:text-slate-400 pt-1">
              Stationary πᵢ = {startDeg}/336 = {(startDeg / 336).toFixed(4)}
            </div>
            <div className="font-mono text-base font-extrabold text-emerald-700 dark:text-emerald-400">
              Exact Expected Return Time sᵢ = 336 / {startDeg} = {exactReturnTime} moves!
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono">
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Moves / Returns</div>
              <div className="font-bold">{steps.toLocaleString()} / {returns}</div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Empirical Avg Return</div>
              <div className="font-bold text-indigo-600 dark:text-indigo-400">
                {empReturnTime ? empReturnTime.toFixed(1) : '—'}
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            <strong>Exam subtle note:</strong> A knight always alternates black/white squares (bipartite!), so the walk is 2-periodic! Even though <M>{'p^{(t)}'}</M> oscillates, the unique stationary distribution <M>{'\\pi_i = d(i)/(2|E|)'}</M> and expected return time <M>{'s_i = 1/\\pi_i'}</M> still hold by Theorem 5.25!
          </p>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
