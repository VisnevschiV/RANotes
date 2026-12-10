import React, { useState, useMemo } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

export const AmplificationLab: React.FC = () => {
  const [mode, setMode] = useState<'lv' | 'mc'>('lv');
  const [eps, setEps] = useState<number>(0.2); // LV: success prob eps; MC: bias eps over 1/2
  const [targetSuccess, setTargetSuccess] = useState<number>(0.99);
  const [runs, setRuns] = useState<Array<'correct' | 'wrong' | 'unknown'>>([]);

  // Required k from Theorems 1.11 and 1.12 / Corollary 1.13
  const requiredK = useMemo(() => {
    const delta = Math.max(1e-6, 1 - targetSuccess);
    if (mode === 'lv') {
      const e = Math.min(0.99, Math.max(0.05, eps));
      return Math.max(1, Math.ceil(Math.log(delta) / Math.log(1 - e)));
    } else {
      const e = Math.min(0.49, Math.max(0.05, eps));
      const val = (2 * Math.log(delta)) / Math.log(1 - 4 * e * e);
      return Math.max(1, Math.ceil(val));
    }
  }, [mode, eps, targetSuccess]);

  const simulateOnce = () => {
    const k = Math.min(requiredK, 60);
    const arr: Array<'correct' | 'wrong' | 'unknown'> = [];
    if (mode === 'lv') {
      for (let i = 0; i < k; i++) {
        arr.push(Math.random() < eps ? 'correct' : 'unknown');
      }
    } else {
      const p = 0.5 + Math.min(0.49, eps);
      for (let i = 0; i < k; i++) {
        arr.push(Math.random() < p ? 'correct' : 'wrong');
      }
    }
    setRuns(arr);
  };

  // Plot error bound curve for k = 1..maxK
  const maxKPlot = Math.min(Math.max(requiredK + 10, 20), 120);
  const curvePoints = useMemo(() => {
    const pts: { k: number; err: number }[] = [];
    const e = mode === 'lv' ? Math.min(0.99, Math.max(0.05, eps)) : Math.min(0.49, Math.max(0.05, eps));
    for (let k = 1; k <= maxKPlot; k++) {
      const err = mode === 'lv' ? Math.pow(1 - e, k) : Math.pow(1 - 4 * e * e, k / 2);
      pts.push({ k, err: Math.min(1, err) });
    }
    return pts;
  }, [mode, eps, maxKPlot]);

  const aggregatedOutcome = useMemo(() => {
    if (runs.length === 0) return null;
    if (mode === 'lv') {
      const ok = runs.some((r) => r === 'correct');
      return ok ? 'SUCCESS (First non-"?" output returned — guaranteed 100% correct!)' : 'OUTPUT "?" (All runs returned "?")';
    } else {
      const correctCount = runs.filter((r) => r === 'correct').length;
      const needed = Math.ceil(runs.length / 2);
      return correctCount >= needed
        ? `CORRECT MAJORITY (${correctCount}/${runs.length} ≥ ⌈k/2⌉ = ${needed})`
        : `WRONG MAJORITY (${correctCount}/${runs.length} < ${needed})`;
    }
  }, [runs, mode]);

  return (
    <InteractiveLabShell
      title="Probability Amplification Lab: Las Vegas vs. Monte Carlo"
      subtitle="See how repeating a weak randomized algorithm k times drives failure probability exponentially to zero."
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => {
            setMode('lv');
            setEps(0.25);
            setRuns([]);
          }}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            mode === 'lv'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          Las Vegas (Theorem 1.11): "Retry until not ?"
        </button>
        <button
          onClick={() => {
            setMode('mc');
            setEps(0.15);
            setRuns([]);
          }}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            mode === 'mc'
              ? 'bg-violet-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          Monte Carlo (Theorem 1.12): "Majority Vote"
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">
                {mode === 'lv' ? 'Single-run success ε' : 'Single-run advantage ε (Pr = 1/2 + ε)'}
              </span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                ε = {eps.toFixed(2)} {mode === 'mc' && `(p = ${(0.5 + Math.min(0.49, eps)).toFixed(2)})`}
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={mode === 'lv' ? 0.9 : 0.45}
              step={0.01}
              value={Math.min(eps, mode === 'lv' ? 0.9 : 0.45)}
              onChange={(e) => {
                setEps(parseFloat(e.target.value));
                setRuns([]);
              }}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">
                Target confidence <M>{'\\varepsilon\' = 1 - \\delta'}</M>
              </span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {(targetSuccess * 100).toFixed(1)}% (δ = {(1 - targetSuccess).toFixed(3)})
              </span>
            </div>
            <input
              type="range"
              min={0.8}
              max={0.999}
              step={0.005}
              value={targetSuccess}
              onChange={(e) => {
                setTargetSuccess(parseFloat(e.target.value));
                setRuns([]);
              }}
              className="w-full accent-emerald-600"
            />
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase font-bold text-slate-500">
                Required Repetitions k
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {mode === 'lv' ? (
                  <M>{'k \\ge \\lceil \\ln(1-\\varepsilon\') / \\ln(1-\\varepsilon) \\rceil'}</M>
                ) : (
                  <M>{'k \\ge \\lceil 2\\ln\\delta / \\ln(1-4\\varepsilon^2) \\rceil'}</M>
                )}
              </div>
            </div>
            <div className="text-3xl font-extrabold font-mono text-indigo-600 dark:text-indigo-400">
              {requiredK}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={simulateOnce}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> Simulate {Math.min(requiredK, 60)} Independent Runs
            </button>
            <button
              onClick={() => setRuns([])}
              className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* SVG Error Bound Curve */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Failure Probability Bound vs. Repetitions k
          </div>
          <svg viewBox="0 0 320 175" className="w-full h-auto">
            {/* Axes */}
            <line x1={38} y1={145} x2={305} y2={145} stroke="#94a3b8" strokeWidth={1.2} />
            <line x1={38} y1={15} x2={38} y2={145} stroke="#94a3b8" strokeWidth={1.2} />
            {/* Target delta line */}
            {(() => {
              const targetY = 145 - (1 - targetSuccess) * 125;
              return (
                <>
                  <line
                    x1={38}
                    y1={targetY}
                    x2={305}
                    y2={targetY}
                    stroke="#10b981"
                    strokeDasharray="4 3"
                    strokeWidth={1.5}
                  />
                  <text x={298} y={targetY - 4} textAnchor="end" fontSize="9" fill="#10b981" fontWeight="700">
                    δ = {(1 - targetSuccess).toFixed(3)}
                  </text>
                </>
              );
            })()}
            {/* Curve */}
            <polyline
              fill="none"
              stroke={mode === 'lv' ? '#059669' : '#7c3aed'}
              strokeWidth={2.5}
              points={curvePoints
                .map((p) => {
                  const x = 38 + ((p.k - 1) / Math.max(1, maxKPlot - 1)) * 262;
                  const y = 145 - p.err * 125;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
            {/* Marker at requiredK */}
            {requiredK <= maxKPlot && (
              <>
                <line
                  x1={38 + ((requiredK - 1) / Math.max(1, maxKPlot - 1)) * 262}
                  y1={15}
                  x2={38 + ((requiredK - 1) / Math.max(1, maxKPlot - 1)) * 262}
                  y2={145}
                  stroke="#f43f5e"
                  strokeDasharray="3 3"
                  strokeWidth={1.5}
                />
                <text
                  x={38 + ((requiredK - 1) / Math.max(1, maxKPlot - 1)) * 262}
                  y={12}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#f43f5e"
                  fontWeight="700"
                >
                  k={requiredK}
                </text>
              </>
            )}
            <text x={32} y={22} textAnchor="end" fontSize="9" fill="#64748b">1.0</text>
            <text x={32} y={85} textAnchor="end" fontSize="9" fill="#64748b">0.5</text>
            <text x={32} y={148} textAnchor="end" fontSize="9" fill="#64748b">0</text>
            <text x={170} y={168} textAnchor="middle" fontSize="10" fill="#64748b">
              Number of repetitions k (1 → {maxKPlot})
            </text>
          </svg>
        </div>
      </div>

      {runs.length > 0 && (
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Simulated Output Chips (capped at 60 shown):
            </span>
            <span
              className={`font-bold px-2.5 py-1 rounded-lg ${
                aggregatedOutcome?.startsWith('SUCCESS') || aggregatedOutcome?.startsWith('CORRECT')
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
              }`}
            >
              {aggregatedOutcome}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {runs.map((r, i) => (
              <span
                key={i}
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold ${
                  r === 'correct'
                    ? 'bg-emerald-500 text-white'
                    : r === 'unknown'
                    ? 'bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200'
                    : 'bg-rose-500 text-white'
                }`}
                title={`Run #${i + 1}: ${r}`}
              >
                {r === 'correct' ? '✓' : r === 'unknown' ? '?' : '✗'}
              </span>
            ))}
          </div>
        </div>
      )}
    </InteractiveLabShell>
  );
};
