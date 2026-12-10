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
import { BallsBinsLab } from '../labs/BallsBinsLab';
import { CouponCollectorLab } from '../labs/CouponCollectorLab';
import { QuicksortLab } from '../labs/QuicksortLab';

interface PageProps {
  mastered: Record<string, boolean>;
  toggleMastered: (id: string) => void;
}

export const Chapter2Page: React.FC<PageProps> = ({ mastered, toggleMastered }) => {
  return (
    <div className="space-y-12">
      <div className="rounded-3xl bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-sky-200 mb-2">
          Chapter 2 · Pages 14–19
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Linearity of Expectation
        </h1>
        <p className="mt-2 text-sky-100 max-w-2xl text-sm sm:text-base leading-relaxed">
          The single most versatile trick in randomized algorithms: split a complicated global quantity into a sum of simple local indicator variables—even when they depend heavily on each other!
        </p>
      </div>

      {/* Section 2.1 */}
      <section>
        <SectionHeader
          id="sec-2-1"
          code="2.1"
          title="Basics of Linearity of Expectation"
          subtitle="Why local indicator arguments beat global probability distributions every time."
          mastered={!!mastered['sec-2-1']}
          onToggleMastered={() => toggleMastered('sec-2-1')}
        />

        <IntuitionBox>
          <p>
            Computing <M>{'\\E[X]'}</M> directly from the global distribution <M>{'\\sum x \\Pr[X=x]'}</M> can be a nightmare. Instead, express <M>{'X = \\sum_{i=1}^n X_i'}</M> using 0/1 indicator variables where <M>{'\\E[X_i] = \\Pr[X_i = 1]'}</M>. Because expectation is linear for <strong>ANY</strong> random variables (independent or wildly dependent!), you just sum the tiny local probabilities.
          </p>
        </IntuitionBox>

        <FormulaCard
          title="Theorem 2.2 — Linearity of Expectation"
          label="Finite & Countably Infinite"
          formulas={[
            {
              caption: 'Finite Sum (always holds — no independence required)',
              tex: '\\E\\!\\left[\\sum_{i=1}^n X_i\\right] = \\sum_{i=1}^n \\E[X_i]',
            },
            {
              caption: 'Countably Infinite Sum (holds if ∑ E[|Xᵢ|] converges)',
              tex: '\\E\\!\\left[\\sum_{i=1}^{\\infty} X_i\\right] = \\sum_{i=1}^{\\infty} \\E[X_i]',
            },
          ]}
        />

        <ExampleBox title="Sum of Two Fair Dice (Examples 2.1 & 2.3)">
          <p>
            <strong>Hard way (global):</strong> Compute all 11 probabilities <M>{'2\\cdot\\frac{1}{36} + 3\\cdot\\frac{2}{36} + \\dots + 12\\cdot\\frac{1}{36} = 7'}</M>.
          </p>
          <p>
            <strong>Easy way (linearity):</strong> <M>{'\\E[X_1 + X_2] = \\E[X_1] + \\E[X_2] = \\frac{7}{2} + \\frac{7}{2} = 7'}</M>. Works identically even if the two dice were glued together!
          </p>
        </ExampleBox>
      </section>

      {/* Section 2.2.1 */}
      <section>
        <SectionHeader
          id="sec-2-2-1"
          code="2.2.1"
          title="Balls Into Bins"
          subtitle="Throwing m balls independently and uniformly into n bins — modeling hashing and load balancing."
          mastered={!!mastered['sec-2-2-1']}
          onToggleMastered={() => toggleMastered('sec-2-2-1')}
        />

        <FormulaCard
          title="Theorems 2.4 & 2.5 — Load per Bin & Empty Bins"
          label="Balls Into Bins"
          formulas={[
            {
              caption: 'Theorem 2.4 — Expected balls in any fixed bin j',
              tex: 'X_j = \\sum_{i=1}^m X_{i,j}, \\qquad \\E[X_j] = \\sum_{i=1}^m \\frac{1}{n} = \\frac{m}{n}',
            },
            {
              caption: 'Theorem 2.5 — Expected number of empty bins X',
              tex: '\\E[X] = n \\cdot \\left(1 - \\frac{1}{n}\\right)^m \\simeq n \\cdot e^{-m/n}',
            },
          ]}
          note={
            <span>
              <strong>Proof idea for Theorem 2.5:</strong> Let <M>{'X_{i,j} = 1'}</M> if ball <M>{'i'}</M> misses bin <M>{'j'}</M> (prob <M>{'1-1/n'}</M>). Bin <M>{'j'}</M> is empty iff <M>{'X_j = \\prod_{i=1}^m X_{i,j} = 1'}</M>. Since different balls are independent, <M>{'\\E[X_j] = (1-1/n)^m'}</M>. Then linearity sums over all <M>{'n'}</M> bins—even though the <M>{'X_j'}</M> across bins are <em>dependent</em>!
            </span>
          }
        />

        <ExampleBox title="The m = n Paradox (Page 16)">
          <p>
            Throw <M>{'m = n'}</M> balls into <M>{'n'}</M> bins (say <M>{'n = 100'}</M>). On average each bin has <M>{'m/n = 1'}</M> ball, yet <M>{'\\E[\\text{empty bins}] = 100(1 - 1/100)^{100} \\approx 100/e \\approx 36.8'}</M> bins stay completely empty! Why no contradiction? Because another ~26.4 bins get <M>{'\\ge 2'}</M> balls to compensate.
          </p>
        </ExampleBox>

        <BallsBinsLab />
      </section>

      {/* Section 2.2.2 */}
      <section>
        <SectionHeader
          id="sec-2-2-2"
          code="2.2.2"
          title="Coupon Collector"
          subtitle="How many random draws until every single one of n coupon types has been seen at least once?"
          mastered={!!mastered['sec-2-2-2']}
          onToggleMastered={() => toggleMastered('sec-2-2-2')}
        />

        <IntuitionBox>
          <p>
            Split the process into <M>{'n'}</M> <strong>phases</strong> <M>{'P_1, \\dots, P_n'}</M>. In phase <M>{'P_i'}</M>, you already own <M>{'i-1'}</M> distinct coupons, so <M>{'n - (i-1)'}</M> coupons are still missing. Each new draw succeeds with probability <M>{'p_i = \\frac{n - i + 1}{n}'}</M>. Thus the phase length <M>{'X_i'}</M> is a <strong>Geometric</strong> random variable with <M>{'\\E[X_i] = 1/p_i = \\frac{n}{n-i+1}'}</M>!
          </p>
        </IntuitionBox>

        <FormulaCard
          title="Theorem 2.7 — Coupon Collector Expected Draws"
          label="Geometric Phases + Harmonic Number"
          formulas={[
            {
              caption: 'Phase i waiting time',
              tex: 'X_i \\sim \\Geo\\!\\left(\\frac{n-i+1}{n}\\right), \\qquad \\E[X_i] = \\frac{n}{n-i+1}',
            },
            {
              caption: 'Total Expected Draws',
              tex: '\\E[X] = \\sum_{i=1}^n \\E[X_i] = \\sum_{i=1}^n \\frac{n}{n-i+1} = n \\cdot H_n, \\qquad H_n = \\sum_{i=1}^n \\frac{1}{i}',
            },
            {
              caption: 'Harmonic Number Bounds',
              tex: '\\ln n \\le H_n \\le \\ln n + 1 \\implies \\E[X] = \\Theta(n \\log n)',
            },
          ]}
        />

        <ExampleBox title="German Chocolate Bar Football Stickers (Example 2.6)">
          <p>
            Suppose a chocolate brand hides <M>{'n = 11'}</M> equiprobable football players. Then <M>{'H_{11} = 1 + \\frac{1}{2} + \\dots + \\frac{1}{11} \\approx 3.02'}</M>, so you expect to buy <M>{'11 \\times 3.02 \\approx 33.2'}</M> bars. Notice the <em>very last</em> missing player alone costs <M>{'\\E[X_{11}] = 11'}</M> bars—one third of the entire effort!
          </p>
        </ExampleBox>

        <CouponCollectorLab />
      </section>

      {/* Section 2.2.3 */}
      <section>
        <SectionHeader
          id="sec-2-2-3"
          code="2.2.3"
          title="Randomized Quicksort"
          subtitle="Turning an O(n²) worst-case sorting algorithm into a strict Las Vegas O(n log n) champion."
          mastered={!!mastered['sec-2-2-3']}
          onToggleMastered={() => toggleMastered('sec-2-2-3')}
        />

        <AlgorithmCard
          name="Randomized Quicksort (Algorithm 2.1)"
          badge="Strict Las Vegas · O(n log n) Expected"
          plainExplanation="Pick a random element from the list as your 'pivot', toss everything smaller to the left pile and everything bigger to the right pile, then recursively sort both piles. Because the pivot is chosen randomly, no adversarial input (like an already-sorted array!) can force bad splits."
          steps={[
            'If sequence length n = 0, return empty sequence.',
            'Choose pivot p uniformly at random from x and remove p from x. Create empty lists x\' and x\'\'.',
            'For every remaining element xᵢ: if xᵢ < p append to x\', else append to x\'\'.',
            'Return (Quicksort(x\'), p, Quicksort(x\'\')).',
          ]}
          guarantee={
            <span>
              Always returns the exact sorted array; expected comparisons <M>{'\\E[X] = 2(n+1)H_n - 4n = O(n\\log n)'}</M>.
            </span>
          }
        />

        <FormulaCard
          title="Theorem 2.9 — Expected Comparisons of Randomized Quicksort"
          label="Pairwise Comparison Indicator Trick"
          formulas={[
            {
              caption: 'When are rank-i and rank-j elements (i < j) compared?',
              tex: 'X_{i,j} = 1 \\iff i \\text{ or } j \\text{ is the FIRST pivot chosen from } \\{i, i+1, \\dots, j\\}',
            },
            {
              caption: 'Comparison Probability',
              tex: '\\Pr[X_{i,j} = 1] = \\frac{2}{j - i + 1}',
            },
            {
              caption: 'Exact Expected Total Comparisons',
              tex: '\\E[X] = \\sum_{i=1}^{n-1} \\sum_{j=i+1}^{n} \\frac{2}{j - i + 1} = \\sum_{k=2}^{n} (n + 1 - k)\\frac{2}{k} = 2(n+1)H_n - 4n',
            },
          ]}
        />

        <ExampleBox title="Why Deterministic First-Element Quicksort Fails (Observation 2.8)">
          <p>
            On the already-sorted array <M>{'x = (1, 2, \\dots, n)'}</M>, always choosing <M>{'p = x_1'}</M> produces an empty left partition and an <M>{'(n-1)'}</M>-element right partition at every step, requiring <M>{'(n-1)+(n-2)+\\dots+1 = n(n-1)/2'}</M> comparisons. For <M>{'n = 10'}</M>, deterministic takes <strong>45</strong> comparisons, whereas Randomized Quicksort expects only <M>{'2(11)H_{10} - 40 \\approx 24.4'}</M> comparisons!
          </p>
        </ExampleBox>

        <ExamTipBox title="Exam Proof Favorite: Why Pr[Xᵢ,ⱼ = 1] = 2 / (j−i+1)">
          <p>
            Consider the set <M>{'S = \\{i, i+1, \\dots, j\\}'}</M> of size <M>{'j-i+1'}</M>. Any pivot outside <M>{'S'}</M> keeps all of <M>{'S'}</M> together in the same subproblem. The <em>first</em> pivot picked inside <M>{'S'}</M> decides everything: if it is <M>{'i'}</M> or <M>{'j'}</M> (2 choices), they get compared; if it is strictly between <M>{'i'}</M> and <M>{'j'}</M>, they get separated into different subproblems and will NEVER be compared! Since every element in <M>{'S'}</M> is equally likely to be picked first, the probability is <M>{'2/(j-i+1)'}</M>.
          </p>
        </ExamTipBox>

        <QuicksortLab />
      </section>
    </div>
  );
};
