import React from 'react';
import {
  SectionHeader,
  IntuitionBox,
  AlgorithmCard,
  FormulaCard,
  ExampleBox,
  ExamTipBox,
} from '../components/TopicBlocks';
import { M, MB } from '../components/Math';
import { MaxCutLab } from '../labs/MaxCutLab';
import { AmplificationLab } from '../labs/AmplificationLab';

interface PageProps {
  mastered: Record<string, boolean>;
  toggleMastered: (id: string) => void;
}

export const Chapter1Page: React.FC<PageProps> = ({ mastered, toggleMastered }) => {
  return (
    <div className="space-y-12">
      <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-indigo-200 mb-2">
          Chapter 1 · Pages 4–13
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Introduction &amp; Foundations
        </h1>
        <p className="mt-2 text-indigo-100 max-w-2xl text-sm sm:text-base leading-relaxed">
          Why give algorithms access to random coins? Randomness prevents adversarial worst-case inputs, simplifies algorithms dramatically, and yields fast expected running times or strong approximation guarantees.
        </p>
      </div>

      {/* Section 1.1 */}
      <section>
        <SectionHeader
          id="sec-1-1"
          code="1.1"
          title="Maximum Cut"
          subtitle="Our introductory NP-hard problem: splitting a graph's vertices into two sides to cut as many edges as possible."
          mastered={!!mastered['sec-1-1']}
          onToggleMastered={() => toggleMastered('sec-1-1')}
        />

        <IntuitionBox>
          <p>
            Given an undirected graph <M>{'G = (V, E)'}</M> with <M>{'n'}</M> vertices and <M>{'m'}</M> edges, a <strong>cut</strong> partitions <M>{'V'}</M> into two disjoint groups <M>{'(L, R)'}</M>. An edge is a <em>cut-edge</em> if one endpoint lands in <M>{'L'}</M> and the other in <M>{'R'}</M>. Finding the exact largest cut is NP-hard—yet simply flipping a fair coin for each vertex already cuts <strong>half of all edges in expectation</strong>!
          </p>
        </IntuitionBox>

        <AlgorithmCard
          name="Simple-Max-Cut"
          badge="Randomized 1/2-Approximation"
          plainExplanation="Put every vertex into either the Left bucket or the Right bucket by flipping an independent fair coin (50/50). Because each edge's two endpoints end up in different buckets half the time, you automatically cut half of all edges on average—in linear time without even looking at the edges!"
          steps={[
            'Initialize L = ∅ and R = ∅.',
            'For each vertex v ∈ V: flip a fair coin. Put v into L with probability 1/2, else put v into R.',
            'Return the cut (L, R).',
          ]}
          guarantee={
            <span>
              <M>{'\\E[X] = m/2 \\ge \\OPT(G)/2'}</M> and <M>{'\\Var[X] = m/4'}</M> in <M>{'O(|V|)'}</M> time.
            </span>
          }
        />

        <FormulaCard
          title="Theorem 1.1 — Analysis of Simple-Max-Cut"
          label="Proof uses Indicator RVs + Pairwise Independence + Chebyshev"
          formulas={[
            {
              caption: 'Indicator variable for each edge e ∈ E & Expected Cut Size',
              tex: 'X_e = \\begin{cases} 1 & \\text{if } e \\text{ is cut} \\\\ 0 & \\text{otherwise} \\end{cases}, \\qquad \\E[X] = \\sum_{e \\in E} \\Pr[X_e = 1] = \\frac{m}{2}',
            },
            {
              caption: 'Pairwise Independence of Edge Indicators → Variance',
              tex: '\\E[X_e \\cdot X_{e\'}] = \\frac{1}{4} \\; (\\forall e \\neq e\') \\implies \\Var[X] = \\E[X^2] - \\E[X]^2 = \\frac{m(m-1)}{4} + \\frac{m}{2} - \\frac{m^2}{4} = \\frac{m}{4}',
            },
            {
              caption: 'Concentration via Chebyshev’s Inequality (for any c > 0)',
              tex: '\\Pr\\bigl[|X - \\E[X]| \\ge c \\cdot m\\bigr] \\le \\frac{\\Var[X]}{c^2 m^2} = \\frac{1}{4 c^2 m}',
            },
          ]}
          note={
            <span>
              <strong>Key trick in the variance proof:</strong> Even when two edges <M>{'e'}</M> and <M>{'e\''}</M> share an endpoint, they are <em>still pairwise independent</em>! For both to be cut, the shared vertex must be in one set and both non-shared endpoints in the opposite set: 2 outcomes out of <M>{'2^3 = 8'}</M>, giving <M>{'2/8 = 1/4 = \\E[X_e]\\E[X_{e\'}]'}</M>.
            </span>
          }
        />

        <ExampleBox title="Single Edge & K₄ Graph">
          <p>
            <strong>Example 1.10 (Single edge):</strong> Let <M>{'G = (\\{v_1, v_2\\}, \\{v_1 v_2\\})'}</M> (<M>{'m=1'}</M>). The 4 equiprobable cuts are <M>{'(\\{v_1,v_2\\},\\emptyset), (\\{v_1\\},\\{v_2\\}), (\\{v_2\\},\\{v_1\\}), (\\emptyset,\\{v_1,v_2\\})'}</M>. Two of them cut the edge, so <M>{'\\E[X] = 1/2'}</M> and <M>{'\\Var[X] = 1/4'}</M>.
          </p>
          <p>
            <strong>For <M>{'K_4'}</M> (<M>{'m=6'}</M> edges):</strong> <M>{'\\E[X] = 3'}</M>, <M>{'\\Var[X] = 1.5'}</M>. Note <M>{'\\OPT(K_4) = 4'}</M>, so <M>{'\\E[X]/\\OPT = 3/4 \\ge 1/2'}</M>.
          </p>
        </ExampleBox>

        <MaxCutLab />
      </section>

      {/* Section 1.2 */}
      <section>
        <SectionHeader
          id="sec-1-2"
          code="1.2"
          title="Basic Probability Theory"
          subtitle="Core probability space axioms, Union Bound, Chain Rule, Bayes' Theorem, Expectation, Variance, and Independence."
          mastered={!!mastered['sec-1-2']}
          onToggleMastered={() => toggleMastered('sec-1-2')}
        />

        <FormulaCard
          title="Essential Probability Formulas (Theorems 1.3 – 1.9)"
          label="Used in every chapter"
          formulas={[
            {
              caption: 'Theorem 1.3 — Union Bound (holds even if events overlap!)',
              tex: '\\Pr\\!\\left[\\bigcup_{i=1}^n A_i\\right] \\le \\sum_{i=1}^n \\Pr[A_i] \\quad (\\text{equality if pairwise disjoint})',
            },
            {
              caption: 'Conditional Probability, Independence & Chain Rule (Theorem 1.4)',
              tex: '\\Pr[A \\mid B] = \\frac{\\Pr[A \\cap B]}{\\Pr[B]}, \\qquad \\Pr[A_1 \\cap \\dots \\cap A_n] = \\Pr[A_1]\\Pr[A_2 \\mid A_1]\\cdots\\Pr[A_n \\mid A_1 \\cap \\dots \\cap A_{n-1}]',
            },
            {
              caption: 'Theorem 1.5 — Law of Total Probability & Bayes’ Rule',
              tex: '\\Pr[B] = \\sum_{i=1}^n \\Pr[B \\mid A_i]\\Pr[A_i], \\qquad \\Pr[A_i \\mid B] = \\frac{\\Pr[A_i \\cap B]}{\\sum_{j=1}^n \\Pr[B \\mid A_j]\\Pr[A_j]}',
            },
            {
              caption: 'Theorem 1.8 — Linearity of Expectation (NO independence needed!)',
              tex: '\\E[a_1 X_1 + \\dots + a_n X_n + b] = a_1\\E[X_1] + \\dots + a_n\\E[X_n] + b',
            },
            {
              caption: 'Theorem 1.9 — Product Expectation & Variance Sum (REQUIRES independence!)',
              tex: '\\E[X_1 \\cdots X_n] = \\prod_{i=1}^n \\E[X_i], \\qquad \\Var[a_1 X_1 + \\dots + a_n X_n + b] = \\sum_{i=1}^n a_i^2 \\Var[X_i]',
            },
          ]}
        />

        <ExampleBox title="Fair Die Roll (Examples 1.2 & 1.6)">
          <p>
            Sample space <M>{'\\Omega = \\{1,2,3,4,5,6\\}'}</M> with <M>{'\\Pr[\\omega] = 1/6'}</M>. Let <M>{'X'}</M> be the face value. Then <M>{'\\E[X] = (1+2+3+4+5+6)/6 = 7/2 = 3.5'}</M>, <M>{'\\E[X^2] = 91/6'}</M>, and <M>{'\\Var[X] = \\E[X^2] - \\E[X]^2 = 91/6 - 49/4 = 35/12 \\approx 2.92'}</M>.
          </p>
        </ExampleBox>

        <ExamTipBox>
          <p>
            Never forget which formulas require independence: <strong>Linearity of Expectation</strong> and the <strong>Union Bound</strong> NEVER need independence. <strong>Multiplying expectations</strong> (<M>{'\\E[XY]=\\E[X]\\E[Y]'}</M>) and <strong>adding variances</strong> (<M>{'\\Var[X+Y]=\\Var[X]+\\Var[Y]'}</M>) DO require independence (or at least uncorrelatedness / pairwise independence for variance)!
          </p>
        </ExamTipBox>
      </section>

      {/* Section 1.3 */}
      <section>
        <SectionHeader
          id="sec-1-3"
          code="1.3"
          title="Randomized Algorithms: Computation Trees, Las Vegas & Monte Carlo"
          subtitle="Formalizing running time on computation trees and amplifying weak success probabilities exponentially fast."
          mastered={!!mastered['sec-1-3']}
          onToggleMastered={() => toggleMastered('sec-1-3')}
        />

        <IntuitionBox title="Las Vegas vs. Monte Carlo — Never Mix Them Up!">
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Computation Tree <M>{'T'}</M>:</strong> Every internal node is a random branch with edge probabilities <M>{'p_e'}</M>; every root-to-leaf path is a <em>run</em> with probability <M>{'p_\\ell = \\prod p_{e_i}'}</M>. Worst-case time is the longest path <M>{'\\mathrm{rt}_A(I) = \\max_\\ell \\mathrm{length}_T(\\ell)'}</M>; expected time is <M>{'\\mathrm{ert}_A(I) = \\sum_{\\ell \\in T} \\mathrm{rt}_A(\\ell) \\cdot p_\\ell'}</M>.
            </li>
            <li>
              <strong>Las Vegas ("Always right, maybe slow or says ?"):</strong> Never lies! Either returns the exact correct answer <M>{'f(I)'}</M> (with probability <M>{'\\ge \\varepsilon'}</M>) or admits defeat by returning <M>{'"?"'}</M>. A <strong>1-ordinary (strict)</strong> Las Vegas algorithm (like Randomized Quicksort) ALWAYS returns the right answer; only its running time is random.
            </li>
            <li>
              <strong>Monte Carlo ("Always fast, might lie"):</strong> Always finishes within its time budget, might output a wrong answer, but outputs the correct answer with probability <M>{'\\ge 1/2 + \\varepsilon'}</M>. If <M>{'\\varepsilon > 0'}</M> is a fixed <em>constant</em> independent of input size, it has <strong>bounded error</strong>.
            </li>
          </ul>
        </IntuitionBox>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AlgorithmCard
            name="Las Vegas Amplification (A_k)"
            badge="Theorem 1.11"
            plainExplanation="Run the Las Vegas algorithm up to k independent times. Because it never lies, the very first time it doesn't say '?', you know that answer is 100% correct—return it immediately!"
            steps={[
              'Run algorithm A independently k times on input I.',
              'If any run returns an output O ≠ "?", return O.',
              'Only if all k runs return "?", return "?".',
            ]}
            guarantee={
              <span>
                <M>{'\\Pr[A_k(I) = f(I)] \\ge 1 - (1-\\varepsilon)^k \\ge \\varepsilon\''}</M> for <M>{'k \\ge \\lceil \\frac{\\ln(1-\\varepsilon\')}{\\ln(1-\\varepsilon)} \\rceil'}</M>.
              </span>
            }
          />
          <AlgorithmCard
            name="Monte Carlo Amplification (A_k)"
            badge="Theorem 1.12 & Cor 1.13"
            plainExplanation="Run the Monte Carlo algorithm k independent times and take a majority vote! Since each run is slightly more likely to be right than wrong (1/2 + ε), the correct answer wins the majority with overwhelming probability."
            steps={[
              'Run A independently k times to get outputs O₁, …, Oₖ.',
              'If some output O appears at least ⌈k/2⌉ times, return O.',
              'Otherwise return "?".',
            ]}
            guarantee={
              <span>
                Error <M>{'\\le (1 - 4\\varepsilon^2)^{k/2} \\le \\delta'}</M> for <M>{'k \\ge \\lceil \\frac{2\\ln\\delta}{\\ln(1-4\\varepsilon^2)} \\rceil'}</M>.
              </span>
            }
          />
        </div>

        <FormulaCard
          title="Running Time & Amplification Formulas"
          label="Section 1.3.1 – 1.3.3"
          formulas={[
            {
              caption: 'Worst-case vs. Expected Running Time over Computation Tree T',
              tex: '\\mathrm{rt}_A(I) = \\max_{\\ell \\in T} \\mathrm{rt}_A(\\ell), \\qquad \\mathrm{ert}_A(I) = \\sum_{\\ell \\in T} \\mathrm{rt}_A(\\ell) \\cdot p_\\ell',
            },
            {
              caption: 'Las Vegas Amplification (Theorem 1.11)',
              tex: '\\Pr[A_k(I) = f(I)] \\ge 1 - (1 - \\varepsilon)^k \\ge \\varepsilon\' \\iff k \\ge \\left\\lceil \\frac{\\ln(1 - \\varepsilon\')}{\\ln(1 - \\varepsilon)} \\right\\rceil',
            },
            {
              caption: 'Monte Carlo Majority Amplification (Theorem 1.12 & Corollary 1.13)',
              tex: '\\Pr[A_k(I) = f(I)] > 1 - (1 - 4\\varepsilon^2)^{k/2} \\ge 1 - \\delta \\quad \\text{for } k \\ge \\left\\lceil \\frac{2\\ln \\delta}{\\ln(1 - 4\\varepsilon^2)} \\right\\rceil',
            },
          ]}
        />

        <ExampleBox title="Amplifying a Weak 60% Monte Carlo Algorithm">
          <p>
            Suppose <M>{'A'}</M> is a bounded-error Monte Carlo algorithm with <M>{'\\Pr[A(I)=f(I)] \\ge 0.60 = 1/2 + 0.10'}</M> (so <M>{'\\varepsilon = 0.10'}</M>). To push the error below <M>{'\\delta = 0.01'}</M> (99% confidence), Corollary 1.13 guarantees that
          </p>
          <MB>{'k = \\left\\lceil \\frac{2\\ln(0.01)}{\\ln(1 - 4(0.1)^2)} \\right\\rceil = \\left\\lceil \\frac{-9.210}{-0.0408} \\right\\rceil = 226'}</MB>
          <p>independent majority-vote runs suffice—a <strong>constant</strong> number of repetitions regardless of input size!</p>
        </ExampleBox>

        <AmplificationLab />
      </section>

      {/* Section 1.4 */}
      <section>
        <SectionHeader
          id="sec-1-4"
          code="1.4"
          title="Combinatorial Optimization & Approximation Ratios"
          subtitle="Formally measuring how close a polynomial-time randomized algorithm gets to the NP-hard optimum."
          mastered={!!mastered['sec-1-4']}
          onToggleMastered={() => toggleMastered('sec-1-4')}
        />

        <FormulaCard
          title="Combinatorial Optimization Problem (COP) & Approximation Ratio"
          label="Section 1.4"
          formulas={[
            {
              caption: 'Formal COP Tuple & Optimum Value',
              tex: '(U, P, \\mathrm{val}, \\mathrm{extr}), \\qquad S = \\{X \\in U : X \\text{ satisfies } P\\}, \\qquad \\OPT(I) = \\mathrm{extr}_{X \\in S(I)} \\mathrm{val}(X)',
            },
            {
              caption: 'Expected Approximation Ratio for Randomized Algorithms',
              tex: '\\rho_{\\ALG}(I) = \\frac{\\E[\\ALG(I)]}{\\OPT(I)}',
            },
            {
              caption: 'Convention in Prof. Souza’s Notes (Watch the Direction!)',
              tex: '\\text{Minimization: } \\rho_{\\ALG}(I) \\le \\rho \\; (\\rho \\ge 1) \\qquad \\text{Maximization: } \\rho_{\\ALG}(I) \\ge \\rho \\; (\\rho \\le 1)',
            },
          ]}
        />

        <ExampleBox title="Maximum Cut in the COP Framework (Examples 1.14 & 1.15)">
          <p>
            <M>{'U = \\{(L,R) : L, R \\subseteq V\\}'}</M>, predicate <M>{'P'}</M> requires <M>{'(L,R)'}</M> to be a partition of <M>{'V'}</M>, <M>{'\\mathrm{val}(L,R)'}</M> counts cut-edges, <M>{'\\mathrm{extr} = \\max'}</M>. Since <M>{'\\OPT(G) \\le m'}</M>, Simple-Max-Cut satisfies <M>{'\\E[X] = m/2 \\ge \\OPT(G)/2'}</M>, making it a <strong>1/2-approximation</strong> in expectation, with <M>{'\\Pr[X < \\OPT(G)/2 - c\\cdot m] \\le \\frac{1}{4c^2 m}'}</M>.
          </p>
        </ExampleBox>
      </section>
    </div>
  );
};
