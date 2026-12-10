import React, { useState, useMemo } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

export const SamplingLab: React.FC = () => {
  const m = 500;
  // Fixed hidden population in [0, 10]
  const population = useMemo(() => {
    const arr: number[] = [];
    let s = 42;
    const rand = () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
    for (let i = 0; i < m; i++) arr.push(2 + rand() * 8); // in [a=2, b=10], range = 8
    return arr;
  }, []);

  const trueSum = useMemo(() => population.reduce((a, b) => a + b, 0), [population]);
  const a = 2;
  const b = 10;

  const [eps, setEps] = useState<number>(0.5);
  const [nSamples, setNSamples] = useState<number>(80);
  const [estimates, setEstimates] = useState<number[]>([]);

  const bandLow = trueSum - eps * m;
  const bandHigh = trueSum + eps * m;

  // Azuma-Hoeffding bound for given nSamples: Pr[|est - u| >= eps*m] <= 2 * exp(-n * eps^2 / (b-a)^2)
  const failBound = Math.min(1, 2 * Math.exp((-nSamples * eps * eps) / Math.pow(b - a, 2)));
  const recN = Math.ceil((1 * Math.pow(b - a, 2) * Math.log(m)) / (eps * eps));

  const runExperiments = (count: number) => {
    const res: number[] = [];
    for (let t = 0; t < count; t++) {
      let s = 0;
      for (let i = 0; i < nSamples; i++) {
        s += population[Math.floor(Math.random() * m)];
      }
      res.push((m / nSamples) * s);
    }
    setEstimates((prev) => [...prev.slice(-150), ...res]);
  };

  const insideCount = estimates.filter((e) => e >= bandLow && e <= bandHigh).length;

  return (
    <InteractiveLabShell
      title="Sampling with Replacement Sum Estimator (Section 3.4.4 · Theorem 3.19)"
      subtitle={`Unknown sum u of m = ${m} items in [a=${a}, b=${b}]. Estimate u by averaging only n random samples and scaling by m/n!`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Samples drawn (n)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">n = {nSamples} (of m={m})</span>
          </div>
          <input
            type="range"
            min={10}
            max={400}
            step={5}
            value={nSamples}
            onChange={(e) => {
              setNSamples(parseInt(e.target.value, 10));
              setEstimates([]);
            }}
            className="w-full accent-indigo-600"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Tolerance ε (additive error ±ε·m)</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">
              ε = {eps.toFixed(2)} (±{(eps * m).toFixed(0)})
            </span>
          </div>
          <input
            type="range"
            min={0.15}
            max={1.2}
            step={0.05}
            value={eps}
            onChange={(e) => {
              setEps(parseFloat(e.target.value));
              setEstimates([]);
            }}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          onClick={() => runExperiments(1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" /> +1 Estimate
        </button>
        <button
          onClick={() => runExperiments(40)}
          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
        >
          +40 Estimates
        </button>
        <button
          onClick={() => setEstimates([])}
          className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <span className="text-xs text-slate-500 ml-auto font-mono">
          Thm 3.19 (c=1): n = ⌈(b−a)² ln(m)/ε²⌉ = {recN}
        </span>
      </div>

      {/* Visual Strip Plot */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-wrap justify-between text-xs mb-2">
          <span>
            True Sum <M>{`u = ${trueSum.toFixed(0)}`}</M> · Target Band [{bandLow.toFixed(0)}, {bandHigh.toFixed(0)}]
          </span>
          <span className="font-mono">
            Azuma-Hoeffding Success ≥ <strong className="text-emerald-600">{((1 - failBound) * 100).toFixed(1)}%</strong>
          </span>
        </div>
        <div className="relative h-24 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
          {(() => {
            const minAxis = trueSum - 800;
            const maxAxis = trueSum + 800;
            const pct = (v: number) => Math.max(0, Math.min(100, ((v - minAxis) / (maxAxis - minAxis)) * 100));
            return (
              <>
                <div
                  className="absolute top-0 bottom-0 bg-emerald-500/15 border-x border-emerald-500/60"
                  style={{ left: `${pct(bandLow)}%`, width: `${pct(bandHigh) - pct(bandLow)}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-indigo-600"
                  style={{ left: `${pct(trueSum)}%` }}
                />
                {estimates.map((est, idx) => {
                  const ok = est >= bandLow && est <= bandHigh;
                  return (
                    <div
                      key={idx}
                      className={`absolute w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2 ${
                        ok ? 'bg-emerald-500/80' : 'bg-rose-500'
                      }`}
                      style={{
                        left: `${pct(est)}%`,
                        top: `${18 + ((idx * 17) % 64)}%`,
                      }}
                      title={`Estimate #${idx + 1}: ${est.toFixed(1)} (${ok ? 'Inside band' : 'Outside!'})`}
                    />
                  );
                })}
              </>
            );
          })()}
        </div>
        <div className="flex justify-between text-xs text-slate-500 mt-2">
          <span>
            Empirical hit rate:{' '}
            <strong>
              {estimates.length > 0
                ? `${insideCount}/${estimates.length} (${((insideCount / estimates.length) * 100).toFixed(1)}%)`
                : 'Click +40 Estimates'}
            </strong>
          </span>
          <span>Green zone = [u − εm, u + εm]</span>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
