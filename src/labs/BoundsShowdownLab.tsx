import React, { useState, useMemo } from 'react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

// Log-gamma / log-binomial helper for exact Binomial tail
function logFact(n: number): number {
  let s = 0;
  for (let i = 2; i <= n; i++) s += Math.log(i);
  return s;
}

function exactBinomialUpperTail(n: number, p: number, threshold: number): number {
  const kMin = Math.ceil(threshold - 1e-9);
  if (kMin <= 0) return 1;
  if (kMin > n) return 0;
  const lfN = logFact(n);
  let sum = 0;
  for (let k = kMin; k <= n; k++) {
    const logP = lfN - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p);
    sum += Math.exp(logP);
  }
  return Math.min(1, sum);
}

export const BoundsShowdownLab: React.FC = () => {
  const [n, setN] = useState<number>(60);
  const [delta, setDelta] = useState<number>(0.5); // Threshold = (1 + delta) * E[X]
  const [logScale, setLogScale] = useState<boolean>(true);
  const [xcVal, setXcVal] = useState<number>(10);

  const p = 0.5;
  const mu = n * p;
  const variance = n * p * (1 - p);
  const t = (1 + delta) * mu;

  const computeBounds = (nVal: number, dVal: number) => {
    const m = nVal * 0.5;
    const v = nVal * 0.25;
    const thresh = (1 + dVal) * m;
    const markov = Math.min(1, m / thresh);
    const chebyshev = Math.min(1, v / Math.pow(dVal * m, 2));
    const chernoffExact = Math.min(1, Math.pow(Math.exp(dVal) / Math.pow(1 + dVal, 1 + dVal), m));
    const chernoffSimple = Math.min(1, Math.exp((-m * dVal * dVal) / 3));
    // Azuma-Hoeffding on average X/n in [0,1]: Pr[|X/n - 0.5| >= dVal*0.5] <= 2 exp(-n*(0.5*dVal)^2)
    const hoeffding = Math.min(1, 2 * Math.exp(-nVal * Math.pow(0.5 * dVal, 2)));
    const exact = exactBinomialUpperTail(nVal, 0.5, thresh);
    return { markov, chebyshev, chernoffExact, chernoffSimple, hoeffding, exact };
  };

  const current = useMemo(() => computeBounds(n, delta), [n, delta]);

  // Sweep n from 10 to 160 for curves
  const sweepN = useMemo(() => {
    const arr = [];
    for (let nv = 10; nv <= 160; nv += 5) {
      arr.push({ nv, ...computeBounds(nv, delta) });
    }
    return arr;
  }, [delta]);

  const toY = (val: number) => {
    if (!logScale) return 185 - Math.min(1, Math.max(0, val)) * 165;
    const clamped = Math.max(1e-7, Math.min(1, val));
    const logV = Math.log10(clamped); // -7 to 0
    return 20 + ((-logV) / 7) * 165;
  };

  const toX = (nv: number) => 48 + ((nv - 10) / 150) * 320;

  const makePath = (getter: (d: (typeof sweepN)[0]) => number) =>
    sweepN.map((d) => `${toX(d.nv)},${toY(getter(d))}`).join(' ');

  const fmt = (v: number) => (v < 0.0001 ? v.toExponential(2) : v.toFixed(4));

  return (
    <InteractiveLabShell
      title="Probability Bounds Showdown: Markov vs. Chebyshev vs. Chernoff vs. Hoeffding"
      subtitle="Compare bounds for n fair coin flips: Pr[X ≥ (1+δ)E[X]] (Examples 3.3 & 3.12). Switch to Log Scale to see exponential decay crush polynomial decay!"
    >
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Coin flips n</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">n = {n} (E[X] = {mu})</span>
          </div>
          <input
            type="range"
            min={10}
            max={160}
            step={2}
            value={n}
            onChange={(e) => setN(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Deviation δ</span>
            <span className="font-mono text-violet-600 dark:text-violet-400">
              δ = {delta.toFixed(2)} (t = {t.toFixed(1)})
            </span>
          </div>
          <input
            type="range"
            min={0.1}
            max={0.95}
            step={0.05}
            value={delta}
            onChange={(e) => setDelta(parseFloat(e.target.value))}
            className="w-full accent-violet-600"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setDelta(0.5);
              setN(80);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 dark:bg-amber-900/50 text-amber-900 dark:text-amber-200 cursor-pointer"
          >
            Example 3.3 (3n/4)
          </button>
          <button
            onClick={() => setLogScale((s) => !s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              logScale
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {logScale ? 'Log₁₀ Scale' : 'Linear Scale'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* SVG Curve Chart */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Upper Tail Bound for Pr[X ≥ {(1 + delta).toFixed(2)} · n/2] as n grows (10 → 160)
          </div>
          <svg viewBox="0 0 390 212" className="w-full h-auto">
            {/* Horizontal gridlines */}
            {(logScale ? [1, 1e-1, 1e-2, 1e-3, 1e-5, 1e-7] : [1, 0.75, 0.5, 0.25, 0]).map(
              (gv, i) => {
                const y = toY(gv);
                return (
                  <g key={i}>
                    <line x1={48} y1={y} x2={370} y2={y} stroke="#e2e8f0" strokeWidth={0.8} opacity={0.6} />
                    <text x={42} y={y + 3} textAnchor="end" fontSize="8.5" fill="#64748b" fontFamily="monospace">
                      {logScale ? (gv === 1 ? '1' : `10^${Math.round(Math.log10(gv))}`) : gv.toFixed(2)}
                    </text>
                  </g>
                );
              }
            )}
            <line x1={48} y1={185} x2={370} y2={185} stroke="#94a3b8" strokeWidth={1.2} />
            <line x1={48} y1={15} x2={48} y2={185} stroke="#94a3b8" strokeWidth={1.2} />

            {/* Current n marker */}
            <line x1={toX(n)} y1={15} x2={toX(n)} y2={185} stroke="#64748b" strokeDasharray="3 3" strokeWidth={1.2} />

            {/* Curves */}
            <polyline fill="none" stroke="#f43f5e" strokeWidth={2.2} points={makePath((d) => d.markov)} />
            <polyline fill="none" stroke="#f59e0b" strokeWidth={2.2} points={makePath((d) => d.chebyshev)} />
            <polyline fill="none" stroke="#8b5cf6" strokeWidth={2.2} strokeDasharray="5 3" points={makePath((d) => d.chernoffSimple)} />
            <polyline fill="none" stroke="#10b981" strokeWidth={2.4} points={makePath((d) => d.chernoffExact)} />
            <polyline fill="none" stroke="#0284c7" strokeWidth={2} strokeDasharray="2 2" points={makePath((d) => d.hoeffding)} />
            <polyline fill="none" stroke="#0f172a" strokeWidth={2} points={makePath((d) => d.exact)} className="dark:stroke-white" />

            <text x={208} y={205} textAnchor="middle" fontSize="9.5" fill="#64748b">
              Number of fair coin flips n (current n = {n})
            </text>
          </svg>
        </div>

        {/* Numeric Table at current n */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between space-y-2">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
            Bounds at n = {n}, t = {t.toFixed(1)} (Var = {variance.toFixed(1)})
          </div>
          {[
            { label: 'Markov (Thm 3.1)', val: current.markov, color: 'bg-rose-500', note: 'Constant! Ignores n' },
            { label: 'Chebyshev (Thm 3.2)', val: current.chebyshev, color: 'bg-amber-500', note: 'O(1/n) polynomial' },
            { label: 'Chernoff Simple (e⁻μδ²/³)', val: current.chernoffSimple, color: 'bg-violet-500', note: 'Exponential in n!' },
            { label: 'Azuma-Hoeffding (Thm 3.14)', val: current.hoeffding, color: 'bg-sky-600', note: '2·exp(−nδ²/4)' },
            { label: 'Chernoff Exact (Thm 3.9i)', val: current.chernoffExact, color: 'bg-emerald-500', note: 'Tightest bound' },
            { label: 'Exact Binomial Tail', val: current.exact, color: 'bg-slate-900 dark:bg-white', note: 'True probability' },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between text-xs py-1">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${row.color}`} />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">{row.label}</div>
                  <div className="text-[10px] text-slate-500">{row.note}</div>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                {fmt(row.val)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3.1 X_c Mini-Demo */}
      <div className="mt-4 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              Section 3.1 Counterexample (<M>{'X_c'}</M>):
            </span>{' '}
            <M>{`X_c = ${xcVal}`}</M> with prob <M>{`1/${xcVal}`}</M>, else <M>{'0'}</M>.
            Notice <M>{'\\E[X_c] = 1'}</M> NEVER changes, while <M>{`\\Var[X_c] = c - 1 = ${xcVal - 1}`}</M> explodes!
          </div>
          <div className="flex items-center gap-2 min-w-[160px]">
            <span className="text-xs font-mono font-bold">c = {xcVal}</span>
            <input
              type="range"
              min={1}
              max={100}
              value={xcVal}
              onChange={(e) => setXcVal(parseInt(e.target.value, 10))}
              className="w-32 accent-rose-600"
            />
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
