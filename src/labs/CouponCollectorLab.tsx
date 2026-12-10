import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Play, Pause, RotateCcw, FastForward, Sparkles } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';

const harmonic = (n: number) => {
  let s = 0;
  for (let i = 1; i <= n; i++) s += 1 / i;
  return s;
};

export const CouponCollectorLab: React.FC = () => {
  const [n, setN] = useState<number>(12);
  const [counts, setCounts] = useState<number[]>(() => Array(12).fill(0));
  const [phaseDraws, setPhaseDraws] = useState<number[]>([]);
  const [currentPhaseCount, setCurrentPhaseCount] = useState<number>(0);
  const [totalDraws, setTotalDraws] = useState<number>(0);
  const [lastDrawn, setLastDrawn] = useState<number | null>(null);
  const [playing, setPlaying] = useState<boolean>(false);
  const [trialTotals, setTrialTotals] = useState<number[]>([]);

  const collected = counts.filter((c) => c > 0).length;
  const done = collected === n;

  const reset = useCallback(
    (newN = n) => {
      setPlaying(false);
      setCounts(Array(newN).fill(0));
      setPhaseDraws([]);
      setCurrentPhaseCount(0);
      setTotalDraws(0);
      setLastDrawn(null);
    },
    [n]
  );

  const drawOne = useCallback(() => {
    if (counts.filter((c) => c > 0).length === n) {
      setPlaying(false);
      return;
    }
    const idx = Math.floor(Math.random() * n);
    const isNew = counts[idx] === 0;
    const nextCounts = [...counts];
    nextCounts[idx]++;
    setCounts(nextCounts);
    setLastDrawn(idx);
    const nextTotal = totalDraws + 1;
    setTotalDraws(nextTotal);
    if (isNew) {
      setPhaseDraws((p) => [...p, currentPhaseCount + 1]);
      setCurrentPhaseCount(0);
      if (nextCounts.filter((c) => c > 0).length === n) {
        setPlaying(false);
        setTrialTotals((t) => [...t, nextTotal]);
      }
    } else {
      setCurrentPhaseCount((c) => c + 1);
    }
  }, [counts, n, totalDraws, currentPhaseCount]);

  useEffect(() => {
    if (!playing || done) return;
    const id = setTimeout(drawOne, 75);
    return () => clearTimeout(id);
  }, [playing, done, drawOne]);

  const finishRun = () => {
    setPlaying(false);
    const c = done ? Array(n).fill(0) : [...counts];
    const pDraws = done ? [] : [...phaseDraws];
    let curPhase = done ? 0 : currentPhaseCount;
    let tot = done ? 0 : totalDraws;
    let distinct = c.filter((x) => x > 0).length;
    while (distinct < n) {
      const idx = Math.floor(Math.random() * n);
      tot++;
      curPhase++;
      if (c[idx] === 0) {
        distinct++;
        pDraws.push(curPhase);
        curPhase = 0;
      }
      c[idx]++;
    }
    setCounts(c);
    setPhaseDraws(pDraws);
    setCurrentPhaseCount(0);
    setTotalDraws(tot);
    setTrialTotals((t) => [...t, tot]);
  };

  const run100Trials = () => {
    const res: number[] = [];
    for (let t = 0; t < 100; t++) {
      const seen = new Uint8Array(n);
      let distinct = 0;
      let draws = 0;
      while (distinct < n) {
        draws++;
        const idx = Math.floor(Math.random() * n);
        if (!seen[idx]) {
          seen[idx] = 1;
          distinct++;
        }
      }
      res.push(draws);
    }
    setTrialTotals((prev) => [...prev, ...res]);
  };

  const Hn = useMemo(() => harmonic(n), [n]);
  const expectedTotal = n * Hn;
  const empiricalMean =
    trialTotals.length > 0
      ? trialTotals.reduce((a, b) => a + b, 0) / trialTotals.length
      : null;

  const expectedPhases = useMemo(
    () => Array.from({ length: n }, (_, i) => n / (n - i)),
    [n]
  );
  const maxPhaseBar = Math.max(...expectedPhases, ...phaseDraws, 4);

  return (
    <InteractiveLabShell
      title="Coupon Collector (Football Sticker Album) Simulator"
      subtitle="Collect all n sticker types! Watch how early phases are instant while the last few stickers take Geo(1/n) ≈ n packs."
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 flex-1 min-w-[200px]">
          <span className="text-xs font-semibold whitespace-nowrap">Stickers n = {n}</span>
          <input
            type="range"
            min={4}
            max={24}
            value={n}
            onChange={(e) => {
              const v = parseInt(e.target.value, 10);
              setN(v);
              setTrialTotals([]);
              reset(v);
            }}
            className="w-full accent-indigo-600"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => {
              if (done) reset();
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : done ? 'New Album' : 'Open Packs'}
          </button>
          <button
            onClick={drawOne}
            disabled={done}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 cursor-pointer disabled:opacity-40"
          >
            +1 Pack
          </button>
          <button
            onClick={finishRun}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" /> Complete Album
          </button>
          <button
            onClick={run100Trials}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> +100 Albums
          </button>
          <button
            onClick={() => {
              reset();
              setTrialTotals([]);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sticker grid */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 mb-4">
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Sticker Album ({collected}/{n} collected — {totalDraws} packs opened)
          </span>
          {!done && (
            <span className="font-mono text-amber-600 dark:text-amber-400">
              Next new sticker prob: {(n - collected)}/{n} = {(((n - collected) / n) * 100).toFixed(1)}%
            </span>
          )}
        </div>
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-1.5">
          {counts.map((c, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-2 text-center transition-all duration-200 border ${
                idx === lastDrawn
                  ? 'ring-2 ring-amber-400 scale-105 '
                  : ''
              }${
                c > 0
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200'
                  : 'bg-slate-50 dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-700 text-slate-400'
              }`}
            >
              <div className="text-[10px] font-mono">#{idx + 1}</div>
              <div className="text-sm font-bold">{c > 0 ? `×${c}` : '—'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Geometric phase lengths vs E[Xi] */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <div className="flex justify-between text-xs mb-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Draws per Phase Pᵢ (Observed indigo vs. Expected E[Xᵢ] = n/(n−i+1) outline)
            </span>
          </div>
          <div className="h-32 flex items-end gap-1 pt-2">
            {expectedPhases.map((exp, i) => {
              const obs = phaseDraws[i] ?? (i === phaseDraws.length ? currentPhaseCount : 0);
              return (
                <div key={i} className="flex-1 h-full flex flex-col items-center justify-end relative">
                  <div className="w-full h-full flex items-end justify-center relative">
                    <div
                      className="w-full bg-indigo-500/85 rounded-t-xs transition-all duration-200"
                      style={{ height: `${Math.min(100, (obs / maxPhaseBar) * 100)}%` }}
                      title={`Phase P${i + 1}: Observed ${obs}, Expected ${exp.toFixed(2)}`}
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 border-t-2 border-amber-500 pointer-events-none"
                      style={{ height: `${Math.min(100, (exp / maxPhaseBar) * 100)}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 mt-1">P{i + 1}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col justify-between space-y-2">
          <div>
            <div className="text-[11px] uppercase font-semibold text-slate-500">Theoretical E[X] = n·Hₙ</div>
            <div className="text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
              {expectedTotal.toFixed(1)}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              H_{n} = {Hn.toFixed(3)} ≈ ln({n}) + 0.577
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-2">
            <div className="text-[11px] uppercase font-semibold text-slate-500">
              Empirical Average ({trialTotals.length} albums)
            </div>
            <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {empiricalMean ? empiricalMean.toFixed(1) : '—'}
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-2 text-[11px] text-slate-500">
            Chebyshev (Thm 3.17): Pr[X ≥ 2·E[X]] ≤ {(Math.PI ** 2 / 6 / (Hn * Hn)).toFixed(3)}
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
