import React, { useState, useMemo } from 'react';
import { Play, RotateCcw, FastForward } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';

interface SetCoverInstance {
  name: string;
  universe: number[];
  sets: { id: string; elements: number[]; cost: number; z: number }[];
  optCost: number;
}

const INSTANCES: Record<'ex42' | 'fractional', SetCoverInstance> = {
  ex42: {
    name: 'Example 4.2 (n = 3)',
    universe: [1, 2, 3],
    sets: [
      { id: 'S₁', elements: [1, 2], cost: 10, z: 1.0 },
      { id: 'S₂', elements: [2, 3], cost: 50, z: 1.0 },
      { id: 'S₃', elements: [1, 2, 3], cost: 100, z: 0.0 },
    ],
    optCost: 60,
  },
  fractional: {
    name: 'Fractional LP Instance (n = 6)',
    universe: [1, 2, 3, 4, 5, 6],
    sets: [
      { id: 'S₁', elements: [1, 2, 3], cost: 12, z: 0.5 },
      { id: 'S₂', elements: [2, 3, 4], cost: 12, z: 0.5 },
      { id: 'S₃', elements: [1, 4, 5], cost: 12, z: 0.5 },
      { id: 'S₄', elements: [4, 5, 6], cost: 15, z: 0.5 },
      { id: 'S₅', elements: [1, 5, 6], cost: 15, z: 0.5 },
      { id: 'S₆', elements: [2, 3, 6], cost: 14, z: 0.5 },
    ],
    optCost: 27,
  },
};

export const SetCoverLab: React.FC = () => {
  const [instKey, setInstKey] = useState<'ex42' | 'fractional'>('fractional');
  const inst = INSTANCES[instKey];
  const targetRounds = Math.max(1, 2 * Math.ceil(Math.log(inst.universe.length)));

  const [picked, setPicked] = useState<boolean[]>(() => inst.sets.map(() => false));
  const [round, setRound] = useState<number>(0);
  const [lastPickedIds, setLastPickedIds] = useState<string[]>([]);

  const reset = (k: 'ex42' | 'fractional' = instKey) => {
    setInstKey(k);
    setPicked(INSTANCES[k].sets.map(() => false));
    setRound(0);
    setLastPickedIds([]);
  };

  const runOneRound = () => {
    const newlyPicked: string[] = [];
    setPicked((prev) =>
      prev.map((already, idx) => {
        const hit = Math.random() < inst.sets[idx].z;
        if (hit && !already) newlyPicked.push(inst.sets[idx].id);
        return already || hit;
      })
    );
    setLastPickedIds(newlyPicked);
    setRound((r) => r + 1);
  };

  const runAllRounds = () => {
    const res = inst.sets.map(() => false);
    for (let r = 0; r < targetRounds; r++) {
      inst.sets.forEach((s, idx) => {
        if (Math.random() < s.z) res[idx] = true;
      });
    }
    setPicked(res);
    setRound(targetRounds);
    setLastPickedIds([]);
  };

  const coveredSet = useMemo(() => {
    const cov = new Set<number>();
    inst.sets.forEach((s, idx) => {
      if (picked[idx]) s.elements.forEach((e) => cov.add(e));
    });
    return cov;
  }, [inst.sets, picked]);

  const currentCost = inst.sets.reduce((acc, s, i) => acc + (picked[i] ? s.cost : 0), 0);
  const lpOptVal = inst.sets.reduce((acc, s) => acc + s.cost * s.z, 0);
  const allCovered = coveredSet.size === inst.universe.length;
  const uncovProbBound = Math.pow(1 / Math.E, round);

  return (
    <InteractiveLabShell
      title="Randomized Rounding Set Cover Visualizer (Algorithm 4.1)"
      subtitle="Each round independently includes set S with probability z_S from the LP relaxation. Repeating 2⌈ln n⌉ rounds drives uncovered risk below 1/n!"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex gap-1.5">
          {(['fractional', 'ex42'] as const).map((k) => (
            <button
              key={k}
              onClick={() => reset(k)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                instKey === k
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {INSTANCES[k].name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={runOneRound}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> Run 1 Rounding Step (Round {round + 1})
          </button>
          <button
            onClick={runAllRounds}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" /> Run All 2⌈ln n⌉ = {targetRounds} Rounds
          </button>
          <button
            onClick={() => reset(instKey)}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Universe Elements */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 mb-4">
        <div className="flex flex-wrap justify-between items-center text-xs mb-3">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Universe Elements U ({coveredSet.size}/{inst.universe.length} covered)
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
              allCovered
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
            }`}
          >
            {allCovered ? 'FEASIBLE COVER FOUND!' : `Not yet feasible (Round ${round}/${targetRounds})`}
          </span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {inst.universe.map((el) => {
            const cov = coveredSet.has(el);
            return (
              <div
                key={el}
                className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-mono font-bold transition-all duration-300 border-2 ${
                  cov
                    ? 'bg-emerald-500 border-emerald-600 text-white scale-105 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-700 text-slate-500'
                }`}
              >
                <span className="text-sm">{el}</span>
                <span className="text-[9px]">{cov ? '✓' : 'open'}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Candidate Sets with LP z_S */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-4">
        {inst.sets.map((s, idx) => {
          const isPicked = picked[idx];
          const isNew = lastPickedIds.includes(s.id);
          return (
            <div
              key={s.id}
              className={`rounded-xl p-3 border transition-all ${
                isPicked
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-600 shadow-xs'
                  : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                  {s.id} = {'{' + s.elements.join(', ') + '}'}
                </span>
                {isPicked && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                    {isNew ? 'NEW!' : 'IN COVER'}
                  </span>
                )}
              </div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
                <span>cost = {s.cost}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  LP z = {s.z.toFixed(2)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">Current Cover Cost</div>
          <div className="text-lg font-mono font-bold text-indigo-600 dark:text-indigo-400">{currentCost}</div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">LP Opt val(z) / ILP OPT</div>
          <div className="text-lg font-mono font-bold text-slate-800 dark:text-slate-100">
            {lpOptVal.toFixed(1)} / {inst.optCost}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">Thm 4.3 E[cost] Bound</div>
          <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">
            ≤ {(targetRounds * lpOptVal).toFixed(1)}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">Single-el Uncovered (1/e)ʳ</div>
          <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">
            {(uncovProbBound * 100).toFixed(1)}%
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
