export type PageId =
  | 'overview'
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ch5'
  | 'appendix'
  | 'algorithms'
  | 'formulas'
  | 'quiz';

export interface TopicAnchor {
  id: string;
  code: string;
  title: string;
  page: PageId;
  keywords: string[];
}

export interface ChapterMeta {
  id: PageId;
  shortLabel: string;
  title: string;
  description: string;
  color: string;
  topics: TopicAnchor[];
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    shortLabel: 'Ch 1',
    title: 'Introduction & Foundations',
    description: 'Simple-Max-Cut, probability refresher, computation trees, Las Vegas vs. Monte Carlo amplification, and combinatorial optimization.',
    color: 'indigo',
    topics: [
      { id: 'sec-1-1', code: '1.1', title: 'Maximum Cut', page: 'ch1', keywords: ['max cut', 'simple-max-cut', 'indicator', 'variance', 'chebyshev'] },
      { id: 'sec-1-2', code: '1.2', title: 'Basic Probability Theory', page: 'ch1', keywords: ['probability space', 'union bound', 'bayes', 'independence', 'expectation', 'variance'] },
      { id: 'sec-1-3', code: '1.3', title: 'Randomized Algorithms (LV & MC)', page: 'ch1', keywords: ['computation tree', 'las vegas', 'monte carlo', 'amplification', 'bounded error', 'strict'] },
      { id: 'sec-1-4', code: '1.4', title: 'Combinatorial Optimization', page: 'ch1', keywords: ['cop', 'approximation ratio', 'opt', 'np-hard', 'polynomial time'] },
    ],
  },
  {
    id: 'ch2',
    shortLabel: 'Ch 2',
    title: 'Linearity of Expectation',
    description: 'Breaking complex global counts into local indicator variables—even when variables are dependent.',
    color: 'sky',
    topics: [
      { id: 'sec-2-1', code: '2.1', title: 'Basics of Linearity', page: 'ch2', keywords: ['linearity of expectation', 'dice', 'indicator', 'countable'] },
      { id: 'sec-2-2-1', code: '2.2.1', title: 'Balls Into Bins', page: 'ch2', keywords: ['balls', 'bins', 'empty bins', 'm/n', 'n/e'] },
      { id: 'sec-2-2-2', code: '2.2.2', title: 'Coupon Collector', page: 'ch2', keywords: ['coupon', 'harmonic', 'geometric', 'phases', 'football'] },
      { id: 'sec-2-2-3', code: '2.2.3', title: 'Randomized Quicksort', page: 'ch2', keywords: ['quicksort', 'pivot', 'comparisons', '2(n+1)Hn-4n', 'las vegas'] },
    ],
  },
  {
    id: 'ch3',
    shortLabel: 'Ch 3',
    title: 'Bounds on Probabilities',
    description: 'Tail inequalities: Markov, Chebyshev, Moment-Generating Functions, Chernoff, Bernstein, and Azuma-Hoeffding with 4 major applications.',
    color: 'violet',
    topics: [
      { id: 'sec-3-1', code: '3.1–3.2', title: 'Markov & Chebyshev', page: 'ch3', keywords: ['markov', 'chebyshev', 'variance', 'coin flips', 'Xc'] },
      { id: 'sec-3-3', code: '3.3', title: 'MGF, Chernoff, Bernstein & Azuma-Hoeffding', page: 'ch3', keywords: ['mgf', 'moment generating', 'chernoff', 'upper tail', 'lower tail', 'bernstein', 'azuma', 'hoeffding'] },
      { id: 'sec-3-4-1', code: '3.4.1–3.4.3', title: 'Concentration: Balls/Bins, Coupons & Quicksort', page: 'ch3', keywords: ['max load', 'union bound', 'pi^2/6', 'quicksort variance'] },
      { id: 'sec-3-4-4', code: '3.4.4', title: 'Sampling with Replacement', page: 'ch3', keywords: ['sampling', 'estimator', 'azuma-hoeffding', 'sum estimation'] },
    ],
  },
  {
    id: 'ch4',
    shortLabel: 'Ch 4',
    title: 'Randomized Rounding',
    description: 'Relaxing NP-hard ILPs to LPs, rounding fractional optima into probabilities, derandomization, and Knapsack Cover inequalities.',
    color: 'emerald',
    topics: [
      { id: 'sec-4-1', code: '4.1–4.2', title: 'ILPs & LP Relaxation Basics', page: 'ch4', keywords: ['ilp', 'lp relaxation', 'fractional', 'rounding', 'infeasibility'] },
      { id: 'sec-4-3', code: '4.3', title: 'Minimum Set Cover', page: 'ch4', keywords: ['set cover', '2 ln n', '1-1/e', 'union bound'] },
      { id: 'sec-4-4', code: '4.4', title: 'MAX-SAT (3/4-Approx) & Derandomization', page: 'ch4', keywords: ['max-sat', 'large', 'small', 'combine', '3/4', 'conditional expectation', 'derandomization', 'tree'] },
      { id: 'sec-4-5', code: '4.5', title: 'Plant Location & Knapsack Cover', page: 'ch4', keywords: ['plant location', 'knapsack cover', 'roundkc', 'roundpl', 'ellipsoid', 'integrality gap', 'bernstein'] },
    ],
  },
  {
    id: 'ch5',
    shortLabel: 'Ch 5',
    title: 'Markov Chains',
    description: 'Memoryless processes, class structure, hitting times, recurrence vs. transience, stationary distributions, coupling convergence, and SAT/Queue/Graph walks.',
    color: 'amber',
    topics: [
      { id: 'sec-5-1', code: '5.1–5.2', title: 'Basics & Class Structure', page: 'ch5', keywords: ['markov chain', 'transition matrix', 'communicating', 'closed', 'absorbing', 'irreducible', 'parity'] },
      { id: 'sec-5-3', code: '5.3–5.4', title: 'Hitting Times, Gambler’s Ruin & Stopping Times', page: 'ch5', keywords: ['hitting time', 'absorption', 'gambler', 'stopping time', 'strong markov'] },
      { id: 'sec-5-5', code: '5.5', title: 'Recurrence, Transience & Walks on Z, Z², Z³', page: 'ch5', keywords: ['recurrent', 'transient', 'polya', 'stirling', 'random walk', 'z3'] },
      { id: 'sec-5-6', code: '5.6', title: 'Invariant Distributions, Periodicity & Convergence', page: 'ch5', keywords: ['stationary', 'invariant', 'periodic', 'aperiodic', 'ergodic', 'coupling', '1/si'] },
      { id: 'sec-5-7-1', code: '5.7.1', title: 'Random Walk SAT (Schöning)', page: 'ch5', keywords: ['sat', '3-sat', '4/3', 'random walk sat', 'restarts'] },
      { id: 'sec-5-7-2', code: '5.7.2–5.7.3', title: 'Queueing System & Random Walks on Graphs', page: 'ch5', keywords: ['queue', 'arrival', 'departure', 'graph walk', 'bipartite', 'knight', 'chessboard', '168'] },
    ],
  },
  {
    id: 'appendix',
    shortLabel: 'App A',
    title: 'Probability & Distributions Refresher',
    description: 'Compact lookup for axioms, Bernoulli, Binomial, Geometric, and Discrete Uniform distributions.',
    color: 'rose',
    topics: [
      { id: 'sec-a-1', code: 'A.1–A.2', title: 'Axioms & Elementary Bounds', page: 'appendix', keywords: ['axioms', 'markov', 'chebyshev', 'bayes'] },
      { id: 'sec-a-3', code: 'A.3', title: 'Important Distributions Lab', page: 'appendix', keywords: ['bernoulli', 'binomial', 'geometric', 'uniform'] },
    ],
  },
];

export const ALL_TOPICS: TopicAnchor[] = CHAPTERS.flatMap((c) => c.topics);
