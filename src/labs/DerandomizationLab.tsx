import React, { useState, useMemo } from 'react';
import { RotateCcw, FastForward, GitBranch } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';

// Clause representation: array of literals like { v: 0, neg: false }
interface Literal {
  v: number; // 0-indexed variable
  neg: boolean;
}

interface FormulaPreset {
  name: string;
  vars: string[];
  clauses: { label: string; lits: Literal[]; weight: number }[];
}

const FORMULAS: Record<'ex410' | 'weighted', FormulaPreset> = {
  ex410: {
    name: 'Example 4.10: (x₁∨x₂) ∧ (x̄₁∨x₃) ∧ (x₁∨x̄₄)',
    vars: ['x₁', 'x₂', 'x₃', 'x₄'],
    clauses: [
      { label: '(x₁ ∨ x₂)', lits: [{ v: 0, neg: false }, { v: 1, neg: false }], weight: 1 },
      { label: '(x̄₁ ∨ x₃)', lits: [{ v: 0, neg: true }, { v: 2, neg: false }], weight: 1 },
      { label: '(x₁ ∨ x̄₄)', lits: [{ v: 0, neg: false }, { v: 3, neg: true }], weight: 1 },
    ],
  },
  weighted: {
    name: 'Weighted 4-Clause CNF (4 vars)',
    vars: ['x₁', 'x₂', 'x₃', 'x₄'],
    clauses: [
      { label: '(x₁ ∨ x₂)', lits: [{ v: 0, neg: false }, { v: 1, neg: false }], weight: 2 },
      { label: '(x̄₁ ∨ x̄₂)', lits: [{ v: 0, neg: true }, { v: 1, neg: true }], weight: 3 },
      { label: '(x₂ ∨ x̄₃ ∨ x₄)', lits: [{ v: 1, neg: false }, { v: 2, neg: true }, { v: 3, neg: false }], weight: 2 },
      { label: '(x̄₁ ∨ x₃ ∨ x̄₄)', lits: [{ v: 0, neg: true }, { v: 2, neg: false }, { v: 3, neg: true }], weight: 1 },
    ],
  },
};

function conditionalExpectation(
  formula: FormulaPreset,
  fixed: Array<0 | 1 | null>
): { total: number; perClause: { label: string; prob: number; status: 'sat' | 'unsat' | 'open' }[] } {
  let total = 0;
  const perClause = formula.clauses.map((c) => {
    let satisfied = false;
    let unfixedCount = 0;
    for (const lit of c.lits) {
      const val = fixed[lit.v];
      if (val === null) {
        unfixedCount++;
      } else {
        const truth = lit.neg ? 1 - val : val;
        if (truth === 1) satisfied = true;
      }
    }
    if (satisfied) {
      total += c.weight;
      return { label: c.label, prob: 1, status: 'sat' as const };
    }
    if (unfixedCount === 0) {
      return { label: c.label, prob: 0, status: 'unsat' as const };
    }
    const prob = 1 - Math.pow(0.5, unfixedCount);
    total += c.weight * prob;
    return { label: c.label, prob, status: 'open' as const };
  });
  return { total, perClause };
}

export const DerandomizationLab: React.FC = () => {
  const [presetKey, setPresetKey] = useState<'ex410' | 'weighted'>('ex410');
  const formula = FORMULAS[presetKey];
  const [fixed, setFixed] = useState<Array<0 | 1 | null>>([null, null, null, null]);
  const [trace, setTrace] = useState<{ step: number; exp: number; choice?: string }[]>([
    { step: 0, exp: conditionalExpectation(FORMULAS.ex410, [null, null, null, null]).total },
  ]);

  const currentIdx = fixed.findIndex((v) => v === null);
  const done = currentIdx === -1;

  const currentEval = useMemo(() => conditionalExpectation(formula, fixed), [formula, fixed]);

  const branch0 = useMemo(() => {
    if (done) return null;
    const next = [...fixed];
    next[currentIdx] = 0;
    return conditionalExpectation(formula, next).total;
  }, [formula, fixed, currentIdx, done]);

  const branch1 = useMemo(() => {
    if (done) return null;
    const next = [...fixed];
    next[currentIdx] = 1;
    return conditionalExpectation(formula, next).total;
  }, [formula, fixed, currentIdx, done]);

  const reset = (k: 'ex410' | 'weighted' = presetKey) => {
    setPresetKey(k);
    const empty: Array<0 | 1 | null> = [null, null, null, null];
    setFixed(empty);
    setTrace([{ step: 0, exp: conditionalExpectation(FORMULAS[k], empty).total }]);
  };

  const chooseVal = (val: 0 | 1) => {
    if (done) return;
    const next = [...fixed];
    next[currentIdx] = val;
    const nextExp = conditionalExpectation(formula, next).total;
    setFixed(next);
    setTrace((prev) => [
      ...prev,
      { step: currentIdx + 1, exp: nextExp, choice: `${formula.vars[currentIdx]} = ${val}` },
    ]);
  };

  const autoStepGreedy = () => {
    if (done || branch0 === null || branch1 === null) return;
    chooseVal(branch1 >= branch0 ? 1 : 0);
  };

  return (
    <InteractiveLabShell
      title="Method of Conditional Expectation Tree Explorer (Section 4.4.2)"
      subtitle="Walk down the binary tree T(F) deterministically! At every level, at least one child has E[val(Z) | …] ≥ parent—so the final deterministic assignment beats E[val(Z)]!"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {(['ex410', 'weighted'] as const).map((k) => (
            <button
              key={k}
              onClick={() => reset(k)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                presetKey === k
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {FORMULAS[k].name}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={autoStepGreedy}
            disabled={done}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer disabled:opacity-40"
          >
            <FastForward className="w-3.5 h-3.5" /> Auto-Pick Best Child
          </button>
          <button
            onClick={() => reset(presetKey)}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Decision Stepper */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Current Tree Node (Level {done ? formula.vars.length : currentIdx})
            </span>
            <span className="font-mono text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
              E[val(Z) | fixed] = {currentEval.total.toFixed(3)}
            </span>
          </div>

          {/* Variable Assignment Chips */}
          <div className="flex flex-wrap gap-2">
            {formula.vars.map((v, idx) => (
              <div
                key={v}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold border ${
                  fixed[idx] !== null
                    ? 'bg-indigo-600 text-white border-indigo-700'
                    : idx === currentIdx
                    ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-400 ring-2 ring-amber-300/60'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-400 border-slate-200 dark:border-slate-800'
                }`}
              >
                {v} = {fixed[idx] === null ? '?' : fixed[idx]}
              </div>
            ))}
          </div>

          {/* Branching Choice */}
          {!done && branch0 !== null && branch1 !== null ? (
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5 text-indigo-500" />
                Pick next branch for <strong>{formula.vars[currentIdx]}</strong> (average of children ={' '}
                {((branch0 + branch1) / 2).toFixed(3)} = parent!):
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => chooseVal(0)}
                  className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                    branch0 >= branch1
                      ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/70'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-indigo-400'
                  }`}
                >
                  <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                    Set {formula.vars[currentIdx]} = 0
                  </div>
                  <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400 mt-1">
                    E = {branch0.toFixed(3)} {branch0 >= branch1 && '★ Best'}
                  </div>
                </button>
                <button
                  onClick={() => chooseVal(1)}
                  className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                    branch1 >= branch0
                      ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/70'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-indigo-400'
                  }`}
                >
                  <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                    Set {formula.vars[currentIdx]} = 1
                  </div>
                  <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400 mt-1">
                    E = {branch1.toFixed(3)} {branch1 >= branch0 && '★ Best'}
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-xs text-emerald-900 dark:text-emerald-200">
              <strong>Leaf Reached!</strong> Deterministic assignment{' '}
              <span className="font-mono">({fixed.join(', ')})</span> achieves weight{' '}
              <strong>{currentEval.total}</strong> ≥ initial expectation{' '}
              <strong>{trace[0].exp.toFixed(2)}</strong>!
            </div>
          )}
        </div>

        {/* Clause Breakdown & Path Trace */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
            Clause-by-Clause Conditional Satisfaction Probabilities
          </div>
          <div className="space-y-1.5">
            {currentEval.perClause.map((c, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800"
              >
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                  C{idx + 1}: {c.label}{' '}
                  <span className="text-slate-400">(w={formula.clauses[idx].weight})</span>
                </span>
                <span
                  className={`font-mono font-bold px-2 py-0.5 rounded-md ${
                    c.status === 'sat'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : c.status === 'unsat'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                  }`}
                >
                  {c.status === 'sat'
                    ? 'SAT (1.00)'
                    : c.status === 'unsat'
                    ? 'UNSAT (0.00)'
                    : `Pr = ${c.prob.toFixed(2)}`}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5">
            <div className="text-[11px] font-bold uppercase text-slate-500 mb-1.5">
              Path Trajectory (Monotone Non-Decreasing when picking Best Child!)
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              {trace.map((t, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="text-slate-400">→</span>}
                  <span className="px-2 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">
                    {t.choice ? `${t.choice}: ` : 'Root: '}
                    <strong>{t.exp.toFixed(2)}</strong>
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
