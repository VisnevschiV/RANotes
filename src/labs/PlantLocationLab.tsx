import React, { useState } from 'react';
import { Shuffle, AlertCircle } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

interface PlantItem {
  id: number;
  name: string;
  openCost: number;
  xBar: number; // c-relaxed LP opening value
  yBar: [number, number]; // fractional service for Customer 1 and Customer 2
  util: [number, number]; // utility produced for Customer 1 and Customer 2
  servCost: [number, number];
}

const PLANTS: PlantItem[] = [
  { id: 0, name: 'Plant 1', openCost: 40, xBar: 0.65, yBar: [0.65, 0.50], util: [5, 4], servCost: [6, 5] },
  { id: 1, name: 'Plant 2', openCost: 30, xBar: 0.45, yBar: [0.45, 0.40], util: [4, 5], servCost: [4, 6] },
  { id: 2, name: 'Plant 3', openCost: 25, xBar: 0.35, yBar: [0.35, 0.35], util: [4, 4], servCost: [5, 4] },
  { id: 3, name: 'Plant 4', openCost: 20, xBar: 0.30, yBar: [0.25, 0.30], util: [3, 4], servCost: [3, 5] },
  { id: 4, name: 'Plant 5', openCost: 18, xBar: 0.25, yBar: [0.25, 0.20], util: [3, 3], servCost: [3, 3] },
];
const DEMANDS: [number, number] = [8, 7];

export const PlantLocationLab: React.FC = () => {
  const [c, setC] = useState<number>(0.4);
  const [draws, setDraws] = useState<number[] | null>(null);
  const [gapK, setGapK] = useState<number>(50);

  const rollThresholds = () => {
    setDraws(PLANTS.map(() => Math.random() * c));
  };

  // Compute rounded Y_{i,j} = 1 iff yBar_{i,j} >= C_i, and X_i = max_j Y_{i,j}
  const rounded = draws
    ? PLANTS.map((p, idx) => {
        const y0 = p.yBar[0] >= draws[idx] ? 1 : 0;
        const y1 = p.yBar[1] >= draws[idx] ? 1 : 0;
        const x = Math.max(y0, y1);
        return { y0, y1, x, C: draws[idx] };
      })
    : null;

  const cust0Util = rounded ? PLANTS.reduce((acc, p, i) => acc + p.util[0] * rounded[i].y0, 0) : 0;
  const cust1Util = rounded ? PLANTS.reduce((acc, p, i) => acc + p.util[1] * rounded[i].y1, 0) : 0;
  const feasible = rounded ? cust0Util >= DEMANDS[0] && cust1Util >= DEMANDS[1] : false;

  const lpCost = PLANTS.reduce(
    (acc, p) => acc + p.openCost * p.xBar + p.servCost[0] * p.yBar[0] + p.servCost[1] * p.yBar[1],
    0
  );
  const roundedCost = rounded
    ? PLANTS.reduce(
        (acc, p, i) =>
          acc + p.openCost * rounded[i].x + p.servCost[0] * rounded[i].y0 + p.servCost[1] * rounded[i].y1,
        0
      )
    : 0;

  // Theorem 4.16 feasibility probability bound (n = 2 customers)
  const nCust = 2;
  const thmFeasBound = Math.max(0, 1 - 2 * nCust * Math.exp(-Math.pow(1 - c, 2) / (4 * c)));

  return (
    <InteractiveLabShell
      title="Knapsack Cover & Plant Location RoundPL(c) Simulator (Section 4.5)"
      subtitle="See how ONE shared threshold Cᵢ ~ Uni(0, c) per plant decides both service Yᵢ,ⱼ and plant opening Xᵢ = maxⱼ Yᵢ,ⱼ!"
    >
      {/* Part 1: Why Naive Knapsack Cover LP has unbounded integrality gap */}
      <div className="mb-4 bg-amber-50/70 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/70 p-3.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4" /> Why Naive LP Fails (Integrality Gap Demo)
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold">M = {gapK}</span>
            <input
              type="range"
              min={5}
              max={200}
              value={gapK}
              onChange={(e) => setGapK(parseInt(e.target.value, 10))}
              className="w-28 accent-amber-600"
            />
          </div>
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          Suppose demand <M>{`d = ${gapK + 1}`}</M>. Item 1 has utility <M>{`${gapK}`}</M>, cost <M>{'0'}</M>. Item 2 has utility <M>{`${gapK}`}</M>, cost <M>{'1'}</M>. Any integer solution MUST buy Item 2 (cost <strong>1</strong>), so <M>{'\\OPT = 1'}</M>. Naive LP sets <M>{`x_1 = 1, x_2 = 1/${gapK}`}</M> with cost <strong>{(1 / gapK).toFixed(3)}</strong> → Integrality gap = <strong>{gapK}×</strong>! Adding the Knapsack Cover inequality for <M>{'Q=\\{1\\}'}</M> caps <M>{`u_2(Q) = \\min(${gapK}, 1) = 1`}</M>, forcing <M>{'1\\cdot x_2 \\ge 1'}</M> and slashing the gap to ≤ 2!
        </p>
      </div>

      {/* Part 2: RoundPL(c) interactive simulator */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex-1 min-w-[220px]">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Threshold parameter c ∈ (0, 1]</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              c = {c.toFixed(2)} → Expected cost ≤ {(1 / c).toFixed(2)}× OPT
            </span>
          </div>
          <input
            type="range"
            min={0.1}
            max={0.95}
            step={0.05}
            value={c}
            onChange={(e) => {
              setC(parseFloat(e.target.value));
              setDraws(null);
            }}
            className="w-full accent-indigo-600"
          />
        </div>
        <button
          onClick={rollThresholds}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" /> Draw C₁…C₅ ~ Uni(0, {c.toFixed(2)})
        </button>
      </div>

      {/* Plant table */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto mb-4">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500">
            <tr>
              <th className="p-2.5">Plant i</th>
              <th className="p-2.5">LP x̄ᵢ / Open cᵢ</th>
              <th className="p-2.5">Cust 1 (ȳᵢ,₁ / u)</th>
              <th className="p-2.5">Cust 2 (ȳᵢ,₂ / u)</th>
              <th className="p-2.5">Random Cᵢ</th>
              <th className="p-2.5">Rounded (Yᵢ,₁, Yᵢ,₂) → Xᵢ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 font-mono">
            {PLANTS.map((p, idx) => {
              const r = rounded ? rounded[idx] : null;
              const det0 = p.yBar[0] >= c;
              const det1 = p.yBar[1] >= c;
              return (
                <tr key={p.id}>
                  <td className="p-2.5 font-sans font-bold text-slate-800 dark:text-slate-100">{p.name}</td>
                  <td className="p-2.5">
                    x̄={p.xBar.toFixed(2)} <span className="text-slate-400">(${p.openCost})</span>
                  </td>
                  <td className="p-2.5">
                    <span className={det0 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}>
                      {p.yBar[0].toFixed(2)} {det0 ? '(∈Q)' : ''}
                    </span>{' '}
                    <span className="text-slate-400">u={p.util[0]}</span>
                  </td>
                  <td className="p-2.5">
                    <span className={det1 ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}>
                      {p.yBar[1].toFixed(2)} {det1 ? '(∈Q)' : ''}
                    </span>{' '}
                    <span className="text-slate-400">u={p.util[1]}</span>
                  </td>
                  <td className="p-2.5 text-violet-600 dark:text-violet-400 font-bold">
                    {r ? r.C.toFixed(3) : '—'}
                  </td>
                  <td className="p-2.5">
                    {r ? (
                      <span className="inline-flex items-center gap-1.5">
                        ({r.y0}, {r.y1}) →{' '}
                        <span
                          className={`px-2 py-0.5 rounded font-bold ${
                            r.x === 1
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                          }`}
                        >
                          X={r.x}
                        </span>
                      </span>
                    ) : (
                      <span className="text-slate-400">Click Draw</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">Customer Demand Satisfaction</div>
          <div className="font-mono font-bold mt-1">
            Cust 1: <span className={cust0Util >= DEMANDS[0] ? 'text-emerald-600' : 'text-rose-600'}>{cust0Util}/{DEMANDS[0]}</span>
            {' · '}
            Cust 2: <span className={cust1Util >= DEMANDS[1] ? 'text-emerald-600' : 'text-rose-600'}>{cust1Util}/{DEMANDS[1]}</span>
          </div>
          {rounded && (
            <div className={`mt-1 font-bold ${feasible ? 'text-emerald-600' : 'text-rose-600'}`}>
              {feasible ? '✓ Feasible Solution!' : '✗ Infeasible (try smaller c!)'}
            </div>
          )}
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">Cost vs. LP Bound (1/c)·cost(x̄, ȳ)</div>
          <div className="font-mono font-bold mt-1 text-indigo-600 dark:text-indigo-400">
            {rounded ? `Actual: ${roundedCost}` : 'Actual: —'} | LP: {lpCost.toFixed(1)}
          </div>
          <div className="text-[11px] text-slate-500">
            Expected ≤ {(lpCost / c).toFixed(1)}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <div className="text-slate-500">Thm 4.16 Bernstein Feasibility Bound</div>
          <div className="font-mono font-bold text-base mt-1 text-emerald-600 dark:text-emerald-400">
            ≥ {(thmFeasBound * 100).toFixed(1)}%
          </div>
          <div className="text-[10px] text-slate-400">
            1 − 2n·exp(−(1−c)²/(4c))
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
