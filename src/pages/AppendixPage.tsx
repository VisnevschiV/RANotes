import React from 'react';
import { SectionHeader, FormulaCard, ExampleBox } from '../components/TopicBlocks';
import { M } from '../components/Math';
import { DistributionsLab } from '../labs/DistributionsLab';

interface PageProps {
  mastered: Record<string, boolean>;
  toggleMastered: (id: string) => void;
}

export const AppendixPage: React.FC<PageProps> = ({ mastered, toggleMastered }) => {
  return (
    <div className="space-y-12">
      <div className="rounded-3xl bg-gradient-to-br from-rose-600 via-pink-600 to-indigo-700 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-rose-200 mb-2">
          Appendix A · Pages 66–68
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Probability Refresher &amp; Important Distributions
        </h1>
        <p className="mt-2 text-rose-100 max-w-2xl text-sm sm:text-base leading-relaxed">
          Quick-lookup sheet for all axioms, elementary bounds, and the 4 core discrete probability distributions referenced throughout the lecture notes.
        </p>
      </div>

      <section>
        <SectionHeader
          id="sec-a-1"
          code="A.1–A.2"
          title="Probability Axioms & Elementary Bounds"
          subtitle="Compact summary of Theorems A.1 through A.8."
          mastered={!!mastered['sec-a-1']}
          onToggleMastered={() => toggleMastered('sec-a-1')}
        />

        <FormulaCard
          title="Quick-Reference Theorems A.1 – A.8"
          label="Pages 66–67"
          formulas={[
            {
              caption: 'Union Bound (A.1) & Chain Rule (A.2)',
              tex: '\\Pr[\\cup_{i=1}^n A_i] \\le \\sum_{i=1}^n \\Pr[A_i], \\qquad \\Pr[A_1 \\cap \\dots \\cap A_n] = \\prod_{k=1}^n \\Pr[A_k \\mid A_1 \\cap \\dots \\cap A_{k-1}]',
            },
            {
              caption: 'Total Probability & Bayes (A.3), Monotonicity (A.4), Linearity (A.5), Independence (A.6)',
              tex: '\\Pr[B] = \\sum_{i=1}^n \\Pr[B \\mid A_i]\\Pr[A_i], \\qquad \\Var[aX+b] = a^2\\Var[X]',
            },
            {
              caption: 'Markov (A.7, X ≥ 0) & Chebyshev (A.8)',
              tex: '\\Pr[X \\ge t] \\le \\frac{\\E[X]}{t}, \\qquad \\Pr[|X - \\E[X]| \\ge t] \\le \\frac{\\Var[X]}{t^2}',
            },
          ]}
        />
      </section>

      <section>
        <SectionHeader
          id="sec-a-3"
          code="A.3"
          title="The 4 Important Discrete Distributions"
          subtitle="Know their PMF, Expectation, and Variance cold for the exam!"
          mastered={!!mastered['sec-a-3']}
          onToggleMastered={() => toggleMastered('sec-a-3')}
        />

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-xs my-4">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-3.5">Distribution</th>
                <th className="p-3.5">PMF <M>{'\\Pr[X = k]'}</M></th>
                <th className="p-3.5">Expectation <M>{'\\E[X]'}</M></th>
                <th className="p-3.5">Variance <M>{'\\Var[X]'}</M></th>
                <th className="p-3.5">Where Used in Course</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
              <tr>
                <td className="p-3.5 font-bold">Bernoulli <M>{'\\Ber(p)'}</M></td>
                <td className="p-3.5"><M>{'p'}</M> (k=1), <M>{'1-p'}</M> (k=0)</td>
                <td className="p-3.5"><M>{'p'}</M></td>
                <td className="p-3.5"><M>{'p(1-p)'}</M></td>
                <td className="p-3.5 text-slate-500">All indicator RVs, Max-Cut, Set Cover, RoundKC</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold">Binomial <M>{'\\Bin(n, p)'}</M></td>
                <td className="p-3.5"><M>{'\\binom{n}{k} p^k (1-p)^{n-k}'}</M></td>
                <td className="p-3.5"><M>{'np'}</M></td>
                <td className="p-3.5"><M>{'np(1-p)'}</M></td>
                <td className="p-3.5 text-slate-500">Coin flips, Balls into bin j, Random Walk SAT start N₀</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold">Geometric <M>{'\\Geo(p)'}</M></td>
                <td className="p-3.5"><M>{'(1-p)^{k-1} p'}</M> (k ≥ 1)</td>
                <td className="p-3.5"><M>{'1/p'}</M></td>
                <td className="p-3.5"><M>{'(1-p)/p^2'}</M></td>
                <td className="p-3.5 text-slate-500">Coupon Collector phases, SAT restart count 1/q</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold">Uniform <M>{'\\Uni\\{a,\\dots,b\\}'}</M></td>
                <td className="p-3.5"><M>{'\\frac{1}{b-a+1}'}</M></td>
                <td className="p-3.5"><M>{'\\frac{a+b}{2}'}</M></td>
                <td className="p-3.5"><M>{'\\frac{(b-a+1)^2 - 1}{12}'}</M></td>
                <td className="p-3.5 text-slate-500">Dice, Quicksort pivot choice, Random Sampling</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ExampleBox title="Quick Memory Check">
          <p>
            For <M>{'\\Geo(p)'}</M> in Coupon Collector (Theorem 3.17), notice we use the super clean upper bound <M>{'\\Var[G] = \\frac{1-p}{p^2} \\le \\frac{1}{p^2}'}</M> so that <M>{'\\sum_{i=1}^n (n/i)^2 \\le n^2 \\pi^2/6'}</M>!
          </p>
        </ExampleBox>

        <DistributionsLab />
      </section>
    </div>
  );
};
