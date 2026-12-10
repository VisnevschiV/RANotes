import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Search,
  Cpu,
  Calculator,
  GraduationCap,
  Sparkles,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { CHAPTERS, ALL_TOPICS, PageId } from '../data/syllabus';
import { M, MB } from '../components/Math';

// ==========================================
// 1. OVERVIEW / STUDY DASHBOARD
// ==========================================
export const OverviewPage: React.FC<{
  mastered: Record<string, boolean>;
  onNavigate: (page: PageId, anchor?: string) => void;
}> = ({ mastered, onNavigate }) => {
  const masteredCount = ALL_TOPICS.filter((t) => mastered[t.id]).length;
  const pct = Math.round((masteredCount / ALL_TOPICS.length) * 100);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 text-white p-7 sm:p-10 shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/25 text-indigo-200 border border-indigo-400/30 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            University of Zurich · PD Dr. Alexander Souza · Fall 2026
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Randomized Algorithms
            <span className="block text-indigo-300 text-2xl sm:text-3xl mt-1 font-bold">
              Interactive Exam Study Guide
            </span>
          </h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Every chapter, theorem, formula, worked example, and algorithm from the 68-page lecture notes—sorted in syllabus order with <strong>18 live interactive simulations &amp; animations</strong>, plain-English algorithm explanations, a searchable formula cheat sheet, and an interactive practice exam!
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('ch1')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-sm transition shadow cursor-pointer"
            >
              Start Chapter 1 <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('algorithms')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 transition cursor-pointer"
            >
              <Cpu className="w-4 h-4" /> All Algorithms (Plain English)
            </button>
            <button
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 font-semibold text-sm border border-emerald-400/30 transition cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" /> Practice Exam Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Exam Readiness Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div>
            <h2 className="font-bold text-base text-slate-900 dark:text-white">
              Your Exam Readiness Progress
            </h2>
            <p className="text-xs text-slate-500">
              Click &ldquo;Mark as Mastered&rdquo; at the top of each section as you review it. Progress is saved locally in your browser.
            </p>
          </div>
          <div className="font-mono text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
            {masteredCount} / {ALL_TOPICS.length} sections ({pct}%)
          </div>
        </div>
        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Sorted Chapters Grid */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          Sorted Syllabus Roadmap (Chapters 1–5 + Appendix A)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => {
            const doneCount = ch.topics.filter((t) => mastered[t.id]).length;
            return (
              <div
                key={ch.id}
                onClick={() => onNavigate(ch.id)}
                className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {ch.shortLabel}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {doneCount}/{ch.topics.length} mastered
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                    {ch.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {ch.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                  {ch.topics.map((t) => (
                    <span
                      key={t.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(ch.id, t.id);
                      }}
                      className={`text-[11px] px-2 py-0.5 rounded-md font-medium transition ${
                        mastered[t.id]
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
                      }`}
                    >
                      {mastered[t.id] ? '✓ ' : ''}
                      {t.code} {t.title}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. PLAIN-ENGLISH ALGORITHM INDEX
// ==========================================
interface AlgoEntry {
  chapter: string;
  page: PageId;
  anchor: string;
  name: string;
  type: string;
  plain: string;
  guaranteeTex: string;
  keyTrick: string;
}

const ALGORITHMS: AlgoEntry[] = [
  {
    chapter: 'Ch 1.1',
    page: 'ch1',
    anchor: 'sec-1-1',
    name: 'Simple-Max-Cut',
    type: 'Randomized 1/2-Approx',
    plain:
      'Flip a fair coin for each vertex to place it in set L or set R. Every edge gets cut with probability 1/2, so you cut half of all edges on average in linear time!',
    guaranteeTex: '\\E[X] = m/2 \\ge \\OPT/2, \\quad \\Var[X] = m/4',
    keyTrick: 'Edge indicators are pairwise independent even when edges share a vertex!',
  },
  {
    chapter: 'Ch 1.3.2',
    page: 'ch1',
    anchor: 'sec-1-3',
    name: 'Las Vegas Probability Amplification (A_k)',
    type: 'Las Vegas Amplification',
    plain:
      'Repeat an ε-ordinary Las Vegas algorithm up to k times independently. Because it never lies, stop and return the first output that is not "?".',
    guaranteeTex: '\\Pr[A_k = f(I)] \\ge 1 - (1-\\varepsilon)^k \\ge \\varepsilon\' \\text{ for } k \\ge \\lceil \\frac{\\ln(1-\\varepsilon\')}{\\ln(1-\\varepsilon)} \\rceil',
    keyTrick: 'Fails ONLY if all k independent runs output "?".',
  },
  {
    chapter: 'Ch 1.3.3',
    page: 'ch1',
    anchor: 'sec-1-3',
    name: 'Monte Carlo Majority Amplification (A_k)',
    type: 'Monte Carlo Amplification',
    plain:
      'Run a Monte Carlo algorithm (correct w.p. ≥ 1/2 + ε) k independent times and output whichever answer gets at least ⌈k/2⌉ votes.',
    guaranteeTex: '\\Pr[A_k = f(I)] > 1 - (1-4\\varepsilon^2)^{k/2} \\ge 1-\\delta \\text{ for } k \\ge \\lceil \\frac{2\\ln\\delta}{\\ln(1-4\\varepsilon^2)} \\rceil',
    keyTrick: 'Bounded error (constant ε) ⇒ only a CONSTANT number of repetitions needed!',
  },
  {
    chapter: 'Ch 2.2.3',
    page: 'ch2',
    anchor: 'sec-2-2-3',
    name: 'Randomized Quicksort (Alg 2.1)',
    type: 'Strict Las Vegas',
    plain:
      'Pick a pivot uniformly at random from the current array, split all other items into smaller (< p) and larger (> p) subarrays, and recursively sort both.',
    guaranteeTex: '\\E[X] = 2(n+1)H_n - 4n = O(n\\log n), \\quad \\Pr[X \\ge c\\E[X]] \\le \\frac{1}{(c-1)^2 H_n} + o(H_n^{-1})',
    keyTrick: 'Elements i < j are compared iff i or j is the first pivot picked from {i,…,j} → prob 2/(j−i+1).',
  },
  {
    chapter: 'Ch 3.4.4',
    page: 'ch3',
    anchor: 'sec-3-4-4',
    name: 'Sampling with Replacement Estimator',
    type: 'Monte Carlo Estimator',
    plain:
      'To estimate the sum u of m unknown numbers in [a, b], draw n items uniformly at random with replacement, sum them to X, and return (m/n)·X.',
    guaranteeTex: 'n = \\lceil c(b-a)^2 \\ln m / \\varepsilon^2 \\rceil \\implies \\Pr[\\tfrac{m}{n}X \\in [u\\pm \\varepsilon m]] \\ge 1 - 2m^{-c}',
    keyTrick: 'Uses Azuma-Hoeffding on the sample mean X̄ = X/n.',
  },
  {
    chapter: 'Ch 4.3',
    page: 'ch4',
    anchor: 'sec-4-3',
    name: 'Randomized Rounding Set Cover (Alg 4.1)',
    type: 'LP Randomized Rounding',
    plain:
      'Solve the Set Cover LP to get fractional values z_S ∈ [0, 1]. Repeat 2⌈ln n⌉ rounds: in each round pick each set S with probability z_S and take the union of all picked sets.',
    guaranteeTex: '\\E[\\mathrm{val}(x)] \\le 2\\lceil\\ln n\\rceil \\cdot \\OPT, \\quad \\Pr[\\text{feasible}] \\ge 1 - 1/n',
    keyTrick: 'Each round covers any element w.p. ≥ 1 − 1/e, so 2⌈ln n⌉ rounds make failure ≤ 1/n² per element.',
  },
  {
    chapter: 'Ch 4.4.1',
    page: 'ch4',
    anchor: 'sec-4-4',
    name: 'MAX-SAT: Large, Small & Combine',
    type: 'Hybrid Randomized 3/4-Approx',
    plain:
      'Randomized Large sets every variable 50/50 (great for big clauses, α_k = 1−2⁻ᵏ). Randomized Small rounds the LP optimum xᵢ (great for tiny clauses, β_k = 1−(1−1/k)ᵏ). Randomized Combine flips a coin to pick one of the two!',
    guaranteeTex: '\\E[Z_C] \\ge \\frac{\\alpha_k + \\beta_k}{2} z_C \\ge \\frac{3}{4} z_C \\implies \\text{Expected } \\frac{3}{4}\\text{-Approx}',
    keyTrick: 'AM-GM inequality + concavity prove Small gives β_k z_C; averaging Large and Small cancels both weaknesses.',
  },
  {
    chapter: 'Ch 4.4.2',
    page: 'ch4',
    anchor: 'sec-4-4',
    name: 'Method of Conditional Expectation',
    type: 'Derandomization (Deterministic)',
    plain:
      'Assign variables x₁,…,xₙ one at a time without any coins. At each variable, compute the exact expected weight for setting it to 0 vs. 1, and deterministically pick the bigger branch.',
    guaranteeTex: '\\mathrm{val}(a_1,\\dots,a_n) \\ge \\E[\\mathrm{val}(Z)] \\quad \\text{in polynomial time}',
    keyTrick: 'Since parent E = p₀·E₀ + p₁·E₁, max(E₀, E₁) ≥ parent E at every single step!',
  },
  {
    chapter: 'Ch 4.5.1',
    page: 'ch4',
    anchor: 'sec-4-5',
    name: 'RoundKC(c) — Knapsack Cover (Alg 4.2)',
    type: 'Strengthened LP Rounding',
    plain:
      'Find a c-relaxed solution x̄ using Ellipsoid with Knapsack Cover inequalities. Draw Cᵢ ~ Uni(0, c) independently for each item and include item i iff x̄ᵢ ≥ Cᵢ (so items with x̄ᵢ ≥ c are always chosen deterministically!).',
    guaranteeTex: '\\E[\\mathrm{cost}] \\le \\frac{1}{c}\\OPT, \\quad \\Pr[\\text{feasible}] \\ge 1 - 2\\exp\\!\\left(-\\frac{(1-c)^2}{4c}\\right)',
    keyTrick: 'Deterministic rounding of large items Q caps residual utilities uᵢ(Q) ≤ d(Q) so Bernstein’s variance bound works!',
  },
  {
    chapter: 'Ch 4.5.2',
    page: 'ch4',
    anchor: 'sec-4-5',
    name: 'RoundPL(c) — Plant Location (Alg 4.3)',
    type: 'Correlated LP Rounding',
    plain:
      'Solve the strengthened Plant Location LP to get (x̄, ȳ). Draw ONE uniform threshold Cᵢ ~ Uni(0, c) per plant i (shared across ALL customers!), set Yᵢ,ⱼ = 1 iff ȳᵢ,ⱼ ≥ Cᵢ, and open plant i if it serves any customer (Xᵢ = maxⱼ Yᵢ,ⱼ).',
    guaranteeTex: 'c = \\frac{1}{(4+\\varepsilon)\\ln n} \\implies \\text{Expected } (4+\\varepsilon)\\ln n\\text{-Approx, feasible w.h.p.}',
    keyTrick: 'Sharing ONE Cᵢ per plant keeps E[Xᵢ] ≤ x̄ᵢ/c instead of blowing up by n, while preserving independence across plants for each fixed customer!',
  },
  {
    chapter: 'Ch 5.7.1',
    page: 'ch5',
    anchor: 'sec-5-7-1',
    name: 'Modified Random Walk SAT (Alg 5.1)',
    type: 'Markov Chain Monte Carlo',
    plain:
      'Start from a random truth assignment. Up to m = 3n times, pick any unsatisfied clause and flip one of its k literals at random. If still unsatisfied, restart with a fresh random guess up to O(√n (2−2/k)ⁿ) times!',
    guaranteeTex: '3\\text{-SAT}: O(\\mathrm{poly}(n)\\cdot (4/3)^n), \\quad k\\text{-SAT}: O(\\mathrm{poly}(n)\\cdot (2 - 2/k)^n)',
    keyTrick: 'Short m=3n walks exploit the exponentially small chance of starting close to a solution before backward drift pulls you to 0!',
  },
];

export const AlgorithmsPage: React.FC<{
  onNavigate: (page: PageId, anchor?: string) => void;
}> = ({ onNavigate }) => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-indigo-700 to-slate-900 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-indigo-300 mb-2">
          Exam Quick-Review · All 11 Course Algorithms
        </div>
        <h1 className="text-3xl font-extrabold">Plain-English Algorithm Index</h1>
        <p className="mt-2 text-indigo-100 text-sm max-w-2xl">
          Every single algorithm from Prof. Souza&apos;s lecture notes, explained in plain language with its exact guarantee and the one exam trick you must remember!
        </p>
      </div>

      <div className="space-y-4">
        {ALGORITHMS.map((a) => (
          <div
            key={a.name}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  {a.chapter}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {a.name}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {a.type}
                </span>
                <button
                  onClick={() => onNavigate(a.page, a.anchor)}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Open Lab →
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-indigo-50/50 dark:bg-indigo-950/30 p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
              <strong className="text-indigo-800 dark:text-indigo-300">Plain English: </strong>
              {a.plain}
            </p>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 px-3 py-1.5 border border-slate-200/70 dark:border-slate-800">
              <MB>{a.guaranteeTex}</MB>
            </div>

            <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
              <strong>Key Exam Trick:</strong> {a.keyTrick}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 3. SEARCHABLE FORMULA CHEAT SHEET
// ==========================================
interface FormulaItem {
  chapter: string;
  name: string;
  tex: string;
  when: string;
}

const FORMULAS: FormulaItem[] = [
  { chapter: 'Ch 1', name: 'Simple-Max-Cut (Thm 1.1)', tex: '\\E[X] = \\frac{m}{2}, \\quad \\Var[X] = \\frac{m}{4}, \\quad \\Pr[|X-\\E[X]| \\ge cm] \\le \\frac{1}{4c^2 m}', when: 'Random 50/50 vertex partition' },
  { chapter: 'Ch 1', name: 'Union Bound (Thm 1.3)', tex: '\\Pr\\!\\left[\\bigcup_{i=1}^n A_i\\right] \\le \\sum_{i=1}^n \\Pr[A_i]', when: 'Always holds (no independence needed)' },
  { chapter: 'Ch 1', name: 'Las Vegas Amplification (Thm 1.11)', tex: 'k \\ge \\left\\lceil \\frac{\\ln(1-\\varepsilon\')}{\\ln(1-\\varepsilon)} \\right\\rceil \\implies \\Pr[A_k = f(I)] \\ge \\varepsilon\'', when: 'Boosting ε-ordinary Las Vegas' },
  { chapter: 'Ch 1', name: 'Monte Carlo Amplification (Thm 1.12 / Cor 1.13)', tex: 'k \\ge \\left\\lceil \\frac{2\\ln \\delta}{\\ln(1-4\\varepsilon^2)} \\right\\rceil \\implies \\Pr[A_k = f(I)] \\ge 1 - \\delta', when: 'Majority vote on bounded-error MC (p ≥ 1/2 + ε)' },
  { chapter: 'Ch 2', name: 'Linearity of Expectation (Thm 2.2)', tex: '\\E\\!\\left[\\sum_{i=1}^n X_i\\right] = \\sum_{i=1}^n \\E[X_i]', when: 'ANY random variables (dependent or independent!)' },
  { chapter: 'Ch 2', name: 'Balls Into Bins (Thm 2.4 & 2.5)', tex: '\\E[X_j] = \\frac{m}{n}, \\qquad \\E[\\text{empty bins}] = n\\left(1-\\frac{1}{n}\\right)^m \\simeq n e^{-m/n}', when: 'm balls thrown uniformly into n bins' },
  { chapter: 'Ch 2', name: 'Coupon Collector (Thm 2.7)', tex: '\\E[X] = n \\cdot H_n, \\qquad \\ln n \\le H_n \\le \\ln n + 1', when: 'Expected draws to collect all n types' },
  { chapter: 'Ch 2', name: 'Randomized Quicksort (Thm 2.9)', tex: '\\Pr[X_{i,j}=1] = \\frac{2}{j-i+1}, \\qquad \\E[X] = 2(n+1)H_n - 4n', when: 'Expected comparisons for uniform random pivots' },
  { chapter: 'Ch 3', name: 'Markov’s Inequality (Thm 3.1)', tex: '\\Pr[X \\ge t] \\le \\frac{\\E[X]}{t} \\qquad (X \\ge 0,\\; t > 0)', when: 'Non-negative RV, only mean known' },
  { chapter: 'Ch 3', name: 'Chebyshev’s Inequality (Thm 3.2)', tex: '\\Pr[|X - \\E[X]| \\ge t] \\le \\frac{\\Var[X]}{t^2} \\qquad (t > 0)', when: 'Variance known (pairwise independence suffices for sums)' },
  { chapter: 'Ch 3', name: 'MGF & Exponential Markov (Thm 3.4–3.6)', tex: 'M_X(s) = \\E[e^{sX}], \\quad \\E[X^k] = M_X^{(k)}(0), \\quad \\Pr[X \\ge t] \\le \\min_{s\\ge 0} \\frac{M_X(s)}{e^{st}}', when: 'Deriving exponential tail bounds' },
  { chapter: 'Ch 3', name: 'Chernoff Upper Tail (Thm 3.9)', tex: '\\Pr[X \\ge (1+\\delta)\\E[X]] \\le \\left(\\frac{e^\\delta}{(1+\\delta)^{1+\\delta}}\\right)^{\\E[X]} \\le e^{-\\E[X]\\delta^2/3} \\; (0<\\delta\\le 1)', when: 'Sum of independent 0/1 indicators' },
  { chapter: 'Ch 3', name: 'Chernoff Lower & Two-Sided (Thm 3.10 & Cor 3.11)', tex: '\\Pr[X \\le (1-\\delta)\\E[X]] \\le e^{-\\E[X]\\delta^2/2}, \\qquad \\Pr[|X-\\E[X]| \\ge \\delta\\E[X]] \\le 2e^{-\\E[X]\\delta^2/3}', when: 'Sum of independent 0/1 indicators, 0 < δ < 1' },
  { chapter: 'Ch 3', name: 'Bernstein’s Inequality (Thm 3.13)', tex: '\\Pr[X > t] \\le \\exp\\!\\left(-\\frac{t^2/2}{\\sum \\E[X_i^2] + M t / 3}\\right) \\qquad (\\E[X_i]=0, |X_i|\\le M)', when: 'Independent bounded RVs when variance is small' },
  { chapter: 'Ch 3', name: 'Azuma-Hoeffding (Thm 3.14)', tex: '\\Pr[|\\bar{X} - \\E[\\bar{X}]| \\ge t] \\le 2\\exp\\!\\left(-\\frac{n t^2}{(b-a)^2}\\right) \\qquad (a \\le X_i \\le b)', when: 'Average of independent bounded RVs' },
  { chapter: 'Ch 3', name: 'Balls/Bins Max Load (Thm 3.16)', tex: '\\E[\\max_j X_j] \\le \\frac{m}{n} + \\sqrt{6\\frac{m}{n}\\ln(n+m)} + 1', when: 'Chernoff + Union bound over bins' },
  { chapter: 'Ch 3', name: 'Coupon Collector & Quicksort Tails (Thm 3.17–3.18)', tex: '\\Pr[X_{\\text{CC}} \\ge c\\E[X]] \\le \\frac{\\pi^2/6}{(c-1)^2 H_n^2}, \\qquad \\Pr[X_{\\text{QS}} \\ge c\\E[X]] \\le \\frac{1}{(c-1)^2 H_n} + o(H_n^{-1})', when: 'Concentration via Chebyshev' },
  { chapter: 'Ch 4', name: 'Set Cover Rounding (Thm 4.3)', tex: '\\Pr[u \\text{ covered in 1 round}] \\ge 1-\\frac{1}{e}, \\quad 2\\lceil\\ln n\\rceil \\text{ rounds} \\implies \\Pr[\\text{fail}] \\le \\frac{1}{n}', when: 'Algorithm 4.1 expected 2⌈ln n⌉-approx' },
  { chapter: 'Ch 4', name: 'MAX-SAT 3/4-Approx (Lem 4.4, 4.6, 4.8)', tex: '\\alpha_k = 1-2^{-k}, \\quad \\beta_k = 1-\\left(1-\\frac{1}{k}\\right)^k, \\quad \\frac{\\alpha_k+\\beta_k}{2} \\ge \\frac{3}{4}', when: 'Combining Randomized Large + Randomized Small' },
  { chapter: 'Ch 4', name: 'Plant Location RoundPL (Thm 4.16 & Cor 4.17)', tex: '\\Pr[\\text{feasible}] \\ge 1 - 2n\\exp\\!\\left(-\\frac{(1-c)^2}{4c}\\right), \\quad \\E[\\mathrm{cost}] \\le \\frac{1}{c}\\OPT', when: 'Choose c = 1/((4+ε)ln n) → (4+ε)ln n-approx' },
  { chapter: 'Ch 5', name: 'Markov Distribution Evolution (Obs 5.5)', tex: 'p(t + m) = p(t) \\cdot P^m, \\qquad \\pi = \\pi \\cdot P', when: 'Time-invariant Markov chain M(P, λ)' },
  { chapter: 'Ch 5', name: 'Hitting Probabilities & Times (Thm 5.9 & 5.12)', tex: 'h_i^A = \\sum_j p_{i,j} h_j^A \\; (h_i^A=1, i\\in A); \\qquad t_i^A = 1 + \\sum_j p_{i,j} t_j^A \\; (t_i^A=0, i\\in A)', when: 'Minimal non-negative solution!' },
  { chapter: 'Ch 5', name: 'Gambler’s Ruin (Ex 5.11)', tex: 'h_i = 1 \\; (p \\le 1/2), \\qquad h_i = \\left(\\frac{1-p}{p}\\right)^i \\; (p > 1/2)', when: 'Probability of reaching 0 starting at wealth i' },
  { chapter: 'Ch 5', name: 'Recurrence Dichotomy (Thm 5.17)', tex: 'i \\text{ recurrent} \\iff \\sum_{t=0}^{\\infty} p_{i,i}^{(t)} = \\infty \\iff f_i = 1', when: 'ℤ (p=1/2) & ℤ² recurrent; ℤ³ & biased ℤ transient' },
  { chapter: 'Ch 5', name: 'Ergodic Theorem (Thm 5.25 & Cor 5.31)', tex: '\\text{Finite + Irreducible + Aperiodic} \\implies \\exists! \\pi,\\; \\Pr[X_t=i]\\to \\pi_i,\\; \\pi_i = \\frac{1}{s_i}', when: 'Convergence to equilibrium & expected return time sᵢ' },
  { chapter: 'Ch 5', name: 'Random Walk k-SAT (Thm 5.33)', tex: 'O\\!\\left(\\mathrm{poly}(n) \\cdot \\left(2 - \\frac{2}{k}\\right)^n\\right) \\qquad (k=3 \\implies (4/3)^n \\simeq 1.33^n)', when: 'm = 3n steps + random restarts' },
  { chapter: 'Ch 5', name: 'Queueing Stationary Dist (Sec 5.7.2)', tex: '\\pi_j = \\frac{(\\lambda/\\mu)^j}{\\sum_{i=0}^n (\\lambda/\\mu)^i} \\qquad (j = 0, \\dots, n)', when: 'Capacity n, arrival λ, departure μ' },
  { chapter: 'Ch 5', name: 'Random Walk on Graph (Thm 5.36)', tex: '\\pi_i = \\frac{d(i)}{2|E|}, \\qquad s_i = \\frac{2|E|}{d(i)} \\qquad (\\text{aperiodic} \\iff \\text{non-bipartite})', when: 'Connected undirected graph G = (V, E)' },
];

export const FormulasPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (chapterFilter !== 'All' && f.chapter !== chapterFilter) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.when.toLowerCase().includes(q) ||
        f.chapter.toLowerCase().includes(q) ||
        f.tex.toLowerCase().includes(q)
      );
    });
  }, [query, chapterFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-indigo-900 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-indigo-300 mb-2">
          Complete Reference · 28 Core Formulas
        </div>
        <h1 className="text-3xl font-extrabold flex items-center gap-2.5">
          <Calculator className="w-7 h-7 text-indigo-300" />
          Exam Formula Cheat Sheet
        </h1>
        <p className="mt-2 text-slate-200 text-sm max-w-2xl">
          Filter by chapter or search any keyword (e.g., &ldquo;Chernoff&rdquo;, &ldquo;Bernstein&rdquo;, &ldquo;Quicksort&rdquo;, &ldquo;bipartite&rdquo;, &ldquo;3/4&rdquo;) for rapid exam revision.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, theorems, or keywords…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Ch 1', 'Ch 2', 'Ch 3', 'Ch 4', 'Ch 5'].map((c) => (
            <button
              key={c}
              onClick={() => setChapterFilter(c)}
              className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                chapterFilter === c
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {filtered.map((f, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  {f.chapter}
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white">{f.name}</span>
              </div>
              <span className="text-xs text-slate-500">{f.when}</span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950/70 rounded-xl px-3 py-1.5 border border-slate-200/60 dark:border-slate-800">
              <MB>{f.tex}</MB>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 4. INTERACTIVE EXAM PRACTICE QUIZ
// ==========================================
interface QuizQuestion {
  id: number;
  chapter: string;
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    chapter: 'Ch 1',
    question: 'In Simple-Max-Cut on a graph with m edges, why is Var[X] = m/4 even though adjacent edges share a vertex?',
    options: [
      'Because edge indicators X_e and X_{e\'} are mutually independent across the entire graph.',
      'Because any two distinct edge indicators X_e and X_{e\'} are pairwise independent (Pr[both cut] = 2/8 = 1/4).',
      'Because Simple-Max-Cut flips a separate coin for every edge.',
      'Because Var[X] only depends on E[X] = m/2 for any random variable.',
    ],
    correctIdx: 1,
    explanation: 'If two edges share a vertex, both are cut iff the shared vertex is in L and the other two in R (or vice versa): 2 out of 8 outcomes = 1/4 = E[X_e]E[X_{e\'}]. Pairwise independence suffices for Var[∑ X_e] = ∑ Var[X_e] = m/4!',
  },
  {
    id: 2,
    chapter: 'Ch 1',
    question: 'What is the defining difference between a Las Vegas algorithm and a Monte Carlo algorithm?',
    options: [
      'Las Vegas is always faster than Monte Carlo.',
      'Las Vegas never outputs a wrong answer (returns f(I) or "?"), whereas Monte Carlo may output a wrong answer with bounded probability.',
      'Monte Carlo cannot be amplified by repetition.',
      'Las Vegas algorithms are deterministic.',
    ],
    correctIdx: 1,
    explanation: 'Las Vegas algorithms never lie (either correct or "?"; strict Las Vegas always returns the exact solution). Monte Carlo algorithms can err, but succeed with probability ≥ 1/2 + ε.',
  },
  {
    id: 3,
    chapter: 'Ch 1',
    question: 'Why does a Monte Carlo algorithm need "bounded error" (constant ε > 0) for Corollary 1.13?',
    options: [
      'So that a CONSTANT number of repetitions k suffices to reduce failure probability below any constant δ.',
      'Because otherwise Markov’s inequality fails.',
      'So that majority voting is not needed.',
      'Because ε must be greater than 1/2.',
    ],
    correctIdx: 0,
    explanation: 'In k ≥ ⌈2 ln(δ) / ln(1 − 4ε²)⌉, if ε is a fixed constant independent of input size, then k is also a constant! If ε shrunk with input size, k would grow with input size.',
  },
  {
    id: 4,
    chapter: 'Ch 2',
    question: 'We throw m = n balls uniformly and independently into n bins. Approximately how many bins do we expect to remain EMPTY?',
    options: ['0', 'n / 2', 'n / e ≈ 0.368 n', 'ln(n)'],
    correctIdx: 2,
    explanation: 'By Theorem 2.5, E[empty bins] = n(1 − 1/n)^m. Setting m = n gives n(1 − 1/n)^n ≈ n/e ≈ 0.368 n.',
  },
  {
    id: 5,
    chapter: 'Ch 2',
    question: 'In Randomized Quicksort, what is the exact probability that the i-th smallest and j-th smallest elements (i < j) are compared?',
    options: ['1 / n', '2 / n', '2 / (j − i + 1)', '1 / (j − i)'],
    correctIdx: 2,
    explanation: 'Elements i and j are compared iff either i or j is chosen as the FIRST pivot among the (j − i + 1) elements {i, i+1, …, j}. Since every element in this range is equally likely to be picked first, the probability is 2/(j − i + 1).',
  },
  {
    id: 6,
    chapter: 'Ch 2',
    question: 'In the Coupon Collector problem with n coupon types, why does phase P_i have expected length n / (n − i + 1)?',
    options: [
      'Because you already have i − 1 coupons, leaving n − i + 1 unseen types, so each draw succeeds w.p. (n − i + 1)/n (Geometric distribution).',
      'Because draws in phase P_i follow a Binomial distribution.',
      'Because of Markov’s inequality.',
      'Because Harmonic numbers satisfy H_n = n.',
    ],
    correctIdx: 0,
    explanation: 'In phase P_i, the waiting time X_i ~ Geo((n − i + 1)/n), whose expectation is the reciprocal 1/p = n/(n − i + 1). Summing gives E[X] = n · H_n.',
  },
  {
    id: 7,
    chapter: 'Ch 3',
    question: 'For n fair coin flips X ~ Bin(n, 1/2), what bound does Chernoff (Theorem 3.9ii) give for Pr[X ≥ 3n/4]?',
    options: ['2/3', '4/n', 'e^(−n/24)', 'e^(−n/2)'],
    correctIdx: 2,
    explanation: 'Here E[X] = n/2 and 3n/4 = (1 + 1/2)·E[X], so δ = 1/2. Theorem 3.9(ii) gives exp(−E[X]δ²/3) = exp(−(n/2)(1/4)/3) = exp(−n/24)! (Markov gave 2/3, Chebyshev gave 4/n.)',
  },
  {
    id: 8,
    chapter: 'Ch 3',
    question: 'Which condition is REQUIRED to apply Theorem 3.5 (MGF factorization M_{X+Y}(s) = M_X(s)·M_Y(s)) and Chernoff bounds?',
    options: [
      'Only that X_i ≥ 0.',
      'Mutual independence of the random variables X_1, …, X_n.',
      'Only pairwise independence.',
      'That E[X_i] = 0.',
    ],
    correctIdx: 1,
    explanation: 'MGF factorization M_{∑ X_i}(s) = ∏ M_{X_i}(s) uses E[∏ e^{s X_i}] = ∏ E[e^{s X_i}], which requires full mutual independence of the summands.',
  },
  {
    id: 9,
    chapter: 'Ch 3',
    question: 'In Theorem 3.19 (Sampling with Replacement), how many samples n are required to estimate the sum u of m numbers in [a, b] within ±ε·m with probability ≥ 1 − 2m^{−c}?',
    options: [
      'n = ⌈c · m / ε⌉',
      'n = ⌈c · (b − a)² · ln(m) / ε²⌉',
      'n = ⌈m · ln(m)⌉',
      'n = ⌈(b − a) / ε⌉',
    ],
    correctIdx: 1,
    explanation: 'Applying Azuma-Hoeffding to the sample mean X̄ = X/n gives failure probability ≤ 2 exp(−n ε² / (b−a)²). Setting this ≤ 2 m^{−c} yields n = ⌈c (b−a)² ln(m) / ε²⌉—only logarithmic in m!',
  },
  {
    id: 10,
    chapter: 'Ch 4',
    question: 'In Randomized Rounding Set Cover (Algorithm 4.1), why do we repeat the rounding step 2⌈ln n⌉ times?',
    options: [
      'Because one round covers each element with probability ≥ 1 − 1/e, so 2⌈ln n⌉ rounds make the probability an element stays uncovered ≤ (1/e)^{2 ln n} = 1/n², letting the Union Bound over n elements give failure ≤ 1/n.',
      'Because the LP solver needs 2⌈ln n⌉ iterations to converge.',
      'Because each set has cost at most 2⌈ln n⌉.',
      'To guarantee exact OPT in expectation.',
    ],
    correctIdx: 0,
    explanation: 'Each single round fails to cover element u with probability ≤ 1/e. Repeating 2⌈ln n⌉ times drops this to ≤ 1/n²; union bound over all n elements yields total failure probability ≤ n · (1/n²) = 1/n, while expected cost scales by 2⌈ln n⌉.',
  },
  {
    id: 11,
    chapter: 'Ch 4',
    question: 'How does Randomized Combine achieve a 3/4-approximation for MAX-SAT?',
    options: [
      'It sets every variable to 1 with probability 3/4.',
      'It runs Randomized Large (α_k = 1 − 2⁻ᵏ) w.p. 1/2 and Randomized Small (LP rounding, β_k = 1 − (1−1/k)ᵏ) w.p. 1/2, since (α_k + β_k)/2 ≥ 3/4 for every clause size k ≥ 1.',
      'It solves the exact ILP using the Ellipsoid method.',
      'It flips literals in unsatisfied clauses for 3n steps.',
    ],
    correctIdx: 1,
    explanation: 'Randomized Large gives 1/2 on 1-clauses and improves for larger k; Randomized Small gives 1 on 1-clauses and drops toward 1−1/e ≈ 0.632 for large k. Averaging them achieves ≥ 3/4 for EVERY k!',
  },
  {
    id: 12,
    chapter: 'Ch 4',
    question: 'Why does RoundPL(c) for Plant Location draw ONE uniform threshold C_i ~ Uni(0, c) per plant (shared across all customers)?',
    options: [
      'To save random bits.',
      'So that E[X_i] = Pr[max_j ȳ_{i,j} ≥ C_i] ≤ x̄_i / c, preventing plant opening costs from blowing up by a factor of n while preserving independence across plants for each fixed customer.',
      'Because otherwise the LP relaxation has no solution.',
      'Because Bernstein’s inequality requires all C_i to be identical across plants.',
    ],
    correctIdx: 1,
    explanation: 'If we drew separate independent C_{i,j}, opening plant i whenever ANY customer uses it would make Pr[X_i = 1] up to n times larger! Sharing one C_i per plant keeps E[X_i] ≤ max_j ȳ_{i,j}/c ≤ x̄_i/c.',
  },
  {
    id: 13,
    chapter: 'Ch 5',
    question: 'In Example 5.10 (4-state chain with absorbing states 0 and 3, symmetric hops on 1 and 2), why do we set h_0 = 0 when computing absorption probability into A = {3}?',
    options: [
      'Because Theorem 5.9 specifies the MINIMAL non-negative solution to the linear system.',
      'Because p_{0,3} = 1.',
      'Because state 0 is transient.',
      'Because h_0 + h_3 must equal 1.',
    ],
    correctIdx: 0,
    explanation: 'The equation for absorbing state 0 is h_0 = 1·h_0, which leaves h_0 undetermined! The minimality requirement of Theorem 5.9 uniquely forces h_0 = 0 (since you can never reach 3 from 0).',
  },
  {
    id: 14,
    chapter: 'Ch 5',
    question: 'In Gambler’s Ruin with a completely FAIR game (p = 1/2) and initial wealth i = 1000 Euros, what is the probability of eventually going broke (reaching state 0)?',
    options: ['1 / 1000', '1 / 2', '(1/2)^1000', '1 (certainty!)'],
    correctIdx: 3,
    explanation: 'For p = 1/2, the recurrence has general solution h_i = α + β·i. Boundedness 0 ≤ h_i ≤ 1 forces β = 0, and h_0 = 1 gives h_i = 1 for ALL i ∈ ℕ!',
  },
  {
    id: 15,
    chapter: 'Ch 5',
    question: 'Which of the following symmetric nearest-neighbor random walks is TRANSIENT?',
    options: [
      'Symmetric random walk on ℤ (p = 1/2)',
      'Symmetric random walk on ℤ² (p = 1/4)',
      'Symmetric random walk on ℤ³ (p = 1/6)',
      'A random walk on any finite connected graph',
    ],
    correctIdx: 2,
    explanation: 'By Pólya’s theorem (Section 5.5), symmetric walks on ℤ and ℤ² are recurrent (∑ p^{(2t)}_{0,0} = ∞), whereas on ℤ³ we have p^{(6m)}_{0,0} ≤ c / m^{3/2}, whose sum converges—so ℤ³ is transient!',
  },
  {
    id: 16,
    chapter: 'Ch 5',
    question: 'When is a random walk on a finite, connected, undirected graph G = (V, E) aperiodic (Lemma 5.35)?',
    options: [
      'If and only if G is a tree.',
      'If and only if G is NOT bipartite (i.e., G contains an odd cycle).',
      'If and only if every vertex has even degree.',
      'Always, because G is undirected.',
    ],
    correctIdx: 1,
    explanation: 'In an undirected graph, every vertex has a return path of length 2. If G is bipartite, every return path has even length (2-periodic). If G is non-bipartite, an odd cycle gives an odd-length return path, making gcd = 1 (aperiodic)!',
  },
  {
    id: 17,
    chapter: 'Ch 5',
    question: 'In Modified Random Walk 3-SAT (Theorem 5.33), why does restarting every m = 3n steps drop runtime from O(2^n) down to O(poly(n) · (4/3)^n)?',
    options: [
      'Because a single long walk drifts toward 0 (2/3 away vs 1/3 toward the solution), whereas restarting exploits the chance of starting close to a solution and sprinting there in ≤ 3n steps.',
      'Because 3n steps is guaranteed to check all 2^n assignments.',
      'Because each restart eliminates half of the clauses.',
      'Because the Markov chain becomes aperiodic.',
    ],
    correctIdx: 0,
    explanation: 'Starting uniformly at random gives N_0 ~ Bin(n, 1/2) with non-negligible chance of starting close to a; capping each walk at 3n avoids getting trapped near 0, giving single-run success q ≥ (c/√n)(3/4)^n → O(√n (4/3)^n) restarts!',
  },
  {
    id: 18,
    chapter: 'Ch 5',
    question: 'For the Random Chessboard Knight (Example 5.37) starting in a corner (degree 2, total 2|E| = 336), what is the expected number of moves to return to that corner?',
    options: ['64', '84', '168', '336'],
    correctIdx: 2,
    explanation: 'By Theorem 5.36, π_i = d(i)/(2|E|) and expected return time s_i = 1/π_i = 2|E|/d(i) = 336 / 2 = 168 moves!',
  },
];

export const QuizPage: React.FC = () => {
  const [chapterFilter, setChapterFilter] = useState<string>('All');
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const questions = useMemo(
    () =>
      chapterFilter === 'All'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.chapter === chapterFilter),
    [chapterFilter]
  );

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIdx).length;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-indigo-800 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-emerald-200 mb-2">
          Self-Test · 18 Exam-Style Questions
        </div>
        <h1 className="text-3xl font-extrabold flex items-center gap-2.5">
          <GraduationCap className="w-8 h-8 text-emerald-200" />
          Interactive Practice Exam Quiz
        </h1>
        <p className="mt-2 text-emerald-100 text-sm max-w-2xl">
          Test your understanding across all 5 chapters! Every question gives instant feedback with the exact theorem and intuition behind the answer.
        </p>
      </div>

      {/* Filter & Score Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Ch 1', 'Ch 2', 'Ch 3', 'Ch 4', 'Ch 5'].map((c) => (
            <button
              key={c}
              onClick={() => setChapterFilter(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                chapterFilter === c
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-slate-800 dark:text-slate-100">
            Score: <span className="text-emerald-600 dark:text-emerald-400">{correctCount}</span> / {answeredCount} answered ({questions.length} total)
          </span>
          <button
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isRight = picked === q.correctIdx;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    Q{idx + 1} · {q.chapter}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug pt-1">
                    {q.question}
                  </h3>
                </div>
                {isAnswered && (
                  <span className="shrink-0">
                    {isRight ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-500" />
                    )}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, oi) => {
                  let cls =
                    'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-indigo-400 text-slate-700 dark:text-slate-300';
                  if (isAnswered) {
                    if (oi === q.correctIdx) {
                      cls =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (oi === picked && oi !== q.correctIdx) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    } else {
                      cls =
                        'border-slate-200/60 dark:border-slate-800/60 bg-slate-50/40 dark:bg-slate-950/30 opacity-60';
                    }
                  }
                  return (
                    <button
                      key={oi}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                      className={`text-left px-4 py-2.5 rounded-xl border-2 text-xs sm:text-sm transition cursor-pointer flex items-start gap-2.5 ${cls}`}
                    >
                      <span className="font-mono font-bold opacity-70">
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                    isRight
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-amber-50/80 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800'
                  }`}
                >
                  <strong>{isRight ? 'Correct! ' : 'Explanation: '}</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
