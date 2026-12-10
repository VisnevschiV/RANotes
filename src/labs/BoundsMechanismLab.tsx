import React, { useState, useMemo } from 'react';
import { Sparkles, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

// =========================================================================
// LAB A: HOW MARKOV & CHEBYSHEV WORK (Proof Visualizer + Seesaw + Squaring)
// =========================================================================
export const MarkovChebyshevMechanismLab: React.FC = () => {
  const [mean, setMean] = useState<number>(2);
  const [t, setT] = useState<number>(5);
  const [tab, setTab] = useState<'markov-proof' | 'chebyshev-square'>('markov-proof');

  // For Markov proof: Y = 1_{X >= t} <= X / t
  const markovBound = Math.min(1, mean / t);
  const maxX = 10;

  // For Chebyshev squaring: suppose X has mean=5, sigma=1.5, threshold dev d
  const [dev, setDev] = useState<number>(3);
  const sigma = 1.5;
  const variance = sigma * sigma;
  const chebBound = Math.min(1, variance / (dev * dev));
  const markovSame = Math.min(1, 5 / (5 + dev));

  return (
    <InteractiveLabShell
      title="How Markov & Chebyshev Actually Work (Visual Proof)"
      subtitle="See the exact geometry behind the 3-line Markov proof (Y ≤ X/t) and why squaring turns Markov into Chebyshev!"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setTab('markov-proof')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
            tab === 'markov-proof'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          1. Markov’s Ramp Trick (Y ≤ X/t) &amp; Seesaw
        </button>
        <button
          onClick={() => setTab('chebyshev-square')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
            tab === 'chebyshev-square'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}
        >
          2. Chebyshev’s Squaring Trick ((X − μ)² ≥ t²)
        </button>
      </div>

      {tab === 'markov-proof' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Mean E[X]</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">E[X] = {mean.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={4.5}
                step={0.5}
                value={mean}
                onChange={(e) => setMean(parseFloat(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Threshold t</span>
                <span className="font-mono text-rose-600 dark:text-rose-400">t = {t.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={Math.max(mean + 0.5, 1.5)}
                max={9.5}
                step={0.5}
                value={Math.max(t, mean + 0.5)}
                onChange={(e) => setT(parseFloat(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Visual 1: Proof Y <= X/t */}
            <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                Proof of Theorem 3.1: Why <M>{'Y = \\mathbf{1}_{X \\ge t} \\le X/t'}</M> Everywhere!
              </div>
              <svg viewBox="0 0 340 185" className="w-full h-auto">
                {/* Axes */}
                <line x1={38} y1={150} x2={320} y2={150} stroke="#94a3b8" strokeWidth={1.3} />
                <line x1={38} y1={15} x2={38} y2={150} stroke="#94a3b8" strokeWidth={1.3} />
                {/* y = 1 reference line */}
                <line x1={38} y1={75} x2={320} y2={75} stroke="#e2e8f0" strokeDasharray="3 3" />
                <text x={32} y={78} textAnchor="end" fontSize="9.5" fill="#64748b">1</text>
                <text x={32} y={153} textAnchor="end" fontSize="9.5" fill="#64748b">0</text>

                {/* Ramp line y = x / t */}
                {(() => {
                  const tx = 38 + (t / maxX) * 270;
                  const endY = Math.max(15, 150 - (maxX / t) * 75);
                  const endX = 38 + ((t * (150 - endY)) / 75 / maxX) * 270;
                  return (
                    <>
                      <line
                        x1={38}
                        y1={150}
                        x2={Math.min(315, endX)}
                        y2={endY}
                        stroke="#6366f1"
                        strokeWidth={2.6}
                      />
                      <text x={Math.min(285, tx + 22)} y={Math.max(28, 75 - 18)} fontSize="10" fill="#4f46e5" fontWeight="700">
                        y = X / t
                      </text>
                      {/* Step function Y = 1_{X >= t} */}
                      <line x1={38} y1={149} x2={tx} y2={149} stroke="#f43f5e" strokeWidth={3} />
                      <line x1={tx} y1={75} x2={315} y2={75} stroke="#f43f5e" strokeWidth={3} />
                      <line x1={tx} y1={75} x2={tx} y2={150} stroke="#f43f5e" strokeDasharray="3 3" strokeWidth={1.4} />
                      <circle cx={tx} cy={75} r={4.5} fill="#f43f5e" />
                      <text x={tx} y={166} textAnchor="middle" fontSize="10" fill="#f43f5e" fontWeight="700">
                        t = {t.toFixed(1)}
                      </text>
                      <text x={245} y={68} fontSize="10" fill="#f43f5e" fontWeight="700">
                        Y = 1 (if X ≥ t)
                      </text>
                    </>
                  );
                })()}
                <text x={180} y={180} textAnchor="middle" fontSize="9.5" fill="#64748b">
                  Values of X ≥ 0 (Notice the red step NEVER goes above the blue ramp!)
                </text>
              </svg>
              <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                Because the red step function <M>{'Y'}</M> lies <strong>below</strong> the blue ramp <M>{'X/t'}</M> for every <M>{'X \\ge 0'}</M>, taking expectations of both sides immediately gives <M>{'\\Pr[X \\ge t] = \\E[Y] \\le \\E[X/t] = \\E[X]/t'}</M>! (If <M>{'X'}</M> could be negative, the ramp would drop below 0 and break!)
              </p>
            </div>

            {/* Visual 2: Worst-case Seesaw */}
            <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                Why Markov Is Tight: The Worst-Case &ldquo;Seesaw&rdquo; Distribution
              </div>
              <svg viewBox="0 0 340 165" className="w-full h-auto">
                {/* Plank */}
                <line x1={38} y1={115} x2={308} y2={115} stroke="#475569" strokeWidth={4} strokeLinecap="round" />
                {/* Fulcrum at E[X] */}
                {(() => {
                  const fx = 38 + (mean / maxX) * 270;
                  const tx = 38 + (t / maxX) * 270;
                  const h0 = (1 - markovBound) * 75;
                  const ht = markovBound * 75;
                  return (
                    <>
                      <polygon points={`${fx},117 ${fx - 12},140 ${fx + 12},140`} fill="#6366f1" />
                      <text x={fx} y={154} textAnchor="middle" fontSize="9.5" fill="#4f46e5" fontWeight="700">
                        Fulcrum E[X]={mean.toFixed(1)}
                      </text>
                      {/* Weight at 0 */}
                      <rect x={28} y={113 - h0} width={22} height={h0} rx={3} fill="#94a3b8" />
                      <text x={39} y={108 - h0} textAnchor="middle" fontSize="9.5" fill="#475569" fontWeight="700">
                        {((1 - markovBound) * 100).toFixed(0)}%
                      </text>
                      <text x={39} y={132} textAnchor="middle" fontSize="9" fill="#64748b">x=0</text>
                      {/* Weight at t */}
                      <rect x={tx - 11} y={113 - ht} width={22} height={ht} rx={3} fill="#f43f5e" />
                      <text x={tx} y={108 - ht} textAnchor="middle" fontSize="9.5" fill="#f43f5e" fontWeight="700">
                        {(markovBound * 100).toFixed(0)}%
                      </text>
                      <text x={tx} y={132} textAnchor="middle" fontSize="9" fill="#f43f5e">t={t.toFixed(1)}</text>
                    </>
                  );
                })()}
              </svg>
              <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs">
                <strong>Balance equation:</strong> To maximize mass at <M>{`t = ${t.toFixed(1)}`}</M> while keeping the seesaw balanced at <M>{`\\E[X] = ${mean.toFixed(1)}`}</M>, put all remaining mass at <M>{'0'}</M>. Max possible mass at <M>{'t'}</M> is <M>{`\\frac{${mean.toFixed(1)}}{${t.toFixed(1)}} = ${(markovBound * 100).toFixed(1)}\\%`}</M>!
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
            <div className="flex justify-between font-semibold mb-1">
              <span>Distance from mean (t = |X − μ|, with μ = 5, σ = 1.5, Var = 2.25)</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">
                t = {dev.toFixed(1)} → Squared threshold t² = {(dev * dev).toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={1.6}
              max={6}
              step={0.2}
              value={dev}
              onChange={(e) => setDev(parseFloat(e.target.value))}
              className="w-full accent-amber-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                Chebyshev = Markov Applied to the Parabola <M>{'Y = (X - \\mu)^2'}</M>
              </div>
              <svg viewBox="0 0 340 185" className="w-full h-auto">
                <line x1={25} y1={155} x2={315} y2={155} stroke="#94a3b8" strokeWidth={1.2} />
                <line x1={170} y1={20} x2={170} y2={155} stroke="#cbd5e1" strokeDasharray="3 3" />
                <text x={170} y={170} textAnchor="middle" fontSize="9.5" fill="#64748b">μ = 5</text>

                {/* Parabola (x - mu)^2 / t^2 */}
                <polyline
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  points={Array.from({ length: 61 }, (_, idx) => {
                    const dx = -6 + idx * 0.2;
                    const px = 170 + (dx / 6) * 135;
                    const val = (dx * dx) / (dev * dev);
                    const py = Math.max(18, 155 - val * 65);
                    return `${px},${py}`;
                  }).join(' ')}
                />
                {/* Indicator 1_{|X - mu| >= dev} */}
                {(() => {
                  const leftX = 170 - (dev / 6) * 135;
                  const rightX = 170 + (dev / 6) * 135;
                  return (
                    <>
                      <line x1={35} y1={90} x2={leftX} y2={90} stroke="#f43f5e" strokeWidth={3} />
                      <line x1={leftX} y1={154} x2={rightX} y2={154} stroke="#f43f5e" strokeWidth={3} />
                      <line x1={rightX} y1={90} x2={305} y2={90} stroke="#f43f5e" strokeWidth={3} />
                      <circle cx={leftX} cy={90} r={4} fill="#f43f5e" />
                      <circle cx={rightX} cy={90} r={4} fill="#f43f5e" />
                      <text x={leftX} y={170} textAnchor="middle" fontSize="9" fill="#f43f5e" fontWeight="700">μ−t</text>
                      <text x={rightX} y={170} textAnchor="middle" fontSize="9" fill="#f43f5e" fontWeight="700">μ+t</text>
                    </>
                  );
                })()}
                <text x={245} y={32} fontSize="9.5" fill="#d97706" fontWeight="700">
                  Parabola (X−μ)²/t²
                </text>
              </svg>
            </div>

            <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-center space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1.5">
                <div className="font-bold text-amber-900 dark:text-amber-200">Why Squaring Crushes Outliers:</div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  The orange parabola <M>{'(X-\\mu)^2/t^2'}</M> stays non-negative everywhere AND sits above the red two-sided tail indicator <M>{'\\mathbf{1}_{|X-\\mu|\\ge t}'}</M>. Taking expectations gives <M>{'\\frac{\\E[(X-\\mu)^2]}{t^2} = \\frac{\\Var[X]}{t^2}'}</M>!
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
                  <div className="text-[10px] text-rose-600">Markov on X ≥ μ+t</div>
                  <div className="text-lg font-bold text-rose-700 dark:text-rose-300">
                    {(markovSame * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
                  <div className="text-[10px] text-amber-700">Chebyshev Var/t²</div>
                  <div className="text-lg font-bold text-amber-700 dark:text-amber-300">
                    {(chebBound * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Doubling <M>{'t'}</M> only halves Markov&apos;s bound, but <strong>quarters</strong> Chebyshev&apos;s bound!
              </p>
            </div>
          </div>
        </div>
      )}
    </InteractiveLabShell>
  );
};

// =========================================================================
// LAB B: HOW THE MGF KNOB 's' CREATES CHERNOFF (Interactive Optimizer!)
// =========================================================================
export const MgfKnobLab: React.FC = () => {
  const n = 40;
  const mu = 20; // 40 fair coin flips -> E[X] = 20
  const [delta, setDelta] = useState<number>(0.4); // t = (1+delta)*mu
  const [s, setS] = useState<number>(0.34);

  const t = (1 + delta) * mu;
  const sOpt = Math.log(1 + delta);

  // Upper bound from Lemma 3.8: exp((e^s - 1)*mu) / exp(s*t)
  const evalBound = (sv: number) => {
    const exponent = (Math.exp(sv) - 1) * mu - sv * t;
    return Math.min(1.2, Math.exp(exponent));
  };

  const currBound = evalBound(s);
  const optBound = evalBound(sOpt);

  const curvePts = useMemo(() => {
    const pts: { sv: number; val: number }[] = [];
    for (let i = 0; i <= 80; i++) {
      const sv = (i / 80) * 1.2;
      pts.push({ sv, val: evalBound(sv) });
    }
    return pts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [delta]);

  const toX = (sv: number) => 42 + (sv / 1.2) * 285;
  const toY = (v: number) => 165 - Math.min(1.15, v) * 125;

  return (
    <InteractiveLabShell
      title="How MGF & Chernoff Work: Tuning the Exponential Knob s (Section 3.3.1–3.3.2)"
      subtitle={`Apply Markov to e^{sX} for n = ${n} fair flips (μ = ${mu}, t = ${t.toFixed(0)}). Drag s to slide down the valley to the Chernoff optimum s* = ln(1+δ)!`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
        <div>
          <div className="flex justify-between font-semibold mb-1">
            <span>Free Parameter s (Exponent Steepness)</span>
            <span className="font-mono text-violet-600 dark:text-violet-400">
              s = {s.toFixed(3)} (optimal s* = {sOpt.toFixed(3)})
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1.15}
            step={0.01}
            value={s}
            onChange={(e) => setS(parseFloat(e.target.value))}
            className="w-full accent-violet-600"
          />
        </div>
        <div>
          <div className="flex justify-between font-semibold mb-1">
            <span>Target Deviation δ (t = (1+δ)μ)</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              δ = {delta.toFixed(2)} → t = {t.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={0.15}
              max={0.85}
              step={0.05}
              value={delta}
              onChange={(e) => setDelta(parseFloat(e.target.value))}
              className="flex-1 accent-indigo-600"
            />
            <button
              onClick={() => setS(Number(sOpt.toFixed(3)))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> Snap to s*
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
        <div className="lg:col-span-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Bound Valley: <M>{'f(s) = \\frac{M_X(s)}{e^{st}} \\le \\frac{e^{(e^s-1)\\mu}}{e^{s(1+\\delta)\\mu}}'}</M>
          </div>
          <svg viewBox="0 0 350 190" className="w-full h-auto">
            <line x1={42} y1={165} x2={332} y2={165} stroke="#94a3b8" strokeWidth={1.2} />
            <line x1={42} y1={15} x2={42} y2={165} stroke="#94a3b8" strokeWidth={1.2} />
            {/* y = 1 line */}
            <line x1={42} y1={toY(1)} x2={332} y2={toY(1)} stroke="#cbd5e1" strokeDasharray="3 3" />
            <text x={36} y={toY(1) + 3} textAnchor="end" fontSize="9" fill="#64748b">1.0</text>
            <text x={36} y={toY(0.5) + 3} textAnchor="end" fontSize="9" fill="#64748b">0.5</text>
            <text x={36} y={168} textAnchor="end" fontSize="9" fill="#64748b">0</text>

            {/* Valley curve */}
            <polyline
              fill="none"
              stroke="#7c3aed"
              strokeWidth={2.5}
              points={curvePts.map((pt) => `${toX(pt.sv)},${toY(pt.val)}`).join(' ')}
            />

            {/* Optimal s* marker */}
            <line x1={toX(sOpt)} y1={20} x2={toX(sOpt)} y2={165} stroke="#10b981" strokeDasharray="4 3" strokeWidth={1.5} />
            <circle cx={toX(sOpt)} cy={toY(optBound)} r={5} fill="#10b981" />
            <text x={toX(sOpt)} y={15} textAnchor="middle" fontSize="9" fill="#059669" fontWeight="700">
              s* = ln(1+δ)
            </text>

            {/* User's current s dot */}
            <circle cx={toX(s)} cy={toY(currBound)} r={6.5} fill="#f43f5e" stroke="#fff" strokeWidth={2} />

            <text x={185} y={183} textAnchor="middle" fontSize="9.5" fill="#64748b">
              Free parameter s (0 → 1.2)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 font-mono">
            <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
              <div className="text-[10px] text-rose-600">At your s = {s.toFixed(2)}</div>
              <div className="text-lg font-extrabold text-rose-700 dark:text-rose-300">
                {currBound > 1 ? '> 1 (useless!)' : currBound.toFixed(4)}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
              <div className="text-[10px] text-emerald-700">Chernoff Opt (s*)</div>
              <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                {optBound.toFixed(4)}
              </div>
            </div>
          </div>
          <div className="space-y-1.5 text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              <strong>1. If s is too small (s ≈ 0):</strong> <M>{'e^{sX} \\approx 1'}</M> barely separates outliers from normal values → weak bound near 1.
            </p>
            <p>
              <strong>2. If s is too big:</strong> the numerator <M>{'M_X(s) = \\E[e^{sX}]'}</M> explodes faster than <M>{'e^{st}'}</M> → bound shoots back above 1!
            </p>
            <p>
              <strong>3. At the sweet spot <M>{'s^* = \\ln(1+\\delta)'}</M>:</strong> derivative = 0, giving the exact Chernoff bound <M>{'(e^\\delta / (1+\\delta)^{1+\\delta})^\\mu'}</M>!
            </p>
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};

// =========================================================================
// LAB C: DIFFERENCE BETWEEN CHERNOFF vs BERNSTEIN vs AZUMA-HOEFFDING
// =========================================================================
type ScenarioId = 'coins' | 'rare-spikes' | 'continuous';

export const ThreeExponentialBoundsLab: React.FC = () => {
  const [scenario, setScenario] = useState<ScenarioId>('rare-spikes');
  const [spikeSize, setSpikeSize] = useState<number>(20); // M for rare-spikes
  const [spikeProb, setSpikeProb] = useState<number>(0.04); // small p -> tiny variance!

  const n = 200;

  const analysis = useMemo(() => {
    if (scenario === 'coins') {
      // 200 fair 0/1 flips, ask Pr[X - 100 >= 25] (delta = 0.25)
      const mu = 100;
      const t = 25;
      const delta = t / mu;
      const sumVar = n * 0.25; // 50
      const chernoff = Math.exp((-mu * delta * delta) / 3);
      const bernstein = Math.exp((-0.5 * t * t) / (sumVar + (0.5 * t) / 3));
      // Azuma-Hoeffding on average X/n with range b-a = 1, dev = t/n
      const hoeffding = 2 * Math.exp((-n * Math.pow(t / n, 2)) / 1);
      return {
        title: 'Scenario 1: 200 Fair Coin Flips (Xᵢ ∈ {0, 1}, p = 0.5)',
        question: 'Pr[X ≥ 125] (i.e. deviation t = 25 above μ = 100)',
        chernoff: { applicable: true, val: chernoff, note: '0/1 independent indicators → ideal!' },
        bernstein: { applicable: true, val: bernstein, note: 'Uses Var = 50 and |Xᵢ − μᵢ| ≤ 0.5' },
        hoeffding: { applicable: true, val: hoeffding, note: 'Uses [a, b] = [0, 1] (ignores Var)' },
        takeaway: 'When variables are 0/1 with moderate p ≈ 0.5, ALL THREE bounds are strong and closely matched!',
      };
    }
    if (scenario === 'rare-spikes') {
      // n = 200 independent items: X_i = M w.p. p, else 0.
      // Mean = n*p*M, Variance = n * M^2 * p * (1-p)
      // Ask Pr[X - E[X] >= 3 * stdDev]
      const M = spikeSize;
      const p = spikeProb;
      const sumVar = n * M * M * p * (1 - p);
      const t = 3 * Math.sqrt(sumVar); // 3 standard deviations above mean!
      // Centered |X_i - E[X_i]| <= M*(1-p) <= M
      const bernstein = Math.exp((-0.5 * t * t) / (sumVar + (M * t) / 3));
      // Azuma-Hoeffding only knows 0 <= X_i <= M, so (b-a)^2 = M^2!
      const hoeffding = Math.min(1, 2 * Math.exp((-n * Math.pow(t / n, 2)) / (M * M)));
      return {
        title: `Scenario 2: Rare Big Spikes (Xᵢ = ${M} w.p. ${(p * 100).toFixed(0)}%, else 0 — like Plant Location!)`,
        question: `Pr[X − E[X] ≥ ${t.toFixed(1)}] (3 standard deviations above mean; Var = ${sumVar.toFixed(0)}, Range = [0, ${M}])`,
        chernoff: {
          applicable: false,
          val: null,
          note: 'Not 0/1 indicators! (Must rescale Xᵢ/M first, which loses precision if weights differ.)',
        },
        bernstein: {
          applicable: true,
          val: bernstein,
          note: `Exploits tiny variance σ² = ${sumVar.toFixed(0)} → sharp bound!`,
        },
        hoeffding: {
          applicable: true,
          val: hoeffding,
          note: `Blind to small p! Divides by (b−a)² = ${M * M} → completely blown up!`,
        },
        takeaway:
          'THIS is why Chapter 4.5 (Knapsack Cover & Plant Location) uses Bernstein instead of Azuma-Hoeffding! When items have large max value M but small variance, Hoeffding sees only (b−a)² = M² and gives a useless bound near 1, whereas Bernstein uses the true small variance!',
      };
    }
    // Scenario 3: Continuous data in [2, 10], variance UNKNOWN!
    const a = 2;
    const b = 10;
    const devAvg = 1.0; // average within +-1.0
    const hoeffding = Math.min(1, 2 * Math.exp((-n * devAvg * devAvg) / Math.pow(b - a, 2)));
    return {
      title: 'Scenario 3: Unknown Population Values in [2, 10] (Section 3.4.4 Sampling)',
      question: 'Pr[|X̄ − E[X̄]| ≥ 1.0] with n = 200 samples — true variance is UNKNOWN!',
      chernoff: {
        applicable: false,
        val: null,
        note: 'Cannot use: variables are arbitrary real numbers in [2, 10], not 0/1 indicators!',
      },
      bernstein: {
        applicable: false,
        val: null,
        note: 'Cannot compute directly: requires knowing (or bounding) ∑ E[Xᵢ²]!',
      },
      hoeffding: {
        applicable: true,
        val: hoeffding,
        note: 'Needs ONLY the interval endpoints [a, b] = [2, 10] → works immediately!',
      },
      takeaway:
        'THIS is why Section 3.4.4 (Sampling with Replacement) uses Azuma-Hoeffding! When you only know your numbers lie in [a, b] and do NOT know their variance, Azuma-Hoeffding is your hero.',
    };
  }, [scenario, spikeSize, spikeProb]);

  const fmt = (v: number | null) =>
    v === null ? 'N/A' : v < 0.0001 ? v.toExponential(2) : `${(v * 100).toFixed(2)}%`;

  return (
    <InteractiveLabShell
      title="Chernoff vs. Bernstein vs. Azuma-Hoeffding: Why Do We Need All Three?"
      subtitle="Switch between 3 exam scenarios to watch where each exponential bound wins—and where the others fail!"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        {(
          [
            ['rare-spikes', '★ Rare Big Spikes (Why Bernstein Wins!)'],
            ['coins', 'Fair 0/1 Coin Flips (Chernoff Home Turf)'],
            ['continuous', 'Unknown Data in [a, b] (Why Hoeffding Wins!)'],
          ] as [ScenarioId, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setScenario(id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              scenario === id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {scenario === 'rare-spikes' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Spike Probability p (controls Variance!)</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                p = {(spikeProb * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min={0.01}
              max={0.25}
              step={0.01}
              value={spikeProb}
              onChange={(e) => setSpikeProb(parseFloat(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Max Spike Size M (controls Range [0, M])</span>
              <span className="font-mono text-rose-600 dark:text-rose-400">M = {spikeSize}</span>
            </div>
            <input
              type="range"
              min={5}
              max={50}
              step={5}
              value={spikeSize}
              onChange={(e) => setSpikeSize(parseInt(e.target.value, 10))}
              className="w-full accent-rose-600"
            />
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">{analysis.title}</div>
          <div className="text-xs font-mono text-slate-500 mt-0.5">{analysis.question}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { name: 'Chernoff', data: analysis.chernoff, color: 'emerald' },
            { name: 'Bernstein', data: analysis.bernstein, color: 'violet' },
            { name: 'Azuma-Hoeffding', data: analysis.hoeffding, color: 'sky' },
          ].map((item) => {
            const val = item.data.val;
            const isGood = item.data.applicable && val !== null && val < 0.25;
            const isBad = item.data.applicable && val !== null && val >= 0.5;
            return (
              <div
                key={item.name}
                className={`rounded-xl p-3.5 border-2 flex flex-col justify-between space-y-2 ${
                  !item.data.applicable
                    ? 'bg-slate-50 dark:bg-slate-900/60 border-dashed border-slate-300 dark:border-slate-700 opacity-75'
                    : isGood
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-700'
                    : isBad
                    ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                    : 'bg-sky-50/70 dark:bg-sky-950/30 border-sky-300 dark:border-sky-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{item.name}</span>
                  {!item.data.applicable ? (
                    <XCircle className="w-4 h-4 text-slate-400" />
                  ) : isGood ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                  )}
                </div>
                <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
                  {fmt(val)}
                </div>
                {val !== null && (
                  <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isGood ? 'bg-emerald-500' : isBad ? 'bg-rose-500' : 'bg-sky-500'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(2, val * 100))}%` }}
                    />
                  </div>
                )}
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                  {item.data.note}
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
          <strong className="text-indigo-700 dark:text-indigo-300">Key Takeaway: </strong>
          {analysis.takeaway}
        </div>
      </div>
    </InteractiveLabShell>
  );
};
