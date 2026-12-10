import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, StepForward } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';

// 5-variable 3-SAT formula with unique/known satisfying assignment a = (1, 0, 1, 1, 0)
const SECRET_SAT: number[] = [1, 0, 1, 1, 0];
const CLAUSES: { label: string; lits: { v: number; neg: boolean }[] }[] = [
  { label: '(x₁ ∨ x₂ ∨ x̄₃)', lits: [{ v: 0, neg: false }, { v: 1, neg: false }, { v: 2, neg: true }] },
  { label: '(x̄₁ ∨ x̄₂ ∨ x₄)', lits: [{ v: 0, neg: true }, { v: 1, neg: true }, { v: 3, neg: false }] },
  { label: '(x₂ ∨ x₃ ∨ x₅)', lits: [{ v: 1, neg: false }, { v: 2, neg: false }, { v: 4, neg: false }] },
  { label: '(x̄₂ ∨ x̄₃ ∨ x̄₅)', lits: [{ v: 1, neg: true }, { v: 2, neg: true }, { v: 4, neg: true }] },
  { label: '(x₁ ∨ x̄₄ ∨ x̄₅)', lits: [{ v: 0, neg: false }, { v: 3, neg: true }, { v: 4, neg: true }] },
  { label: '(x̄₁ ∨ x₃ ∨ x̄₅)', lits: [{ v: 0, neg: true }, { v: 2, neg: false }, { v: 4, neg: true }] },
  { label: '(x̄₂ ∨ x₄ ∨ x₅)', lits: [{ v: 1, neg: true }, { v: 3, neg: false }, { v: 4, neg: false }] },
];

function evalClause(assignment: number[], lits: { v: number; neg: boolean }[]): boolean {
  return lits.some((l) => (l.neg ? 1 - assignment[l.v] : assignment[l.v]) === 1);
}

export const RandomWalkSatLab: React.FC = () => {
  const n = SECRET_SAT.length;
  const maxStepsRestart = 3 * n; // m = 3n in Modified Random Walk SAT!

  const [assignment, setAssignment] = useState<number[]>([0, 1, 0, 0, 1]);
  const [stepInRun, setStepInRun] = useState<number>(0);
  const [totalSteps, setTotalSteps] = useState<number>(0);
  const [restarts, setRestarts] = useState<number>(0);
  const [useRestarts, setUseRestarts] = useState<boolean>(true);
  const [lastFlipped, setLastFlipped] = useState<number | null>(null);
  const [playing, setPlaying] = useState<boolean>(false);

  const clauseStates = useMemo(
    () => CLAUSES.map((c) => evalClause(assignment, c.lits)),
    [assignment]
  );
  const unsatIndices = clauseStates
    .map((sat, idx) => (sat ? -1 : idx))
    .filter((i) => i >= 0);
  const solved = unsatIndices.length === 0;
  const matches = assignment.reduce((acc, v, i) => acc + (v === SECRET_SAT[i] ? 1 : 0), 0);

  const randomAssignment = () => Array.from({ length: n }, () => (Math.random() < 0.5 ? 1 : 0));

  const reset = () => {
    setPlaying(false);
    setAssignment(randomAssignment());
    setStepInRun(0);
    setTotalSteps(0);
    setRestarts(0);
    setLastFlipped(null);
  };

  const doStep = () => {
    if (solved) {
      setPlaying(false);
      return;
    }
    if (useRestarts && stepInRun >= maxStepsRestart) {
      setAssignment(randomAssignment());
      setStepInRun(0);
      setRestarts((r) => r + 1);
      setLastFlipped(null);
      return;
    }
    const chosenClauseIdx = unsatIndices[Math.floor(Math.random() * unsatIndices.length)];
    const clause = CLAUSES[chosenClauseIdx];
    const lit = clause.lits[Math.floor(Math.random() * clause.lits.length)];
    setAssignment((prev) => {
      const next = [...prev];
      next[lit.v] = 1 - next[lit.v];
      return next;
    });
    setLastFlipped(lit.v);
    setStepInRun((s) => s + 1);
    setTotalSteps((t) => t + 1);
  };

  useEffect(() => {
    if (!playing || solved) {
      if (solved) setPlaying(false);
      return;
    }
    const id = setTimeout(doStep, 280);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, solved, totalSteps, restarts, useRestarts]);

  return (
    <InteractiveLabShell
      title="Random Walk 3-SAT (Schöning’s Algorithm 5.1) Live Simulator"
      subtitle="Watch the Markov chain Nₜ (number of variables matching satisfying assignment a) jump by +1 w.p. ≥ 1/3 or −1 w.p. ≤ 2/3. Notice why restarting every 3n steps beats drifting to 0!"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setPlaying((p) => !p)}
            disabled={solved}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer disabled:opacity-40"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Run Random Walk SAT'}
          </button>
          <button
            onClick={doStep}
            disabled={solved}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 cursor-pointer disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> Flip 1 Literal
          </button>
          <button
            onClick={reset}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> New Random Start
          </button>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer bg-white dark:bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
          <input
            type="checkbox"
            checked={useRestarts}
            onChange={(e) => setUseRestarts(e.target.checked)}
            className="accent-emerald-600"
          />
          Modified Mode: Restart every m = 3n = {maxStepsRestart} steps (O((4/3)ⁿ))
        </label>
      </div>

      {/* Markov chain N_t bar (0 .. n) */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 mb-4">
        <div className="flex flex-wrap justify-between items-center text-xs mb-3">
          <span className="font-bold text-slate-700 dark:text-slate-200">
            Markov Chain State Nₜ = Matching Variables with Solution a = ({SECRET_SAT.join(',')})
          </span>
          <span className="font-mono text-slate-500">
            Run step: {stepInRun}/{useRestarts ? maxStepsRestart : '∞'} · Restarts: {restarts} · Total flips: {totalSteps}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          {Array.from({ length: n + 1 }, (_, state) => {
            const isCurr = matches === state;
            const isGoal = state === n;
            return (
              <React.Fragment key={state}>
                <div
                  className={`w-11 h-11 rounded-full flex flex-col items-center justify-center font-mono text-xs font-bold border-2 transition-all ${
                    isCurr
                      ? isGoal
                        ? 'bg-emerald-500 border-emerald-700 text-white scale-110 shadow-md'
                        : 'bg-indigo-600 border-indigo-800 text-white scale-110 shadow-md'
                      : isGoal
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span>{state}</span>
                </div>
                {state < n && (
                  <div className="flex-1 flex flex-col items-center text-[9px] font-mono text-slate-400">
                    <span className="text-emerald-600 dark:text-emerald-400">→ ≥1/3</span>
                    <div className="w-full h-0.5 bg-slate-200 dark:bg-slate-800 my-0.5" />
                    <span className="text-rose-500">← ≤2/3</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Variables & Clauses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
            Current Assignment x (click a bit to toggle manually)
          </div>
          <div className="flex gap-2">
            {assignment.map((val, i) => {
              const matchesSecret = val === SECRET_SAT[i];
              return (
                <button
                  key={i}
                  onClick={() =>
                    setAssignment((prev) => {
                      const c = [...prev];
                      c[i] = 1 - c[i];
                      return c;
                    })
                  }
                  className={`flex-1 py-2.5 rounded-xl font-mono text-sm font-bold border-2 transition cursor-pointer ${
                    lastFlipped === i ? 'ring-2 ring-amber-400 ' : ''
                  }${
                    matchesSecret
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  <div className="text-[10px] opacity-70">x{i + 1}</div>
                  <div>{val}</div>
                </button>
              );
            })}
          </div>
          {solved && (
            <div className="mt-3 p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-bold">
              ✓ SATISFYING ASSIGNMENT FOUND in {totalSteps} flips ({restarts} restarts)!
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
            3-SAT Clauses ({CLAUSES.length - unsatIndices.length}/{CLAUSES.length} satisfied)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CLAUSES.map((c, idx) => (
              <span
                key={idx}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold border ${
                  clauseStates[idx]
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-100 dark:bg-rose-950/60 border-rose-400 text-rose-800 dark:text-rose-200 animate-pulse'
                }`}
              >
                {c.label} {clauseStates[idx] ? '✓' : '✗'}
              </span>
            ))}
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
