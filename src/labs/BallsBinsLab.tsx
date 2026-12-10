import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

export const BallsBinsLab: React.FC = () => {
  const [n, setN] = useState<number>(12);
  const [targetM, setTargetM] = useState<number>(24);
  const [bins, setBins] = useState<number[]>(() => Array(12).fill(0));
  const [thrown, setThrown] = useState<number>(0);
  const [lastBin, setLastBin] = useState<number | null>(null);
  const [playing, setPlaying] = useState<boolean>(false);

  const reset = useCallback(
    (newN = n) => {
      setPlaying(false);
      setBins(Array(newN).fill(0));
      setThrown(0);
      setLastBin(null);
    },
    [n]
  );

  const throwBall = useCallback(() => {
    const chosen = Math.floor(Math.random() * n);
    setBins((prev) => {
      const next = [...prev];
      next[chosen] = (next[chosen] || 0) + 1;
      return next;
    });
    setThrown((t) => t + 1);
    setLastBin(chosen);
  }, [n]);

  useEffect(() => {
    if (!playing) return;
    if (thrown >= targetM) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(throwBall, Math.max(25, Math.min(140, 1200 / targetM)));
    return () => clearTimeout(id);
  }, [playing, thrown, targetM, throwBall]);

  const throwAllRemaining = () => {
    setPlaying(false);
    const rem = Math.max(0, targetM - thrown);
    const count = rem > 0 ? rem : targetM;
    setBins((prev) => {
      const next = rem > 0 ? [...prev] : Array(n).fill(0);
      for (let i = 0; i < count; i++) {
        next[Math.floor(Math.random() * n)]++;
      }
      return next;
    });
    setThrown((t) => (rem > 0 ? t + rem : targetM));
    setLastBin(null);
  };

  const emptyCount = bins.filter((b) => b === 0).length;
  const maxLoad = Math.max(...bins, 0);
  const mCurr = thrown;
  const expectedPerBin = mCurr / n;
  const expectedEmptyExact = n * Math.pow(1 - 1 / n, mCurr);
  const expectedEmptyApprox = n * Math.exp(-mCurr / n);
  const maxLoadBound =
    mCurr > 0 ? mCurr / n + Math.sqrt(6 * (mCurr / n) * Math.log(n + mCurr)) + 1 : 0;

  const maxVisual = Math.max(maxLoad, Math.ceil(expectedPerBin) + 3, 5);

  return (
    <InteractiveLabShell
      title="Balls Into Bins Live Visualizer (Ch 2.2.1 & Ch 3.4.1)"
      subtitle="Watch balls drop uniformly into n bins. Notice how even when m = n, roughly n/e ≈ 36.8% of bins stay empty!"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Bins (n)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">n = {n}</span>
          </div>
          <input
            type="range"
            min={5}
            max={25}
            value={n}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              setN(v);
              reset(v);
            }}
            className="w-full accent-indigo-600"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Target Balls (m)</span>
            <span className="font-mono text-violet-600 dark:text-violet-400">
              m = {targetM} (thrown: {thrown})
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={200}
            step={1}
            value={targetM}
            onChange={(e) => setTargetM(parseInt(e.target.value, 10))}
            className="w-full accent-violet-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => {
            if (thrown >= targetM) reset();
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : thrown >= targetM ? 'Replay' : 'Drop Animated'}
        </button>
        <button
          onClick={throwBall}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 cursor-pointer"
        >
          +1 Ball
        </button>
        <button
          onClick={throwAllRemaining}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
        >
          <FastForward className="w-3.5 h-3.5" /> Drop All m={targetM}
        </button>
        <button
          onClick={() => {
            setTargetM(n);
            reset(n);
          }}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 cursor-pointer"
        >
          Set m = n (Check n/e!)
        </button>
        <button
          onClick={() => reset()}
          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bins visualization */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 mb-4">
        <div className="relative h-48 flex items-end gap-1.5 pt-6">
          {/* Expected mean line */}
          {mCurr > 0 && (
            <div
              className="absolute left-0 right-0 border-t-2 border-dashed border-amber-500/80 pointer-events-none z-10 flex justify-end"
              style={{ bottom: `${Math.min(95, (expectedPerBin / maxVisual) * 100)}%` }}
            >
              <span className="text-[10px] font-mono font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-1.5 rounded -mt-4">
                E[Xⱼ] = m/n = {expectedPerBin.toFixed(1)}
              </span>
            </div>
          )}
          {bins.map((count, idx) => {
            const hPct = (count / maxVisual) * 100;
            const isMax = count === maxLoad && count > 0;
            const isJustDropped = idx === lastBin;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-400 mb-0.5">
                  {count}
                </span>
                <div
                  className={`w-full rounded-t-md transition-all duration-200 relative ${
                    count === 0
                      ? 'bg-rose-200/70 dark:bg-rose-950/60 border border-dashed border-rose-400'
                      : isJustDropped
                      ? 'bg-emerald-500 shadow-md'
                      : isMax
                      ? 'bg-violet-600'
                      : 'bg-indigo-500'
                  }`}
                  style={{ height: count === 0 ? '6px' : `${Math.max(8, hPct)}%` }}
                />
                <span className="text-[9px] font-mono text-slate-400 mt-1">{idx + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Metrics vs Theory */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500">Empty Bins (Actual)</div>
          <div className="text-xl font-bold font-mono text-rose-600 dark:text-rose-400">
            {emptyCount} <span className="text-xs font-normal text-slate-400">({((emptyCount / n) * 100).toFixed(0)}%)</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500">
            Theory <M>{'n(1-1/n)^m'}</M>
          </div>
          <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
            {expectedEmptyExact.toFixed(2)}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            n·e⁻ᵐ/ⁿ = {expectedEmptyApprox.toFixed(2)}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500">Max Bin Load</div>
          <div className="text-xl font-bold font-mono text-violet-600 dark:text-violet-400">
            {maxLoad}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500">Thm 3.16 E[max] Upper</div>
          <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
            {maxLoadBound.toFixed(1)}
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
