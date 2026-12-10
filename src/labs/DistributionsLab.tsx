import React, { useState, useMemo } from 'react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

type DistKind = 'bernoulli' | 'binomial' | 'geometric' | 'uniform';

function comb(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}

export const DistributionsLab: React.FC = () => {
  const [kind, setKind] = useState<DistKind>('binomial');
  const [p, setP] = useState<number>(0.4);
  const [n, setN] = useState<number>(12);
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(6);

  const data = useMemo(() => {
    if (kind === 'bernoulli') {
      return {
        bars: [
          { k: 0, prob: 1 - p },
          { k: 1, prob: p },
        ],
        mean: p,
        variance: p * (1 - p),
        pmfTex: '\\Pr[X=1] = p,\\; \\Pr[X=0] = 1-p',
      };
    }
    if (kind === 'binomial') {
      const bars = Array.from({ length: n + 1 }, (_, k) => ({
        k,
        prob: comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k),
      }));
      return {
        bars,
        mean: n * p,
        variance: n * p * (1 - p),
        pmfTex: '\\Pr[X=k] = \\binom{n}{k} p^k (1-p)^{n-k}',
      };
    }
    if (kind === 'geometric') {
      const bars = Array.from({ length: 15 }, (_, idx) => {
        const k = idx + 1;
        return { k, prob: Math.pow(1 - p, k - 1) * p };
      });
      return {
        bars,
        mean: 1 / p,
        variance: (1 - p) / (p * p),
        pmfTex: '\\Pr[X=k] = (1-p)^{k-1} p \\quad (k \\ge 1)',
      };
    }
    const low = Math.min(a, b);
    const high = Math.max(a, b);
    const len = high - low + 1;
    const bars = Array.from({ length: len }, (_, i) => ({
      k: low + i,
      prob: 1 / len,
    }));
    return {
      bars,
      mean: (low + high) / 2,
      variance: (len * len - 1) / 12,
      pmfTex: '\\Pr[X=k] = \\frac{1}{b-a+1}',
    };
  }, [kind, p, n, a, b]);

  const maxProb = Math.max(...data.bars.map((d) => d.prob), 0.1);

  return (
    <InteractiveLabShell
      title="Interactive Probability Distributions Explorer (Appendix A.3)"
      subtitle="Slide parameters to see how PMF shapes, expected values E[X], and variances Var[X] respond in real time."
    >
      <div className="flex flex-wrap gap-1.5 mb-4">
        {(
          [
            ['bernoulli', 'Bernoulli Ber(p)'],
            ['binomial', 'Binomial Bin(n, p)'],
            ['geometric', 'Geometric Geo(p)'],
            ['uniform', 'Discrete Uniform Uni{a…b}'],
          ] as [DistKind, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              kind === k
                ? 'bg-rose-600 text-white'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
        {kind !== 'uniform' && (
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Success probability p</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">p = {p.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.9}
              step={0.05}
              value={p}
              onChange={(e) => setP(parseFloat(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        )}
        {kind === 'binomial' && (
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Trials n</span>
              <span className="font-mono text-violet-600 dark:text-violet-400">n = {n}</span>
            </div>
            <input
              type="range"
              min={2}
              max={20}
              value={n}
              onChange={(e) => setN(parseInt(e.target.value, 10))}
              className="w-full accent-violet-600"
            />
          </div>
        )}
        {kind === 'uniform' && (
          <>
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Lower bound a</span>
                <span className="font-mono">a = {a}</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                value={a}
                onChange={(e) => setA(parseInt(e.target.value, 10))}
                className="w-full accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Upper bound b</span>
                <span className="font-mono">b = {b}</span>
              </div>
              <input
                type="range"
                min={Math.max(a + 1, 2)}
                max={12}
                value={Math.max(a + 1, b)}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-full accent-violet-600"
              />
            </div>
          </>
        )}
      </div>

      {/* PMF Chart */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-wrap justify-between items-center text-xs mb-3">
          <M>{data.pmfTex}</M>
          <div className="flex gap-4 font-mono">
            <span>
              E[X] = <strong className="text-indigo-600 dark:text-indigo-400">{data.mean.toFixed(2)}</strong>
            </span>
            <span>
              Var[X] = <strong className="text-rose-600 dark:text-rose-400">{data.variance.toFixed(2)}</strong>
            </span>
          </div>
        </div>
        <div className="h-40 flex items-end gap-1.5 pt-4">
          {data.bars.map((bar) => (
            <div key={bar.k} className="flex-1 h-full flex flex-col items-center justify-end">
              <span className="text-[9px] font-mono text-slate-400 mb-0.5">
                {bar.prob >= 0.01 ? bar.prob.toFixed(2) : ''}
              </span>
              <div
                className="w-full max-w-[44px] bg-gradient-to-t from-indigo-600 to-rose-500 rounded-t-md transition-all duration-200"
                style={{ height: `${Math.max(2, (bar.prob / maxProb) * 100)}%` }}
              />
              <span className="text-[10px] font-mono font-semibold text-slate-600 dark:text-slate-400 mt-1">
                {bar.k}
              </span>
            </div>
          ))}
        </div>
      </div>
    </InteractiveLabShell>
  );
};
