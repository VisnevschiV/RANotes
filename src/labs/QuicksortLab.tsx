import React, { useState, useMemo } from 'react';
import { Play, RotateCcw, Shuffle } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

interface PartitionStep {
  subarray: number[];
  pivot: number;
  left: number[];
  right: number[];
  comparedPairs: [number, number][];
}

function runQuicksortTrace(arr: number[], mode: 'deterministic' | 'randomized'): {
  steps: PartitionStep[];
  totalComparisons: number;
  comparedSet: Set<string>;
} {
  const steps: PartitionStep[] = [];
  const comparedSet = new Set<string>();
  let totalComparisons = 0;

  function qs(sub: number[]) {
    if (sub.length <= 1) return;
    const pivotIdx = mode === 'deterministic' ? 0 : Math.floor(Math.random() * sub.length);
    const pivot = sub[pivotIdx];
    const left: number[] = [];
    const right: number[] = [];
    const comparedPairs: [number, number][] = [];

    for (let i = 0; i < sub.length; i++) {
      if (i === pivotIdx) continue;
      totalComparisons++;
      const a = Math.min(pivot, sub[i]);
      const b = Math.max(pivot, sub[i]);
      comparedPairs.push([a, b]);
      comparedSet.add(`${a}-${b}`);
      if (sub[i] < pivot) left.push(sub[i]);
      else right.push(sub[i]);
    }
    steps.push({ subarray: sub, pivot, left, right, comparedPairs });
    qs(left);
    qs(right);
  }

  qs(arr);
  return { steps, totalComparisons, comparedSet };
}

const harmonic = (n: number) => {
  let s = 0;
  for (let i = 1; i <= n; i++) s += 1 / i;
  return s;
};

export const QuicksortLab: React.FC = () => {
  const [n, setN] = useState<number>(10);
  const [inputType, setInputType] = useState<'sorted' | 'random'>('sorted');
  const [seed, setSeed] = useState<number>(1);

  const inputArr = useMemo(() => {
    const base = Array.from({ length: n }, (_, i) => i + 1);
    if (inputType === 'sorted') return base;
    // deterministic-ish shuffle triggered by seed
    const copy = [...base];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, inputType, seed]);

  const detTrace = useMemo(() => runQuicksortTrace(inputArr, 'deterministic'), [inputArr]);
  const randTrace = useMemo(() => runQuicksortTrace(inputArr, 'randomized'), [inputArr, seed]);

  const worstCase = (n * (n - 1)) / 2;
  const expectedRand = 2 * (n + 1) * harmonic(n) - 4 * n;

  return (
    <InteractiveLabShell
      title="Randomized vs. Deterministic Quicksort & Comparison Heatmap"
      subtitle="See why picking the first element explodes on sorted input (n(n−1)/2), while a random pivot compares pair (i, j) with probability 2/(j−i+1)."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 flex-1 min-w-[180px]">
          <span className="text-xs font-semibold whitespace-nowrap">Array size n = {n}</span>
          <input
            type="range"
            min={5}
            max={14}
            value={n}
            onChange={(e) => setN(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setInputType('sorted')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              inputType === 'sorted'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Sorted Input (Worst Case!)
          </button>
          <button
            onClick={() => {
              setInputType('random');
              setSeed((s) => s + 1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              inputType === 'random'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Random Permutation
          </button>
          <button
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Re-roll Random Pivots
          </button>
        </div>
      </div>

      {/* Comparison Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3.5 border border-rose-200 dark:border-rose-900/60">
          <div className="text-[11px] uppercase font-bold text-rose-600 dark:text-rose-400">
            Deterministic (First Element)
          </div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-0.5">
            {detTrace.totalComparisons} <span className="text-xs font-normal text-slate-500">comparisons</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Worst-case <M>{`n(n-1)/2 = ${worstCase}`}</M>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3.5 border border-emerald-200 dark:border-emerald-900/60">
          <div className="text-[11px] uppercase font-bold text-emerald-600 dark:text-emerald-400">
            Randomized (This Run)
          </div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-0.5">
            {randTrace.totalComparisons} <span className="text-xs font-normal text-slate-500">comparisons</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Pivot sequence: [{randTrace.steps.slice(0, 6).map((s) => s.pivot).join(', ')}
            {randTrace.steps.length > 6 ? ', …' : ''}]
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3.5 border border-indigo-200 dark:border-indigo-900/60">
          <div className="text-[11px] uppercase font-bold text-indigo-600 dark:text-indigo-400">
            Theory E[X] = 2(n+1)Hₙ − 4n
          </div>
          <div className="text-2xl font-extrabold font-mono text-indigo-600 dark:text-indigo-400 mt-0.5">
            {expectedRand.toFixed(1)} <span className="text-xs font-normal text-slate-500">expected</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Independent of input order!
          </div>
        </div>
      </div>

      {/* Heatmap Matrix of Pr[X_{i,j} = 1] = 2/(j-i+1) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 overflow-x-auto">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Comparison Matrix (i &lt; j): Color = <M>{'\\Pr[X_{i,j}=1] = \\frac{2}{j-i+1}'}</M>, Dot ● = compared this run
          </div>
          <div
            className="grid gap-1"
            style={{ gridTemplateColumns: `24px repeat(${n}, minmax(22px, 1fr))` }}
          >
            <div />
            {Array.from({ length: n }, (_, j) => (
              <div key={j} className="text-center text-[10px] font-mono text-slate-400">
                {j + 1}
              </div>
            ))}
            {Array.from({ length: n }, (_, i) => (
              <React.Fragment key={i}>
                <div className="text-[10px] font-mono text-slate-400 flex items-center justify-center">
                  {i + 1}
                </div>
                {Array.from({ length: n }, (_, j) => {
                  if (j <= i) {
                    return <div key={j} className="aspect-square rounded-xs bg-slate-100/60 dark:bg-slate-900/60" />;
                  }
                  const prob = 2 / (j - i + 1);
                  const compared = randTrace.comparedSet.has(`${i + 1}-${j + 1}`);
                  return (
                    <div
                      key={j}
                      title={`Pair (${i + 1}, ${j + 1}): Pr = 2/${j - i + 1} = ${(prob * 100).toFixed(0)}% | ${
                        compared ? 'Compared!' : 'Not compared'
                      }`}
                      className="aspect-square rounded-xs flex items-center justify-center text-[10px] font-bold transition-all"
                      style={{
                        backgroundColor: `rgba(79, 70, 229, ${0.15 + prob * 0.75})`,
                        color: prob > 0.5 ? '#ffffff' : '#1e1b4b',
                      }}
                    >
                      {compared ? '●' : ''}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Notice the bright diagonal! Adjacent elements (j = i + 1) are ALWAYS compared (Pr = 2/2 = 1), while far-apart elements (1 and n) are rarely compared (Pr = 2/n).
          </p>
        </div>

        {/* Randomized Recursion Steps */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 max-h-80 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5 text-emerald-500" />
            Randomized Quicksort Partition Trace
          </div>
          <div className="space-y-2 font-mono text-[11px]">
            {randTrace.steps.map((st, idx) => (
              <div
                key={idx}
                className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-1.5"
              >
                <span className="text-slate-400">#{idx + 1}</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 font-bold">
                  p={st.pivot}
                </span>
                <span className="text-sky-600 dark:text-sky-400">
                  [{st.left.join(',')}]
                </span>
                <span className="text-slate-400">|</span>
                <span className="text-violet-600 dark:text-violet-400">
                  [{st.right.join(',')}]
                </span>
                <span className="ml-auto text-slate-400">+{st.subarray.length - 1} cmp</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
