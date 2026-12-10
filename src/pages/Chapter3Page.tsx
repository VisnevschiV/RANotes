import React from 'react';
import {
  SectionHeader,
  IntuitionBox,
  FormulaCard,
  ExampleBox,
  ExamTipBox,
} from '../components/TopicBlocks';
import { M } from '../components/Math';
import {
  MarkovChebyshevMechanismLab,
  MgfKnobLab,
  ThreeExponentialBoundsLab,
} from '../labs/BoundsMechanismLab';
import { BoundsShowdownLab } from '../labs/BoundsShowdownLab';
import { SamplingLab } from '../labs/SamplingLab';

interface PageProps {
  mastered: Record<string, boolean>;
  toggleMastered: (id: string) => void;
}

export const Chapter3Page: React.FC<PageProps> = ({ mastered, toggleMastered }) => {
  return (
    <div className="space-y-12">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-violet-200 mb-2">
          Chapter 3 · Pages 20–28
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Bounds on Probabilities
        </h1>
        <p className="mt-2 text-violet-100 max-w-2xl text-sm sm:text-base leading-relaxed">
          All five inequalities in this chapter are actually <strong>variations of ONE single idea</strong>: apply Markov&apos;s inequality to increasingly steep functions of <M>{'X'}</M> (<M>{'X \\to (X-\\mu)^2 \\to e^{sX}'}</M>). The more you know about <M>{'X'}</M>, the steeper the function you can use, and the faster the tail probability collapses!
        </p>
      </div>

      {/* BIG-PICTURE COMPARISON TABLE */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="px-5 py-3.5 bg-indigo-50/90 dark:bg-indigo-950/60 border-b border-indigo-200/70 dark:border-indigo-900">
          <h2 className="font-bold text-base text-slate-900 dark:text-white">
            The 5 Inequalities at a Glance — How They Differ &amp; When to Pick Each
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Climb from top (weakest assumptions, weakest bound) to bottom (strongest assumptions, exponentially tightest bounds).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-[13px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3">Inequality</th>
                <th className="p-3">How It Works (The Trick)</th>
                <th className="p-3">What You Must Know</th>
                <th className="p-3">Decay Rate</th>
                <th className="p-3">Used in Course For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-bold text-rose-600 dark:text-rose-400">1. Markov</td>
                <td className="p-3">Bounds step <M>{'\\mathbf{1}_{X\\ge t}'}</M> under linear ramp <M>{'X/t'}</M></td>
                <td className="p-3"><M>{'X \\ge 0'}</M> and <M>{'\\E[X]'}</M> only</td>
                <td className="p-3 font-mono">Linear <M>{'1/t'}</M></td>
                <td className="p-3 text-slate-500">Building block for all other bounds</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-600 dark:text-amber-400">2. Chebyshev</td>
                <td className="p-3">Applies Markov to the <strong>squared</strong> distance <M>{'(X-\\mu)^2'}</M></td>
                <td className="p-3"><M>{'\\E[X]'}</M> + <M>{'\\Var[X]'}</M> (needs only <em>pairwise</em> indep. for sums!)</td>
                <td className="p-3 font-mono">Quadratic <M>{'1/t^2'}</M></td>
                <td className="p-3 text-slate-500">Max-Cut (1.1), Coupon Collector (3.4.2), Quicksort (3.4.3)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-600 dark:text-emerald-400">3. Chernoff</td>
                <td className="p-3">Applies Markov to <M>{'e^{sX}'}</M>, factorizes MGF, minimizes <M>{'s'}</M></td>
                <td className="p-3">Sum of <strong>mutually independent 0/1</strong> indicators</td>
                <td className="p-3 font-mono">Exponential <M>{'e^{-\\mu\\delta^2/3}'}</M></td>
                <td className="p-3 text-slate-500">Coin flips (3.12), Balls Into Bins max load (3.4.1)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-violet-600 dark:text-violet-400">4. Bernstein</td>
                <td className="p-3">MGF trick keeping BOTH max range <M>{'M'}</M> <strong>and variance</strong></td>
                <td className="p-3">Independent <M>{'|X_i|\\le M'}</M>, <M>{'\\E[X_i]=0'}</M>, <strong>plus variance</strong> <M>{'\\sum\\E[X_i^2]'}</M></td>
                <td className="p-3 font-mono">Exponential (variance-aware!)</td>
                <td className="p-3 text-slate-500">Knapsack Cover &amp; Plant Location (4.5) where range is big but variance is small!</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-sky-600 dark:text-sky-400">5. Azuma-Hoeffding</td>
                <td className="p-3">MGF trick using worst-case variance <M>{'(b-a)^2/4'}</M></td>
                <td className="p-3">Independent <M>{'a \\le X_i \\le b'}</M> (<strong>no variance needed!</strong>)</td>
                <td className="p-3 font-mono">Exponential <M>{'e^{-nt^2/(b-a)^2}'}</M></td>
                <td className="p-3 text-slate-500">Sampling with Replacement (3.4.4), General ILP rounding (4.2)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3.1 - 3.2 */}
      <section>
        <SectionHeader
          id="sec-3-1"
          code="3.1–3.2"
          title="How Markov & Chebyshev Work"
          subtitle="From a linear budget seesaw (Markov) to punishing outliers quadratically (Chebyshev)."
          mastered={!!mastered['sec-3-1']}
          onToggleMastered={() => toggleMastered('sec-3-1')}
        />

        <IntuitionBox title="How Each One Works in Plain English">
          <p>
            <strong>Why expectation alone lies (Section 3.1):</strong> Consider <M>{'X_c'}</M> which equals <M>{'c'}</M> with probability <M>{'1/c'}</M> and <M>{'0'}</M> otherwise. Whether <M>{'c=1'}</M> (a constant 1) or <M>{'c=1000'}</M> (a wild lottery!), <M>{'\\E[X_c] = 1'}</M> is identical. We need tail bounds on <M>{'\\Pr[|X - \\E[X]| \\ge t]'}</M> to know whether <M>{'X'}</M> actually stays near its average.
          </p>
          <p>
            <strong>How Markov works (The &ldquo;Ramp &amp; Seesaw&rdquo; idea):</strong> Suppose every person in a room has non-negative height (<M>{'X \\ge 0'}</M>) and the average height is <M>{'1.7\\text{ m}'}</M>. Could more than half the room be taller than <M>{'3.4\\text{ m}'}</M>? Impossible—their heights alone would already drag the room average past <M>{'1.7\\text{ m}'}</M>! Mathematically, define the 0/1 step function <M>{'Y = 1'}</M> if <M>{'X \\ge t'}</M>, else <M>{'0'}</M>. Because <M>{'X \\ge 0'}</M>, the inequality <M>{'Y \\le X/t'}</M> holds at <em>every single point</em>. Taking <M>{'\\E[\\cdot]'}</M> of both sides gives Markov&apos;s inequality in one line!
          </p>
          <p>
            <strong>How Chebyshev works (The &ldquo;Squaring Trick&rdquo;):</strong> Markov is weak because <M>{'X/t'}</M> grows only linearly. What if we instead measure squared distance from the mean, <M>{'Z = (X - \\E[X])^2'}</M>? Notice two magical things: (1) <M>{'Z \\ge 0'}</M> automatically (even if <M>{'X'}</M> can be negative!), and (2) <M>{'\\E[Z] = \\Var[X]'}</M>! Now just plug <M>{'Z'}</M> and threshold <M>{'t^2'}</M> into Markov&apos;s inequality! Because squaring punishes far-away outliers quadratically, Chebyshev shrinks like <M>{'1/t^2'}</M> instead of <M>{'1/t'}</M>.
          </p>
        </IntuitionBox>

        <MarkovChebyshevMechanismLab />

        <FormulaCard
          title="Theorems 3.1 & 3.2 — Markov and Chebyshev"
          label="Pages 20–21"
          formulas={[
            {
              caption: 'Theorem 3.1 (Markov) — Requires X ≥ 0 and t > 0',
              tex: '\\Pr[X \\ge t] = \\E[Y] \\le \\E\\!\\left[\\frac{X}{t}\\right] = \\frac{\\E[X]}{t}',
            },
            {
              caption: 'Theorem 3.2 (Chebyshev) — Any RV X, any t > 0 (Markov applied to (X − E[X])² ≥ t²)',
              tex: '\\Pr\\bigl[|X - \\E[X]| \\ge t\\bigr] = \\Pr\\bigl[(X - \\E[X])^2 \\ge t^2\\bigr] \\le \\frac{\\Var[X]}{t^2}',
            },
          ]}
        />

        <ExampleBox title="n Fair Coin Flips — Pr[X ≥ 3n/4] (Examples 3.3 & 3.12)">
          <p>
            Let <M>{'X \\sim \\Bin(n, 1/2)'}</M> so <M>{'\\E[X] = n/2'}</M> and <M>{'\\Var[X] = n/4'}</M>. How likely is at least <M>{'3n/4'}</M> heads?
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Markov:</strong> <M>{'\\Pr[X \\ge 3n/4] \\le \\frac{n/2}{3n/4} = \\frac{2}{3}'}</M> — completely ignores <M>{'n'}</M>! (Same useless 67% whether <M>{'n=4'}</M> or <M>{'n=1{,}000{,}000'}</M>.)</li>
            <li><strong>Chebyshev:</strong> <M>{'\\Pr[|X - n/2| \\ge n/4] \\le \\frac{n/4}{(n/4)^2} = \\frac{4}{n}'}</M> — shrinks to 0 at rate <M>{'1/n'}</M> because <M>{'\\Var[X]'}</M> grows linearly while <M>{'t^2'}</M> grows quadratically!</li>
            <li><strong>Chernoff (Thm 3.9ii, <M>{'\\delta=1/2'}</M>):</strong> <M>{'\\Pr[X \\ge (1+1/2)\\frac{n}{2}] \\le e^{-(n/2)(1/2)^2/3} = e^{-n/24}'}</M> — shrinks <em>exponentially</em> fast! For <M>{'n=240'}</M>, Markov says ≤ 67%, Chebyshev says ≤ 1.67%, Chernoff says ≤ 0.0045%!</li>
          </ul>
        </ExampleBox>
      </section>

      {/* Section 3.3 */}
      <section>
        <SectionHeader
          id="sec-3-3"
          code="3.3"
          title="How MGF, Chernoff, Bernstein & Azuma-Hoeffding Work (And How They Differ!)"
          subtitle="Replacing the parabola (X−μ)² with a tunable exponential rocket e^{sX}—and understanding why we need three different exponential bounds."
          mastered={!!mastered['sec-3-3']}
          onToggleMastered={() => toggleMastered('sec-3-3')}
        />

        <IntuitionBox title="Step-by-Step: How the MGF Method Produces Exponential Bounds">
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong>Exponentiate &amp; Apply Markov:</strong> Instead of squaring <M>{'X'}</M>, raise <M>{'e'}</M> to the power <M>{'sX'}</M> (for a tunable knob <M>{'s \\ge 0'}</M>). Since <M>{'e^{sX} > 0'}</M> is strictly increasing, <M>{'\\Pr[X \\ge t] = \\Pr[e^{sX} \\ge e^{st}] \\le \\frac{\\E[e^{sX}]}{e^{st}} = \\frac{M_X(s)}{e^{st}}'}</M>.
            </li>
            <li>
              <strong>Factorize using Independence (Theorem 3.5):</strong> Why <M>{'e^{sX}'}</M> specifically instead of <M>{'X^{10}'}</M>? Because exponentials turn <em>sums into products</em>! When <M>{'X = X_1 + \\dots + X_n'}</M> is a sum of <strong>independent</strong> variables, <M>{'e^{s(X_1+\\dots+X_n)} = e^{sX_1}\\cdots e^{sX_n}'}</M>, so the giant joint expectation splits cleanly into <M>{'\\prod_{i=1}^n M_{X_i}(s)'}</M>!
            </li>
            <li>
              <strong>Bound each tiny <M>{'M_{X_i}(s)'}</M> &amp; Tune the knob <M>{'s'}</M>:</strong> For a single Bernoulli <M>{'X_i \\in \\{0, 1\\}'}</M>, <M>{'M_{X_i}(s) = 1 + p_i(e^s - 1) \\le e^{p_i(e^s - 1)}'}</M> (via <M>{'1+x \\le e^x'}</M>). Multiplying all <M>{'n'}</M> factors gives Lemma 3.8: <M>{'M_X(s) \\le e^{(e^s-1)\\E[X]}'}</M>. Finally, differentiate with respect to <M>{'s'}</M> to pick the bottom of the valley <M>{'s^* = \\ln(1+\\delta)'}</M> — that exact minimum IS <strong>Chernoff&apos;s Inequality</strong>!
            </li>
          </ol>
        </IntuitionBox>

        <MgfKnobLab />

        <FormulaCard
          title="MGF Method & Chernoff Bounds (Theorems 3.4 – 3.10 & Corollary 3.11)"
          label="Section 3.3.1 – 3.3.2"
          formulas={[
            {
              caption: 'MGF Definition, Factorization (Thm 3.5) & Exponential Markov (Thm 3.6)',
              tex: 'M_X(s) = \\E[e^{sX}], \\qquad M_{\\sum X_i}(s) = \\prod_{i=1}^n M_{X_i}(s), \\qquad \\Pr[X \\ge t] \\le \\min_{s \\ge 0} \\frac{M_X(s)}{e^{st}}',
            },
            {
              caption: 'Lemma 3.8 — MGF Bound for Independent 0/1 Indicators X = ∑ Xᵢ',
              tex: 'M_X(s) = \\prod_{i=1}^n \\bigl(1 + p_i(e^s - 1)\\bigr) \\le e^{(e^s - 1)\\E[X]}',
            },
            {
              caption: 'Theorem 3.9 — Chernoff Upper Tail (Exact ∀δ > 0, Simplified for 0 < δ ≤ 1)',
              tex: '\\Pr\\bigl[X \\ge (1+\\delta)\\E[X]\\bigr] \\le \\left(\\frac{e^\\delta}{(1+\\delta)^{1+\\delta}}\\right)^{\\E[X]} \\le e^{-\\E[X]\\delta^2 / 3}',
            },
            {
              caption: 'Theorem 3.10 — Chernoff Lower Tail & Corollary 3.11 Two-Sided (0 < δ < 1)',
              tex: '\\Pr\\bigl[X \\le (1-\\delta)\\E[X]\\bigr] \\le e^{-\\E[X]\\delta^2 / 2}, \\qquad \\Pr\\bigl[|X - \\E[X]| \\ge \\delta \\E[X]\\bigr] \\le 2 e^{-\\E[X]\\delta^2 / 3}',
            },
          ]}
        />

        {/* Deep Explanation of Chernoff vs Bernstein vs Azuma-Hoeffding */}
        <IntuitionBox title="Wait—Why Do We Have THREE Exponential Bounds (Chernoff vs. Bernstein vs. Azuma-Hoeffding)?">
          <p>
            All three come from the exact same MGF method (<M>{'\\min_s M_X(s)/e^{st}'}</M>), but they handle <strong>different kinds of summands <M>{'X_i'}</M></strong>:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Chernoff (0/1 Indicators Only):</strong> Assumes each <M>{'X_i \\in \\{0, 1\\}'}</M>. Because a Bernoulli&apos;s variance <M>{'p_i(1-p_i) \\le p_i'}</M> is automatically bounded by its mean, Chernoff gives a super-clean <em>multiplicative</em> bound <M>{'e^{-\\E[X]\\delta^2/3}'}</M> using ONLY <M>{'\\E[X]'}</M>! <em>Limitation:</em> breaks if <M>{'X_i'}</M> can take values like <M>{'7.5'}</M> or <M>{'-3'}</M>.
            </li>
            <li>
              <strong>Azuma-Hoeffding (Any Bounded Range <M>{'a \\le X_i \\le b'}</M>, Variance Ignored):</strong> Works for <em>any</em> independent variables trapped in an interval <M>{'[a, b]'}</M>, without ever needing to know their variance! It conservatively assumes every <M>{'X_i'}</M> has the worst possible variance <M>{'(b-a)^2/4'}</M>. <em>Limitation:</em> if <M>{'b-a'}</M> is huge (say <M>{'[0, 50]'}</M>) even though spikes rarely happen (tiny variance!), dividing by <M>{'(b-a)^2 = 2500'}</M> makes Azuma-Hoeffding way too loose!
            </li>
            <li>
              <strong>Bernstein (Any Bounded <M>{'|X_i| \\le M'}</M> AND Variance-Aware!):</strong> The best of both worlds! Its denominator <M>{'\\sum \\E[X_i^2] + M t / 3'}</M> has <strong>two terms</strong>:
              <br />
              • For small/moderate deviations <M>{'t'}</M>, the <strong>variance term</strong> <M>{'\\sum \\E[X_i^2]'}</M> dominates → Gaussian-like decay <M>{'e^{-t^2 / (2\\sigma^2)}'}</M>, completely unaffected by rare big <M>{'M'}</M>!
              <br />
              • For extreme deviations <M>{'t'}</M>, the <strong>range term</strong> <M>{'Mt/3'}</M> dominates → gentler exponential decay <M>{'e^{-3t/(2M)}'}</M>.
              <br />
              <em>That&apos;s why Chapter 4.5 (Plant Location) MUST use Bernstein:</em> items in <M>{'P - Q'}</M> have arbitrary utilities up to <M>{'\\delta'}</M>, yet small variance <M>{'\\Var[U(Q)] \\le \\delta \\cdot \\E[U(Q)]'}</M>!
            </li>
          </ul>
        </IntuitionBox>

        <ThreeExponentialBoundsLab />

        <FormulaCard
          title="Bernstein & Azuma-Hoeffding Formulas (Section 3.3.3)"
          label="Theorems 3.13 & 3.14"
          formulas={[
            {
              caption: 'Theorem 3.13 (Bernstein) — Independent Xᵢ with E[Xᵢ] = 0 and |Xᵢ| ≤ M, X = ∑ Xᵢ',
              tex: '\\Pr[X > t] \\le \\exp\\!\\left(-\\frac{t^2 / 2}{\\sum_{i=1}^n \\E[X_i^2] + M\\cdot t / 3}\\right)',
            },
            {
              caption: 'Theorem 3.14 (Azuma-Hoeffding) — Independent a ≤ Xᵢ ≤ b, Average X̄ = (1/n)∑ Xᵢ',
              tex: '\\Pr\\bigl[|\\bar{X} - \\E[\\bar{X}]| \\ge t\\bigr] \\le 2 \\exp\\!\\left(-\\frac{n \\cdot t^2}{(b - a)^2}\\right)',
            },
          ]}
          note={
            <span>
              <strong>Tip on <M>{'\\E[X_i] = 0'}</M> in Bernstein:</strong> If your original variables <M>{'Y_i'}</M> don&apos;t have mean 0, just center them by defining <M>{'X_i = Y_i - \\E[Y_i]'}</M>! Then <M>{'\\E[X_i] = 0'}</M>, <M>{'\\E[X_i^2] = \\Var[Y_i]'}</M>, and <M>{'\\sum X_i = Y - \\E[Y]'}</M>.
            </span>
          }
        />

        <BoundsShowdownLab />
      </section>

      {/* Section 3.4.1 - 3.4.3 */}
      <section>
        <SectionHeader
          id="sec-3-4-1"
          code="3.4.1–3.4.3"
          title="Applications: Why Each Problem Picks a Different Inequality!"
          subtitle="Watch the choice-of-inequality logic in action on Balls/Bins (Chernoff), Coupon Collector (Chebyshev), and Quicksort (Chebyshev)."
          mastered={!!mastered['sec-3-4-1']}
          onToggleMastered={() => toggleMastered('sec-3-4-1')}
        />

        <IntuitionBox title="How Each Proof Works — And WHY It Chose That Specific Bound">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>3.4.1 Balls Into Bins → Uses Chernoff + Union Bound:</strong> For a fixed bin <M>{'j'}</M>, its load is <M>{'X_j = \\sum_{i=1}^m X_{i,j}'}</M>, a sum of <em>mutually independent 0/1 indicators</em> (different balls are independent!). So <strong>Chernoff</strong> applies directly to give <M>{'\\Pr[X_j \\ge t] \\le (n+m)^{-c}'}</M>. To bound the <em>maximum</em> load across all bins (even though different bins ARE dependent!), we apply the <strong>Union Bound</strong> (which never needs independence!) to sum the failure probabilities!
            </li>
            <li>
              <strong>3.4.2 Coupon Collector → Uses Chebyshev:</strong> The phase lengths <M>{'X_i \\sim \\Geo((n-i+1)/n)'}</M> are independent, <em>NOT 0/1 indicators</em> and <em>unbounded</em> (so neither Chernoff nor Hoeffding directly applies!). Instead, compute <M>{'\\Var[X] = \\sum \\Var[X_i] \\le \\sum_{i=1}^n (n/i)^2 \\le n^2 \\pi^2/6'}</M> (Basel sum!) and plug into <strong>Chebyshev</strong>!
            </li>
            <li>
              <strong>3.4.3 Quicksort → Uses Chebyshev:</strong> Here <M>{'X = \\sum_{i<j} X_{i,j}'}</M> IS a sum of 0/1 indicators, <em>but they are NOT mutually independent</em> (e.g., comparing <M>{'(1,2)'}</M> and <M>{'(2,3)'}</M> both depend on pivot choices!). So Chernoff cannot be applied directly. Instead, expand <M>{'\\Var[X] = \\E[X^2] - \\E[X]^2'}</M>, bound the correlated pairs <M>{'\\E[X_{i,j}X_{i,k}] \\le \\frac{2}{j-i+1}'}</M> to prove <M>{'\\Var[X] \\le 4n^2 H_n'}</M>, and apply <strong>Chebyshev</strong>!
            </li>
          </ul>
        </IntuitionBox>

        <FormulaCard
          title="3.4.1 Balls Into Bins — Single Bin & Max Load (Theorems 3.15 & 3.16)"
          label="Chernoff + Union Bound"
          formulas={[
            {
              caption: 'Theorem 3.15 — Fixed bin j load (for √(3c·(n/m)·ln n) ≤ 1)',
              tex: '\\Pr\\!\\left[X_j \\ge \\frac{m}{n} + \\sqrt{3c \\cdot \\frac{m}{n}\\ln n}\\right] \\le n^{-c}',
            },
            {
              caption: 'Theorem 3.16 — Maximum bin load X = max_j X_j (Union Bound over bins)',
              tex: '\\Pr\\!\\left[X > \\frac{m}{n} + \\sqrt{3c \\cdot \\frac{m}{n}\\ln(n+m)}\\right] \\le (n+m)^{-c+1}, \\qquad \\E[X] \\le \\frac{m}{n} + \\sqrt{6 \\cdot \\frac{m}{n}\\ln(n+m)} + 1',
            },
          ]}
        />

        <FormulaCard
          title="3.4.2 Coupon Collector & 3.4.3 Quicksort — Sharp Concentration via Chebyshev"
          label="Theorems 3.17 & 3.18"
          formulas={[
            {
              caption: 'Theorem 3.17 (Coupon Collector) — Using Var[X] = ∑ Var[Xᵢ] ≤ n² · π²/6',
              tex: '\\Pr\\bigl[X \\ge c \\cdot \\E[X]\\bigr] \\le \\frac{\\pi^2 / 6}{(c-1)^2 H_n^2} \\qquad (\\forall c > 1)',
            },
            {
              caption: 'Theorem 3.18 (Randomized Quicksort) — Using Var[X] ≤ 4n² Hₙ',
              tex: '\\Pr\\bigl[X \\ge c \\cdot \\E[X]\\bigr] \\le \\frac{1}{(c-1)^2 H_n} + o(H_n^{-1}) \\qquad (\\forall c > 1)',
            },
          ]}
        />

        <ExampleBox title="Quick Numeric Check for Coupon Collector & Quicksort">
          <p>
            For <M>{'n = 1000'}</M> (<M>{'H_{1000} \\approx 7.49'}</M>): the chance Coupon Collector takes more than twice its expected draws (<M>{'c=2'}</M>) is at most <M>{'\\frac{\\pi^2/6}{1^2 \\cdot 7.49^2} \\approx 2.9\\%'}</M>. For Quicksort, taking more than <M>{'c=3'}</M> times its expected comparisons has probability at most <M>{'\\frac{1}{4 \\cdot 7.49} \\approx 3.3\\%'}</M>.
          </p>
        </ExampleBox>
      </section>

      {/* Section 3.4.4 */}
      <section>
        <SectionHeader
          id="sec-3-4-4"
          code="3.4.4"
          title="Sampling with Replacement"
          subtitle="Estimating an unknown sum of m numbers in [a, b] using only O(ln(m) / ε²) random samples via Azuma-Hoeffding!"
          mastered={!!mastered['sec-3-4-4']}
          onToggleMastered={() => toggleMastered('sec-3-4-4')}
        />

        <IntuitionBox>
          <p>
            Suppose you want the sum <M>{'u = \\sum_{j=1}^m u_j'}</M> of a massive database of <M>{'m'}</M> unknown numbers bounded in <M>{'[a, b]'}</M>. Because you don&apos;t know the numbers (nor their variance!) and they aren&apos;t 0/1, <strong>Azuma-Hoeffding</strong> is the exact tool needed: draw <M>{'n'}</M> items uniformly with replacement, average them (<M>{'\\bar{X} = X/n'}</M>), and scale by <M>{'m'}</M>. Even though <M>{'m'}</M> can be billions, <M>{'n = \\Theta((b-a)^2 \\ln m / \\varepsilon^2)'}</M> samples nail <M>{'u'}</M> within <M>{'\\pm \\varepsilon m'}</M> with probability <M>{'\\ge 1 - 2m^{-c}'}</M>!
          </p>
        </IntuitionBox>

        <FormulaCard
          title="Theorem 3.19 — Sum Estimation via Azuma-Hoeffding"
          label="Page 28"
          formulas={[
            {
              caption: 'Unbiased Estimator & Required Sample Size',
              tex: '\\E\\!\\left[\\frac{m}{n} X\\right] = u, \\qquad n = \\left\\lceil \\frac{c \\cdot (b-a)^2 \\ln m}{\\varepsilon^2} \\right\\rceil',
            },
            {
              caption: 'High-Probability Additive Guarantee',
              tex: '\\Pr\\!\\left[\\frac{m}{n} X \\in [u - \\varepsilon m,\\; u + \\varepsilon m]\\right] \\ge 1 - 2 m^{-c}',
            },
          ]}
        />

        <ExamTipBox title="Exam Decision Cheat-Rule for Chapter 3">
          <p>
            Ask yourself 3 quick questions: <strong>(1) Are the summands mutually independent?</strong> If NO (or unbounded geometric) → use <strong>Chebyshev</strong> (or Markov if no variance). <strong>(2) Are they 0/1 indicators?</strong> If YES → use <strong>Chernoff</strong>. <strong>(3) Are they general bounded RVs?</strong> If you only know <M>{'[a, b]'}</M> → <strong>Azuma-Hoeffding</strong>; if range <M>{'M'}</M> is big but <em>variance is small</em> → <strong>Bernstein</strong>!
          </p>
        </ExamTipBox>

        <SamplingLab />
      </section>
    </div>
  );
};
