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
import { MarkovStudioLab } from '../labs/MarkovStudioLab';
import { GamblersRuinLab } from '../labs/GamblersRuinLab';
import { RandomWalkDimLab } from '../labs/RandomWalkDimLab';
import { CouplingLab } from '../labs/CouplingLab';
import { RandomWalkSatLab } from '../labs/RandomWalkSatLab';
import { QueueLab, ChessboardKnightLab } from '../labs/QueueAndKnightLab';

interface PageProps {
  mastered: Record<string, boolean>;
  toggleMastered: (id: string) => void;
}

export const Chapter5Page: React.FC<PageProps> = ({ mastered, toggleMastered }) => {
  return (
    <div className="space-y-12">
      <div className="rounded-3xl bg-gradient-to-br from-amber-600 via-orange-600 to-rose-600 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-amber-100 mb-2">
          Chapter 5 · Pages 44–65
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Markov Chains
        </h1>
        <p className="mt-2 text-amber-50 max-w-2xl text-sm sm:text-base leading-relaxed">
          Memoryless random walks on state spaces: from transition matrices, communicating classes, hitting times, and Pólya&apos;s recurrence theorem to stationary distributions, the coupling convergence proof, Random Walk 3-SAT, Queueing Systems, and Graph Random Walks!
        </p>
      </div>

      {/* Section 5.1 - 5.2 */}
      <section>
        <SectionHeader
          id="sec-5-1"
          code="5.1–5.2"
          title="Basics, Transition Matrix & Class Structure"
          subtitle="The memoryless Markov property, m-step matrix powers, and decomposing chains into communicating classes."
          mastered={!!mastered['sec-5-1']}
          onToggleMastered={() => toggleMastered('sec-5-1')}
        />

        <IntuitionBox>
          <p>
            A Markov chain is a random walk where <strong>the future depends ONLY on where you are right now</strong>—the entire past history is forgotten! Note carefully: this does <em>NOT</em> mean <M>{'X_t'}</M> is independent of <M>{'X_{t-1}'}</M>; it means conditional on <M>{'X_{t-1}'}</M>, earlier states <M>{'X_{t-2}, \\dots, X_0'}</M> don&apos;t matter.
          </p>
          <p>
            <strong>Class Structure (Sec 5.2):</strong> State <M>{'j'}</M> is <em>reachable</em> from <M>{'i'}</M> (<M>{'i \\to j'}</M>) if <M>{'p_{i,j}^{(m)} > 0'}</M> for some <M>{'m'}</M>. States <em>communicate</em> (<M>{'i \\leftrightarrow j'}</M>) if <M>{'i \\to j'}</M> and <M>{'j \\to i'}</M> (the strongly connected components of the graph!). A class <M>{'C'}</M> is <strong>closed</strong> if there is no way out (<M>{'i\\in C, i\\to j \\implies j\\in C'}</M>). State <M>{'i'}</M> is <strong>absorbing</strong> if <M>{'\\{i\\}'}</M> is closed. A chain with just 1 class is <strong>irreducible</strong>.
          </p>
        </IntuitionBox>

        <FormulaCard
          title="Markov Condition, Matrix Evolution & Reachability"
          label="Observations 5.2, 5.4, 5.5 & Theorems 5.3, 5.7"
          formulas={[
            {
              caption: 'Markov Condition & Time-Invariant Transition Matrix P = (p_{i,j})',
              tex: '\\Pr[X_t = i_t \\mid X_{t-1} = i_{t-1}, \\dots, X_0 = i_0] = \\Pr[X_t = i_t \\mid X_{t-1} = i_{t-1}] = p_{i_{t-1}, i_t}',
            },
            {
              caption: 'Path Probability (Obs 5.2) & Distribution Evolution (Obs 5.4 & 5.5)',
              tex: '\\Pr[X_0=i_0, \\dots, X_t=i_t] = \\lambda_{i_0} p_{i_0,i_1}\\cdots p_{i_{t-1},i_t}, \\qquad p(t + m) = p(t) \\cdot P^m',
            },
          ]}
        />

        <ExampleBox title="2-State & Biased Bit Parity Chain (Examples 5.1 & 5.6)">
          <p>
            States <M>{'S = \\{0, 1\\}'}</M>, jump <M>{'0 \\to 1'}</M> w.p. <M>{'\\alpha'}</M>, <M>{'1 \\to 0'}</M> w.p. <M>{'\\beta'}</M>, giving <M>{'P = \\begin{pmatrix} 1-\\alpha & \\alpha \\\\ \\beta & 1-\\beta \\end{pmatrix}'}</M>. Setting <M>{'\\alpha = \\beta = p'}</M> models the parity (even/odd) of the sum of <M>{'n'}</M> biased bits <M>{'B_i \\sim \\Ber(p)'}</M>!
          </p>
        </ExampleBox>

        <MarkovStudioLab />
      </section>

      {/* Section 5.3 - 5.4 */}
      <section>
        <SectionHeader
          id="sec-5-3"
          code="5.3–5.4"
          title="Hitting Times, Gambler’s Ruin & Strong Markov Property"
          subtitle="First-step linear systems for hitting probabilities h^A and expected hitting times t^A, plus restarting at random stopping times."
          mastered={!!mastered['sec-5-3']}
          onToggleMastered={() => toggleMastered('sec-5-3')}
        />

        <FormulaCard
          title="Theorems 5.9, 5.12 & 5.14 — Hitting Equations & Strong Markov Property"
          label="Pages 47–50"
          formulas={[
            {
              caption: 'Theorem 5.9 — Hitting Probability h^A_i = Pr[H^A < ∞ | X_0 = i] (Minimal Non-Negative Solution!)',
              tex: 'h_i^A = \\begin{cases} 1 & i \\in A \\\\ \\sum_{j \\in S} p_{i,j} h_j^A & i \\notin A \\end{cases}',
            },
            {
              caption: 'Theorem 5.12 — Expected Hitting Time t^A_i = E[H^A | X_0 = i] (Minimal Non-Negative Solution!)',
              tex: 't_i^A = \\begin{cases} 0 & i \\in A \\\\ 1 + \\sum_{j \\in S} p_{i,j} t_j^A & i \\notin A \\end{cases}',
            },
            {
              caption: 'Gambler’s Ruin Solution (Example 5.11, absorbing state A = {0})',
              tex: 'h_i = \\begin{cases} 1 & \\text{if } p \\le 1/2 \\text{ (even in a FAIR game!)} \\\\ \\left(\\frac{1-p}{p}\\right)^i & \\text{if } p > 1/2 \\end{cases}',
            },
          ]}
          note={
            <span>
              <strong>Stopping Time &amp; Strong Markov Property (Sec 5.4 · Thm 5.14):</strong> A random time <M>{'M'}</M> is a <em>stopping time</em> if <M>{'\\{M = m\\}'}</M> depends ONLY on <M>{'X_0, \\dots, X_m'}</M> (no peeking into the future—e.g. hitting time <M>{'H^A'}</M> is a stopping time!). Conditional on <M>{'M < \\infty'}</M> and <M>{'X_M = i'}</M>, the restarted chain <M>{'(X_{M+t})_{t\\ge 0}'}</M> is <M>{'M(P, \\delta_i)'}</M>, completely independent of the past!
            </span>
          }
        />

        <ExampleBox title="4-State Absorbing Chain (Example 5.10)">
          <p>
            States <M>{'0, 1, 2, 3'}</M> with <M>{'0'}</M> and <M>{'3'}</M> absorbing, and <M>{'1 \\leftrightarrow 2'}</M> jumping left/right w.p. <M>{'1/2'}</M>. Solving for absorption in <M>{'A=\\{3\\}'}</M>: <M>{'h_3 = 1'}</M>, <M>{'h_2 = \\frac{1}{2}h_1 + \\frac{1}{2}h_3'}</M>, <M>{'h_1 = \\frac{1}{2}h_0 + \\frac{1}{2}h_2'}</M>. Notice <M>{'h_0'}</M> is unconstrained by the equations (<M>{'h_0 = 1\\cdot h_0'}</M>), so the <strong>minimality</strong> condition forces <M>{'h_0 = 0'}</M>, giving <M>{'h_1 = 1/3'}</M> and <M>{'h_2 = 2/3'}</M>!
          </p>
        </ExampleBox>

        <GamblersRuinLab />
      </section>

      {/* Section 5.5 */}
      <section>
        <SectionHeader
          id="sec-5-5"
          code="5.5"
          title="Recurrence, Transience & Random Walks on ℤ, ℤ², ℤ³"
          subtitle="Does a Markov chain return to its starting state infinitely often (recurrent) or drift away forever (transient)?"
          mastered={!!mastered['sec-5-5']}
          onToggleMastered={() => toggleMastered('sec-5-5')}
        />

        <FormulaCard
          title="Theorem 5.17 (Dichotomy), Corollary 5.18 & Lattice Walks"
          label="Pages 50–54"
          formulas={[
            {
              caption: 'Theorem 5.17 — Recurrence vs. Transience Dichotomy (return prob fᵢ = Pr[Tᵢ < ∞ | X₀ = i])',
              tex: 'i \\text{ is recurrent} \\iff f_i = 1 \\iff \\sum_{t=0}^{\\infty} p_{i,i}^{(t)} = \\infty; \\qquad i \\text{ is transient} \\iff f_i < 1 \\iff \\sum_{t=0}^{\\infty} p_{i,i}^{(t)} = \\frac{1}{1-f_i} < \\infty',
            },
            {
              caption: '5.5.1 Random Walk on ℤ (Stirling’s Formula n! ≈ √(2πn)(n/e)ⁿ)',
              tex: 'p_{0,0}^{(2t)} = \\binom{2t}{t} p^t (1-p)^t \\simeq \\frac{(4p(1-p))^t}{\\sqrt{\\pi t}} \\implies \\begin{cases} \\text{Recurrent} & p = 1/2 \\; (\\sum 1/\\sqrt{\\pi t} = \\infty) \\\\ \\text{Transient} & p \\neq 1/2 \\; (r=4p(1-p)<1) \\end{cases}',
            },
            {
              caption: '5.5.2 Symmetric Random Walk on ℤ³ (Transient!)',
              tex: 'p_{0,0}^{(6m)} \\le \\binom{6m}{3m}\\frac{1}{2^{6m}} \\binom{3m}{m\\;m\\;m}\\frac{1}{3^{3m}} \\simeq \\frac{1}{2\\pi\\sqrt{\\pi}} \\cdot \\frac{1}{m^{3/2}} \\implies \\sum_{t} p_{0,0}^{(2t)} < \\infty',
            },
          ]}
          note={
            <span>
              <strong>Corollary 5.18 (Exam Gold!):</strong> (i) Recurrence/transience is a <em>class property</em> (all states in a communicating class share it). (ii) Every recurrent class is closed. (iii) Every <strong>finite closed</strong> class is recurrent! (Only <em>infinite</em> closed classes like <M>{'\\Z^3'}</M> can be transient!)
            </span>
          }
        />

        <RandomWalkDimLab />
      </section>

      {/* Section 5.6 */}
      <section>
        <SectionHeader
          id="sec-5-6"
          code="5.6"
          title="Invariant Distributions, Periodicity & Convergence (Coupling Proof)"
          subtitle="When does a Markov chain settle down to a unique equilibrium π = π·P regardless of where it starts?"
          mastered={!!mastered['sec-5-6']}
          onToggleMastered={() => toggleMastered('sec-5-6')}
        />

        <FormulaCard
          title="Theorems 5.25, 5.29 & Corollary 5.31 (Ergodic Theorem)"
          label="Pages 54–59"
          formulas={[
            {
              caption: 'Invariant (Stationary) Distribution & Positive Recurrence (Theorem 5.25)',
              tex: '\\pi = \\pi \\cdot P, \\qquad \\sum_{i \\in S} \\pi_i = 1, \\qquad \\pi_i = \\frac{1}{s_i} \\;\\text{ where } s_i = \\E[T_i \\mid X_0 = i]',
            },
            {
              caption: 'Aperiodicity Criterion (Lemma 5.27) & Convergence Theorem (Theorem 5.29)',
              tex: 'i \\text{ aperiodic} \\iff \\gcd\\{t \\ge 1 : p_{i,i}^{(t)} > 0\\} = 1 \\iff p_{i,i}^{(m)} > 0 \\; \\forall m \\ge m_0',
            },
            {
              caption: 'Corollary 5.31 — Ergodic Theorem (Finite + Irreducible + Aperiodic ⇒ Ergodic!)',
              tex: '\\text{(i) Unique } \\pi = \\pi P, \\qquad \\text{(ii) } \\Pr[X_t = i] \\to \\pi_i \\text{ as } t \\to \\infty \\;(\\forall \\lambda), \\qquad \\text{(iii) } \\pi_i = 1/s_i',
            },
          ]}
        />

        <ExamTipBox title="How the 3-Step Coupling Proof (Theorem 5.29) Works">
          <p>
            Run <M>{'X_t \\sim M(P, \\lambda)'}</M> and an independent <M>{'Y_t \\sim M(P, \\pi)'}</M> simultaneously as a product chain <M>{'W_t = (X_t, Y_t)'}</M>. (1) Because <M>{'P'}</M> is irreducible &amp; aperiodic, <M>{'W_t'}</M> is irreducible and positive recurrent, so the coupling time <M>{'M = \\inf\\{t\\ge 1 : X_t = Y_t = b\\}'}</M> is finite w.p. 1. (2) By the Strong Markov Property at <M>{'M'}</M>, gluing <M>{'Z_t = X_t'}</M> for <M>{'t<M'}</M> and <M>{'Z_t = Y_t'}</M> for <M>{'t\\ge M'}</M> has the exact same law as <M>{'X'}</M>. (3) Therefore <M>{'|\\Pr[X_t=j] - \\pi_j| = |\\Pr[Z_t=j] - \\Pr[Y_t=j]| \\le \\Pr[t < M] \\to 0'}</M>!
          </p>
        </ExamTipBox>

        <CouplingLab />
      </section>

      {/* Section 5.7.1 */}
      <section>
        <SectionHeader
          id="sec-5-7-1"
          code="5.7.1"
          title="Application 1: Random Walk SAT (Schöning’s Algorithm)"
          subtitle="Beating 2ⁿ brute-force 3-SAT down to O(poly(n) · (4/3)ⁿ) using random walks + smart restarts!"
          mastered={!!mastered['sec-5-7-1']}
          onToggleMastered={() => toggleMastered('sec-5-7-1')}
        />

        <AlgorithmCard
          name="Modified Random Walk SAT (Algorithm 5.1 · Theorem 5.33)"
          badge="Monte Carlo · O(poly(n)·(4/3)ⁿ) for 3-SAT"
          plainExplanation="Start with a totally random guess for all n Boolean variables. While some clause is still false, pick one of its 3 literals at random and flip that variable—giving at least a 1/3 chance of moving closer to a real solution! Because you drift backwards on average (2/3 away vs 1/3 toward), don't wander forever: stop after just 3n flips and restart with a fresh random guess up to r = O(√n (4/3)ⁿ) times!"
          steps={[
            'Repeat up to r = (√n / c) · (2 − 2/k)ⁿ times:',
            '  Step 1: Pick a uniformly random initial assignment x ∈ {0, 1}ⁿ.',
            '  Step 2: Repeat up to m = 3n times (stopping immediately if x satisfies F):',
            '     (a) Choose an arbitrary unsatisfied clause C.',
            '     (b) Pick a literal ℓ ∈ C uniformly at random and flip its variable x(ℓ) ← 1 − x(ℓ).',
            'Step 3: If no satisfying assignment was found, return "unsatisfiable".',
          ]}
          guarantee={
            <span>
              Naive (<M>{'m=2^n'}</M>, no restarts): <M>{'O(\\mathrm{poly}(n)\\cdot 2^n)'}</M> (Thm 5.32). Modified (<M>{'m=3n'}</M> + restarts): <M>{'O(\\mathrm{poly}(n)\\cdot (4/3)^n)'}</M> for 3-SAT, <M>{'O(\\mathrm{poly}(n)\\cdot (2-2/k)^n)'}</M> for <M>{'k'}</M>-SAT (Thm 5.33)!
            </span>
          }
        />

        <FormulaCard
          title="Theorems 5.32 & 5.33 — Naive vs. Restarted Random Walk 3-SAT"
          label="Pages 60–63"
          formulas={[
            {
              caption: 'Naive Expected Hitting Time (Theorem 5.32, m = 2ⁿ without restarts)',
              tex: 't_i = \\frac{2}{3} t_{i-1} + \\frac{1}{3} t_{i+1} + 1 \\implies t_i = 2^{n+2} - 2^{i+2} - 3(n-i) = O(2^n)',
            },
            {
              caption: 'Single-Restart Success Probability q (Theorem 5.33, m = 3n with random start)',
              tex: 'q_i \\ge \\binom{3i}{i}\\left(\\frac{2}{3}\\right)^i \\left(\\frac{1}{3}\\right)^{2i} \\ge \\frac{c}{\\sqrt{i}}\\frac{1}{2^i} \\implies q \\ge \\sum_{i=0}^n \\binom{n}{i}\\frac{1}{2^n} q_i \\ge \\frac{c}{\\sqrt{n}} \\left(\\frac{3}{4}\\right)^n',
            },
            {
              caption: 'Expected Restarts 1/q & General k-SAT Table (Remark 5.34)',
              tex: '\\frac{1}{q} \\le \\frac{\\sqrt{n}}{c}\\left(\\frac{4}{3}\\right)^n \\quad (k=3: 1.33^n,\\; k=4: 1.5^n,\\; k=5: 1.6^n,\\; k\\text{-SAT}: (2-2/k)^n)',
            },
          ]}
        />

        <RandomWalkSatLab />
      </section>

      {/* Section 5.7.2 - 5.7.3 */}
      <section>
        <SectionHeader
          id="sec-5-7-2"
          code="5.7.2–5.7.3"
          title="Applications 2 & 3: Queueing Systems & Random Walks on Graphs"
          subtitle="Closed-form stationary distributions for finite queues and undirected graphs—including the famous Random Chessboard Knight!"
          mastered={!!mastered['sec-5-7-2']}
          onToggleMastered={() => toggleMastered('sec-5-7-2')}
        />

        <FormulaCard
          title="Queueing System (5.7.2) & Random Walks on Graphs (5.7.3)"
          label="Lemma 5.35, Theorem 5.36 & Example 5.37"
          formulas={[
            {
              caption: '5.7.2 Finite Queue (capacity n, arrival λ, departure μ, λ + μ ≤ 1)',
              tex: '\\pi_i = \\pi_0 \\left(\\frac{\\lambda}{\\mu}\\right)^i \\implies \\pi_j = \\frac{(\\lambda/\\mu)^j}{\\sum_{i=0}^n (\\lambda/\\mu)^i} \\quad (j = 0, \\dots, n)',
            },
            {
              caption: '5.7.3 Random Walk on Connected Undirected Graph G = (V, E) (p_{i,j} = 1/d(i))',
              tex: '\\text{Aperiodic} \\iff G \\text{ is NOT bipartite (Lemma 5.35)}; \\qquad \\pi_i = \\frac{d(i)}{2|E|}, \\qquad s_i = \\frac{1}{\\pi_i} = \\frac{2|E|}{d(i)}',
            },
          ]}
        />

        <ExampleBox title="Random Chessboard Knight (Example 5.37)">
          <p>
            A knight starts in one corner <M>{'i'}</M> (<M>{'d(i) = 2'}</M>) of an 8×8 chessboard and moves uniformly at random. Across all 64 squares: 4 corners have degree 2, 8 squares have degree 3, 20 have degree 4, 16 have degree 6, and 16 have degree 8. Thus <M>{'2|E| = 8 + 24 + 80 + 96 + 128 = 336'}</M>. By Theorem 5.36, the expected return time to the corner is instantly <M>{'s_{\\text{corner}} = 336 / 2 = \\mathbf{168}'}</M> moves—no need to solve 64 simultaneous equations!
          </p>
        </ExampleBox>

        <QueueLab />
        <ChessboardKnightLab />
      </section>
    </div>
  );
};
