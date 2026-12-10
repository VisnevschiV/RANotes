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
import { SetCoverLab } from '../labs/SetCoverLab';
import { MaxSatLab } from '../labs/MaxSatLab';
import { DerandomizationLab } from '../labs/DerandomizationLab';
import { PlantLocationLab } from '../labs/PlantLocationLab';

interface PageProps {
  mastered: Record<string, boolean>;
  toggleMastered: (id: string) => void;
}

export const Chapter4Page: React.FC<PageProps> = ({ mastered, toggleMastered }) => {
  return (
    <div className="space-y-12">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white p-6 sm:p-8 shadow-md">
        <div className="text-xs font-mono uppercase tracking-widest text-emerald-200 mb-2">
          Chapter 4 · Pages 29–43
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Randomized Rounding
        </h1>
        <p className="mt-2 text-emerald-100 max-w-2xl text-sm sm:text-base leading-relaxed">
          How to approximate NP-hard Integer Linear Programs in polynomial time: relax 0/1 decisions into continuous fractions <M>{'[0, 1]'}</M>, solve the LP optimally, and interpret each fraction as the probability of rounding to 1!
        </p>
      </div>

      {/* Section 4.1 - 4.2 */}
      <section>
        <SectionHeader
          id="sec-4-1"
          code="4.1–4.2"
          title="ILPs, LP Relaxation & General Randomized Rounding"
          subtitle="Why LP optima lower-bound minimization ILPs and how treating z_j ∈ [0,1] as coin-flip probabilities preserves expected objective value."
          mastered={!!mastered['sec-4-1']}
          onToggleMastered={() => toggleMastered('sec-4-1')}
        />

        <IntuitionBox title="The 3-Step Randomized Rounding Blueprint">
          <ol className="list-decimal pl-5 space-y-1">
            <li><strong>Formulate as an ILP</strong> with binary variables <M>{'x_j \\in \\{0, 1\\}'}</M> (NP-hard to solve directly).</li>
            <li><strong>Relax to an LP</strong> by replacing <M>{'x_j \\in \\{0, 1\\}'}</M> with <M>{'x_j \\in [0, 1]'}</M>. Solve in polynomial time to get fractional optimum <M>{'z^*'}</M>. For minimization, <M>{'\\mathrm{val}(z^*) \\le \\mathrm{val}(x^*) = \\OPT'}</M>.</li>
            <li><strong>Round randomly:</strong> Set <M>{'X_j = 1'}</M> independently with probability <M>{'z_j^*'}</M>. By linearity, <M>{'\\E[\\mathrm{val}(X)] = \\mathrm{val}(z^*)'}</M>—so the <em>only</em> challenge left is guaranteeing feasibility!</li>
          </ol>
        </IntuitionBox>

        <FormulaCard
          title="ILP Relaxation & Theorem 4.1 (General Rounding Infeasibility)"
          label="Pages 29–30"
          formulas={[
            {
              caption: 'Approximation via LP Relaxation (Minimization)',
              tex: '\\mathrm{val}(x) \\le c \\cdot \\mathrm{val}(z^*) \\le c \\cdot \\mathrm{val}(x^*) = c \\cdot \\OPT(I)',
            },
            {
              caption: 'Expected Cost of Basic Randomized Rounding (Xⱼ = 1 w.p. z*ⱼ)',
              tex: '\\E[\\ALG(I)] = \\sum_{j=1}^n c_j \\E[X_j] = \\sum_{j=1}^n c_j z_j^* = \\mathrm{val}(z^*)',
            },
            {
              caption: 'Theorem 4.1 — General System Ax = b with A ∈ [−α, α]^{n×n} (via Azuma-Hoeffding)',
              tex: 'Ax - b \\in \\bigl[-c\\sqrt{n\\log n},\\; c\\sqrt{n\\log n}\\bigr]^n \\quad \\text{with high probability}',
            },
          ]}
        />
      </section>

      {/* Section 4.3 */}
      <section>
        <SectionHeader
          id="sec-4-3"
          code="4.3"
          title="Minimum Set Cover"
          subtitle="Covering an n-element universe at minimum cost with an O(ln n)-approximation via repeated randomized rounding."
          mastered={!!mastered['sec-4-3']}
          onToggleMastered={() => toggleMastered('sec-4-3')}
        />

        <AlgorithmCard
          name="Randomized Rounding Set Cover (Algorithm 4.1)"
          badge="Expected 2⌈ln n⌉-Approx · Feasible w.h.p."
          plainExplanation="Solve the relaxed LP so every set S gets a fraction z_S between 0 and 1. Flip a biased coin (prob z_S) for each set to add it to your cover. One round might leave a few elements uncovered, so simply repeat the whole coin-flipping pass 2⌈ln n⌉ times and take the union of all picked sets!"
          steps={[
            'Set x = 0 and solve the LP relaxation: min ∑ c(S)x_S subject to ∑_{S: e∈S} x_S ≥ 1 (∀e∈U), x_S ≥ 0. Call optimum z.',
            'Repeat 2⌈ln n⌉ times: for each set S ∈ 𝒮, set x_S = 1 with probability z_S (leave x_S unchanged otherwise).',
            'Return x.',
          ]}
          guarantee={
            <span>
              <M>{'\\E[\\mathrm{val}(x)] \\le 2\\lceil \\ln n \\rceil \\cdot \\OPT'}</M> and feasible with probability <M>{'\\ge 1 - 1/n'}</M> (Theorem 4.3).
            </span>
          }
        />

        <FormulaCard
          title="Theorem 4.3 — Proof Steps for Set Cover"
          label="Pages 31–32"
          formulas={[
            {
              caption: 'Probability element u is covered in ONE round (minimized when z₁ = … = zₖ = 1/k)',
              tex: '\\Pr[u \\text{ covered in 1 round}] = 1 - \\prod_{i=1}^k (1 - z_i) \\ge 1 - \\left(1 - \\frac{1}{k}\\right)^k \\ge 1 - \\frac{1}{e}',
            },
            {
              caption: 'Failure probability after 2⌈ln n⌉ independent rounds + Union Bound over n elements',
              tex: '\\Pr[u \\text{ uncovered}] \\le \\left(\\frac{1}{e}\\right)^{2\\lceil \\ln n \\rceil} \\le \\frac{1}{n^2} \\implies \\Pr[\\exists u \\text{ uncovered}] \\le n \\cdot \\frac{1}{n^2} = \\frac{1}{n}',
            },
            {
              caption: 'Expected Cost Bound',
              tex: '\\E[\\mathrm{val}(x)] \\le 2\\lceil \\ln n \\rceil \\cdot \\mathrm{val}(z) \\le 2\\lceil \\ln n \\rceil \\cdot \\mathrm{val}(x^*)',
            },
          ]}
        />

        <ExampleBox title="Minimum Set Cover Instance (Example 4.2)">
          <p>
            Universe <M>{'U = \\{1, 2, 3\\}'}</M>, sets <M>{'S_1 = \\{1,2\\}'}</M> (<M>{'c=10'}</M>), <M>{'S_2 = \\{2,3\\}'}</M> (<M>{'c=50'}</M>), <M>{'S_3 = \\{1,2,3\\}'}</M> (<M>{'c=100'}</M>). The five feasible covers include <M>{'\\{S_1, S_2\\}'}</M> (cost 60) and <M>{'\\{S_3\\}'}</M> (cost 100); optimum is <M>{'\\{S_1, S_2\\}'}</M> with cost <strong>60</strong>.
          </p>
        </ExampleBox>

        <SetCoverLab />
      </section>

      {/* Section 4.4 */}
      <section>
        <SectionHeader
          id="sec-4-4"
          code="4.4"
          title="Maximum Satisfiability (MAX-SAT) & Derandomization"
          subtitle="Combining a coin-flip algorithm (1/2-approx) with LP rounding (1−1/e-approx) to reach 3/4—then removing ALL randomness!"
          mastered={!!mastered['sec-4-4']}
          onToggleMastered={() => toggleMastered('sec-4-4')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <AlgorithmCard
            name="Randomized Large"
            badge="1/2-Approx (Thm 4.5)"
            plainExplanation="Ignore the formula completely and flip a fair 50/50 coin for every Boolean variable! Big clauses have many chances to get at least one true literal."
            steps={[
              'For each variable xᵢ, set Xᵢ = 1 w.p. 1/2, else 0.',
              'Return X = (X₁, …, Xₙ).',
            ]}
            guarantee={<span><M>{'\\E[Z_C] = \\alpha_k = 1 - 2^{-k} \\ge 1/2'}</M></span>}
          />
          <AlgorithmCard
            name="Randomized Small"
            badge="(1−1/e)-Approx (Thm 4.7)"
            plainExplanation="Solve the MAX-SAT LP relaxation to get fractional truth values xᵢ ∈ [0, 1], then set each variable Xᵢ = 1 with probability xᵢ. Excels on 1-literal and 2-literal clauses!"
            steps={[
              'Solve LP relaxation (x, z) of Problem 4.3.',
              'For each variable xᵢ, set Xᵢ = 1 independently w.p. xᵢ.',
              'Return X = (X₁, …, Xₙ).',
            ]}
            guarantee={<span><M>{'\\E[Z_C] \\ge \\beta_k z_C'}</M>, <M>{'\\beta_k = 1-(1-1/k)^k > 1-1/e'}</M></span>}
          />
          <AlgorithmCard
            name="Randomized Combine"
            badge="3/4-Approx (Thm 4.9)"
            plainExplanation="Flip ONE fair coin to decide whether to run Randomized Large or Randomized Small! Because Large is weak on small clauses while Small is weak on large clauses, their weaknesses cancel out completely."
            steps={[
              'With probability 1/2 run Randomized Large.',
              'Otherwise run Randomized Small.',
            ]}
            guarantee={<span><M>{'\\E[Z_C] \\ge \\frac{\\alpha_k+\\beta_k}{2} z_C \\ge \\frac{3}{4} z_C'}</M></span>}
          />
        </div>

        <FormulaCard
          title="MAX-SAT LP Relaxation & The 3/4 Proof (Lemmas 4.4, 4.6, 4.8)"
          label="Pages 33–36"
          formulas={[
            {
              caption: 'Problem 4.3 — MAX-SAT ILP / LP Constraint for every clause C ∈ 𝒞',
              tex: '\\max \\sum_{C \\in \\mathcal{C}} w_C z_C \\quad \\text{s.t.} \\quad \\sum_{i \\in S_C^+} x_i + \\sum_{i \\in S_C^-} (1 - x_i) \\ge z_C, \\quad x_i, z_C \\in [0, 1]',
            },
            {
              caption: 'Lemma 4.6 — Randomized Small Proof (AM-GM Inequality + Concavity of g(t) = 1 − (1−t/k)ᵏ)',
              tex: '\\Pr[Z_C = 1] = 1 - \\prod_{i=1}^k (1 - x_i) \\ge 1 - \\left(1 - \\frac{z_C}{k}\\right)^k \\ge \\left(1 - \\left(1 - \\frac{1}{k}\\right)^k\\right) z_C = \\beta_k z_C',
            },
            {
              caption: 'Lemma 4.8 — Combining Both Algorithms',
              tex: '\\E[Z_C] = \\frac{1}{2}\\E[Z_C \\mid B=0] + \\frac{1}{2}\\E[Z_C \\mid B=1] \\ge \\frac{z_C}{2}(\\alpha_k + \\beta_k) \\ge \\frac{3}{4} z_C \\quad (\\forall k \\in \\N)',
            },
          ]}
        />

        <MaxSatLab />

        {/* Section 4.4.2 Derandomization */}
        <AlgorithmCard
          name="Method of Conditional Expectation (Derandomization · Sec 4.4.2)"
          badge="Deterministic 3/4-Approx · Poly-Time"
          plainExplanation="Fix the variables x₁, x₂, …, xₙ one by one without flipping any coins. At each variable, compute the expected satisfied weight if you set it to 0 vs. if you set it to 1 (assuming remaining variables are still random). Since the average of two numbers can't be larger than both, just greedily pick whichever choice gives the higher conditional expectation!"
          steps={[
            'Start at root of binary decision tree T(F) with no variables fixed.',
            'For i = 1 to n: compute E[val(Z) | X₁=a₁,…,Xᵢ₋₁=aᵢ₋₁, Xᵢ=0] and E[val(Z) | …, Xᵢ=1] in poly-time (Lemma 4.11).',
            'Set aᵢ to whichever of {0, 1} achieves the larger conditional expectation.',
            'Return the deterministic truth assignment (a₁, …, aₙ).',
          ]}
          guarantee={
            <span>
              Deterministic weight <M>{'\\mathrm{val}(a) \\ge \\E[\\mathrm{val}(Z)]'}</M> (Theorem 4.12). Run on both Large &amp; Small and take the better output for deterministic 3/4-approx!
            </span>
          }
        />

        <FormulaCard
          title="Theorem 4.12 — Why the Greedy Path Never Drops"
          label="Law of Total Expectation"
          formulas={[
            {
              caption: 'Weighted Average Identity at Tree Level i',
              tex: '\\E[\\mathrm{val}(Z) \\mid \\mathbf{a}_{\\le i}] = \\E[\\mathrm{val}(Z) \\mid \\mathbf{a}_{\\le i}, X_{i+1}=0]\\Pr[X_{i+1}=0] + \\E[\\mathrm{val}(Z) \\mid \\mathbf{a}_{\\le i}, X_{i+1}=1]\\Pr[X_{i+1}=1]',
            },
            {
              caption: 'Implication: At least one child is ≥ parent!',
              tex: '\\max_{b \\in \\{0,1\\}} \\E[\\mathrm{val}(Z) \\mid \\mathbf{a}_{\\le i}, X_{i+1}=b] \\ge \\E[\\mathrm{val}(Z) \\mid \\mathbf{a}_{\\le i}] \\ge \\dots \\ge \\E[\\mathrm{val}(Z)]',
            },
          ]}
        />

        <ExampleBox title="Simplification in Example 4.10">
          <p>
            For <M>{'F = (x_1 \\lor x_2) \\land (\\bar{x}_1 \\lor x_3) \\land (x_1 \\lor \\bar{x}_4)'}</M>: setting <M>{'x_1 = 0'}</M> automatically satisfies clause 2 and leaves <M>{'F_0 = (x_2) \\land (\\bar{x}_4)'}</M>, while setting <M>{'x_1 = 1'}</M> satisfies clauses 1 &amp; 3 immediately and leaves <M>{'F_1 = (x_3)'}</M>. Under fair coins, <M>{'\\E[\\text{root}] = 3 \\cdot \\frac{3}{4} = 2.25'}</M>, <M>{'\\E[x_1=0] = 1 + 0.5 + 0.5 = 2.0'}</M>, and <M>{'\\E[x_1=1] = 2 + 0.5 = 2.5'}</M> — so we deterministically choose <M>{'x_1 = 1'}</M>!
          </p>
        </ExampleBox>

        <DerandomizationLab />
      </section>

      {/* Section 4.5 */}
      <section>
        <SectionHeader
          id="sec-4-5"
          code="4.5"
          title="Plant Location & Knapsack Cover"
          subtitle="An expected (4+ε)·ln(n)-approximation using Knapsack Cover valid inequalities + Ellipsoid c-relaxed solutions + Bernstein's inequality!"
          mastered={!!mastered['sec-4-5']}
          onToggleMastered={() => toggleMastered('sec-4-5')}
        />

        <IntuitionBox title="Two Key Ingredients Behind Plant Location (Pages 38–43)">
          <p>
            In <strong>Plant Location</strong>, we have <M>{'m'}</M> potential plants (opening cost <M>{'c_i'}</M>) and <M>{'n'}</M> customers (demand <M>{'d_j'}</M>). Serving customer <M>{'j'}</M> from plant <M>{'i'}</M> gives utility <M>{'u_{i,j}'}</M> at service cost <M>{'s_{i,j}'}</M> (requires <M>{'x_i \\ge y_{i,j}'}</M>).
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Ingredient I (Knapsack Cover Inequalities):</strong> Naive LP relaxation has an <em>unbounded</em> integrality gap! For any subset <M>{'Q \\subseteq P'}</M>, capping utilities by the residual demand <M>{'u_i(Q) = \\min\\{u_i, d(Q)\\}'}</M> shrinks the integrality gap to 2. Using the <strong>Ellipsoid algorithm</strong>, we only need a <strong>c-relaxed solution</strong> satisfying (4.10) for the specific set <M>{'Q = \\{i : \\bar{x}_i \\ge c\\}'}</M>.</li>
            <li><strong>Ingredient II (Bernstein&apos;s Inequality + Shared Threshold <M>{'C_i'}</M>):</strong> Items in <M>{'Q'}</M> (large fractional value <M>{'\\ge c'}</M>) are rounded to 1 <strong>deterministically</strong>; small items in <M>{'P - Q'}</M> are rounded randomly via <M>{'C_i \\sim \\Uni(0, c)'}</M>, which bounds their variance tightly so Bernstein guarantees feasibility! In the general case (<code>RoundPL</code>), using <strong>ONE shared</strong> <M>{'C_i'}</M> per plant across all <M>{'n'}</M> customers keeps <M>{'\\E[X_i] \\le \\bar{x}_i / c'}</M>!</li>
          </ul>
        </IntuitionBox>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AlgorithmCard
            name="RoundKC(c) — Knapsack Cover (Alg 4.2)"
            badge="Single Customer (n = 1) · Thm 4.13"
            plainExplanation="Compute a c-relaxed LP solution x̄ with Ellipsoid. Pick a random cutoff Cᵢ uniformly in (0, c) for each item: any item with x̄ᵢ ≥ c is automatically picked (probability 1), and smaller items are picked with probability x̄ᵢ/c—magnifying every item's probability by 1/c to safely cover the demand!"
            steps={[
              'Find a c-relaxed solution x̄ ∈ [0,1]ᵐ using Ellipsoid (separation checks Q = {i : x̄ᵢ ≥ c}).',
              'For i = 1,…,m: draw Cᵢ ~ Uni(0, c) independently. Set Xᵢ = 1 if x̄ᵢ ≥ Cᵢ, else 0.',
              'Return X = (X₁, …, Xₘ).',
            ]}
            guarantee={
              <span>
                Expected <M>{'1/c'}</M>-approx; feasible w.p. <M>{'\\ge 1 - 2\\exp(-(1-c)^2 / (4c))'}</M> (Lemma 4.14).
              </span>
            }
          />
          <AlgorithmCard
            name="RoundPL(c) — Plant Location (Alg 4.3)"
            badge="General n Customers · Thm 4.16 & Cor 4.17"
            plainExplanation="Solve the strengthened LP to get (x̄, ȳ). Draw JUST ONE random threshold Cᵢ ~ Uni(0, c) for each plant i, and use that same threshold for every customer j to decide whether plant i serves customer j. Then build plant i if it ends up serving at least one customer!"
            steps={[
              'Find c-relaxed solution (x̄, ȳ) for (4.12)–(4.16) via Ellipsoid.',
              'For each plant i = 1,…,m: draw ONE Cᵢ ~ Uni(0, c).',
              'For all i, j: set Yᵢ,ⱼ = 1 if ȳᵢ,ⱼ ≥ Cᵢ, else 0.',
              'For each plant i: set Xᵢ = max_{j=1,…,n} Yᵢ,ⱼ. Return (X, Y).',
            ]}
            guarantee={
              <span>
                Feasible w.p. <M>{'\\ge 1 - 2n\\exp(-(1-c)^2/(4c))'}</M>. Choosing <M>{'c = \\frac{1}{(4+\\varepsilon)\\ln n}'}</M> yields expected <M>{'(4+\\varepsilon)\\ln n'}</M>-approx w.h.p.!
              </span>
            }
          />
        </div>

        <FormulaCard
          title="Knapsack Cover Inequalities & Bernstein Feasibility Proof"
          label="Equations (4.9)–(4.16), Lemma 4.14 & Theorem 4.16"
          formulas={[
            {
              caption: 'Residual Demand & Residual Utility (for Q ⊆ P)',
              tex: 'd(Q) = d - \\sum_{i \\in Q} u_i, \\qquad u_i(Q) = \\min\\{u_i,\\; d(Q)\\}, \\qquad \\sum_{i \\in P - Q} u_i(Q) x_i \\ge d(Q)',
            },
            {
              caption: 'Why One Shared Cᵢ per Plant Works in RoundPL(c)',
              tex: '\\E[X_i] = \\Pr[\\max_j \\bar{y}_{i,j} \\ge C_i] = \\min\\!\\left(1,\\; \\frac{\\bar{y}_{i,\\max}}{c}\\right) \\le \\frac{\\bar{y}_{i,\\max}}{c} \\le \\frac{\\bar{x}_i}{c}',
            },
            {
              caption: 'Feasibility via Bernstein (Lemma 4.14) + Union Bound over n Customers (Thm 4.16)',
              tex: '\\Pr[\\text{feasible}] \\ge 1 - 2n \\exp\\!\\left(-\\frac{(1 - c)^2}{4c}\\right), \\qquad \\E[\\mathrm{cost}(X, Y)] \\le \\frac{1}{c} \\cdot \\mathrm{cost}(x^*, y^*)',
            },
          ]}
        />

        <ExamTipBox title="Classic Exam Question on RoundPL">
          <p>
            <strong>Why do we draw ONE <M>{'C_i'}</M> per plant instead of an independent <M>{'C_{i,j}'}</M> for every plant-customer pair?</strong> If each <M>{'C_{i,j}'}</M> were independent, then <M>{'X_i = \\max_j Y_{i,j}'}</M> would have probability up to <M>{'\\sum_j \\bar{y}_{i,j}/c \\approx n \\cdot \\bar{x}_i / c'}</M>—blowing up plant construction costs by a factor of <M>{'n'}</M>! Sharing one <M>{'C_i'}</M> per plant makes <M>{'Y_{i,1}, \\dots, Y_{i,n}'}</M> positively correlated across customers (fine, because we only need independence across <em>plants</em> <M>{'i'}</M> for each fixed customer <M>{'j'}</M>!), while keeping <M>{'\\Pr[X_i = 1] = \\Pr[\\max_j \\bar{y}_{i,j} \\ge C_i] \\le \\bar{x}_i / c'}</M>!
          </p>
        </ExamTipBox>

        <PlantLocationLab />
      </section>
    </div>
  );
};
