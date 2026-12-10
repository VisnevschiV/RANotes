import React, { useState } from 'react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

export const MaxSatLab: React.FC = () => {
  const [selectedK, setSelectedK] = useState<number>(2);

  const rows = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
    const alpha = 1 - Math.pow(2, -k);
    const beta = 1 - Math.pow(1 - 1 / k, k);
    const combine = 0.5 * (alpha + beta);
    return { k, alpha, beta, combine };
  });

  const active = rows[selectedK - 1];

  const toX = (k: number) => 45 + ((k - 1) / 7) * 285;
  const toY = (v: number) => 170 - ((v - 0.45) / 0.6) * 145;

  return (
    <InteractiveLabShell
      title="MAX-SAT 3/4-Approximation Synergy Lab (Section 4.4.1)"
      subtitle="Watch why Randomized Large (α_k) excels on big clauses, Randomized Small (β_k) excels on tiny clauses, and flipping a 50/50 coin between them beats 3/4 for EVERY clause size k!"
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
        {/* SVG Plot */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <svg viewBox="0 0 360 198" className="w-full h-auto">
            {/* Gridlines */}
            {[0.5, 0.632, 0.75, 0.9, 1.0].map((v, i) => {
              const y = toY(v);
              const isThreeQuarter = v === 0.75;
              return (
                <g key={i}>
                  <line
                    x1={45}
                    y1={y}
                    x2={335}
                    y2={y}
                    stroke={isThreeQuarter ? '#10b981' : '#cbd5e1'}
                    strokeWidth={isThreeQuarter ? 1.8 : 0.8}
                    strokeDasharray={isThreeQuarter ? '5 3' : 'none'}
                    opacity={isThreeQuarter ? 0.9 : 0.55}
                  />
                  <text
                    x={40}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="8.5"
                    fontWeight={isThreeQuarter ? '700' : '400'}
                    fill={isThreeQuarter ? '#059669' : '#64748b'}
                  >
                    {v === 0.632 ? '1−1/e' : v === 0.75 ? '3/4' : v.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Curves */}
            <polyline
              fill="none"
              stroke="#6366f1"
              strokeWidth={2.4}
              points={rows.map((r) => `${toX(r.k)},${toY(r.alpha)}`).join(' ')}
            />
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth={2.4}
              points={rows.map((r) => `${toX(r.k)},${toY(r.beta)}`).join(' ')}
            />
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth={3}
              points={rows.map((r) => `${toX(r.k)},${toY(r.combine)}`).join(' ')}
            />

            {/* Clickable Points */}
            {rows.map((r) => (
              <g
                key={r.k}
                onClick={() => setSelectedK(r.k)}
                className="cursor-pointer"
              >
                <line
                  x1={toX(r.k)}
                  y1={20}
                  x2={toX(r.k)}
                  y2={170}
                  stroke={selectedK === r.k ? '#6366f1' : 'transparent'}
                  strokeWidth={1.5}
                  strokeDasharray="3 2"
                />
                <circle cx={toX(r.k)} cy={toY(r.alpha)} r={selectedK === r.k ? 5 : 3.5} fill="#6366f1" />
                <circle cx={toX(r.k)} cy={toY(r.beta)} r={selectedK === r.k ? 5 : 3.5} fill="#f59e0b" />
                <circle cx={toX(r.k)} cy={toY(r.combine)} r={selectedK === r.k ? 6 : 4} fill="#10b981" />
                <text
                  x={toX(r.k)}
                  y={186}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={selectedK === r.k ? '800' : '500'}
                  fill={selectedK === r.k ? '#4f46e5' : '#64748b'}
                >
                  k={r.k}
                </text>
              </g>
            ))}
          </svg>
          <div className="flex flex-wrap justify-center gap-4 text-[11px] mt-1">
            <span className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold">
              <span className="w-3 h-1 bg-indigo-500 inline-block" /> αₖ = 1 − 2⁻ᵏ (Large)
            </span>
            <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold">
              <span className="w-3 h-1 bg-amber-500 inline-block" /> βₖ = 1 − (1−1/k)ᵏ (Small)
            </span>
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
              <span className="w-3 h-1 bg-emerald-500 inline-block" /> (αₖ + βₖ)/2 ≥ 3/4 (Combine)
            </span>
          </div>
        </div>

        {/* Selected Clause Size Breakdown */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Inspect Clause Size k</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">k = {selectedK} literals</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={selectedK}
              onChange={(e) => setSelectedK(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900 flex justify-between items-center">
              <div>
                <div className="font-bold text-indigo-800 dark:text-indigo-300">Randomized Large</div>
                <div className="text-[11px] text-slate-500"><M>{'\\alpha_k = 1 - 2^{-k}'}</M></div>
              </div>
              <span className="font-mono text-base font-extrabold text-indigo-700 dark:text-indigo-300">
                {(active.alpha * 100).toFixed(1)}%
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-900 flex justify-between items-center">
              <div>
                <div className="font-bold text-amber-800 dark:text-amber-300">Randomized Small (LP)</div>
                <div className="text-[11px] text-slate-500"><M>{'\\beta_k = 1 - (1 - 1/k)^k'}</M></div>
              </div>
              <span className="font-mono text-base font-extrabold text-amber-700 dark:text-amber-300">
                {(active.beta * 100).toFixed(1)}%
              </span>
            </div>

            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 dark:border-emerald-700 flex justify-between items-center">
              <div>
                <div className="font-bold text-emerald-800 dark:text-emerald-300">Randomized Combine (50/50)</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  <M>{'\\frac{\\alpha_k + \\beta_k}{2} \\ge 0.75'}</M>
                </div>
              </div>
              <span className="font-mono text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                {(active.combine * 100).toFixed(2)}%
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            <strong>Notice the exact tie at k = 1 and k = 2:</strong> At <M>{'k=1'}</M>, <M>{'\\alpha_1=0.5, \\beta_1=1.0 \\implies 0.75'}</M>. At <M>{'k=2'}</M>, <M>{'\\alpha_2=0.75, \\beta_2=0.75 \\implies 0.75'}</M>. For all <M>{'k \\ge 3'}</M>, the average is strictly <em>above</em> 0.75!
          </p>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
