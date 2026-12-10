import React, { useState, useMemo } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

interface Trajectory {
  points: number[];
  ruined: boolean;
}

export const GamblersRuinLab: React.FC = () => {
  const [p, setP] = useState<number>(0.5);
  const [startWealth, setStartWealth] = useState<number>(4);
  const [trajectories, setTrajectories] = useState<Trajectory[]>([]);

  const exactRuinProb = useMemo(() => {
    if (p <= 0.5) return 1.0;
    return Math.pow((1 - p) / p, startWealth);
  }, [p, startWealth]);

  const simulateRuns = (count: number) => {
    const maxSteps = 180;
    const next: Trajectory[] = [];
    for (let r = 0; r < count; r++) {
      let w = startWealth;
      const pts = [w];
      for (let t = 0; t < maxSteps && w > 0; t++) {
        w += Math.random() < p ? 1 : -1;
        pts.push(w);
      }
      next.push({ points: pts, ruined: w === 0 });
    }
    setTrajectories((prev) => [...prev.slice(-80), ...next]);
  };

  const ruinedCount = trajectories.filter((t) => t.ruined).length;
  const maxY = Math.max(
    startWealth + 10,
    ...trajectories.flatMap((t) => t.points)
  );

  return (
    <InteractiveLabShell
      title="Gambler’s Ruin Trajectory Simulator (Example 5.11 · Theorem 5.9)"
      subtitle="Start with i Euros, win +1 w.p. p or lose −1 w.p. 1−p. Even in a perfectly fair game (p = 0.5), you are 100% certain to go broke eventually!"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 bg-white dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Win Probability p</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">
              p = {p.toFixed(2)} {p < 0.5 ? '(Unfavorable)' : p === 0.5 ? '(Fair Game!)' : '(Favorable)'}
            </span>
          </div>
          <input
            type="range"
            min={0.35}
            max={0.7}
            step={0.01}
            value={p}
            onChange={(e) => {
              setP(parseFloat(e.target.value));
              setTrajectories([]);
            }}
            className="w-full accent-indigo-600"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Initial Wealth i</span>
            <span className="font-mono text-amber-600 dark:text-amber-400">i = {startWealth} €</span>
          </div>
          <input
            type="range"
            min={1}
            max={12}
            value={startWealth}
            onChange={(e) => {
              setStartWealth(parseInt(e.target.value, 10));
              setTrajectories([]);
            }}
            className="w-full accent-amber-600"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          onClick={() => simulateRuns(1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" /> +1 Gambler
        </button>
        <button
          onClick={() => simulateRuns(25)}
          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
        >
          +25 Gamblers
        </button>
        <button
          onClick={() => setTrajectories([])}
          className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <div className="ml-auto flex flex-wrap gap-3 text-xs font-mono">
          <span>
            Exact <M>{'h_i'}</M>:{' '}
            <strong className="text-rose-600 dark:text-rose-400">{(exactRuinProb * 100).toFixed(1)}%</strong>
          </span>
          {trajectories.length > 0 && (
            <span>
              Ruined (≤180 steps):{' '}
              <strong>
                {ruinedCount}/{trajectories.length} ({((ruinedCount / trajectories.length) * 100).toFixed(1)}%)
              </strong>
            </span>
          )}
        </div>
      </div>

      {/* SVG Wealth Paths */}
      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
        <svg viewBox="0 0 420 175" className="w-full h-auto">
          {/* Ruin axis y = 0 */}
          <line x1={32} y1={150} x2={405} y2={150} stroke="#f43f5e" strokeWidth={2} />
          <text x={36} y={164} fontSize="9" fill="#f43f5e" fontWeight="700">
            Wealth = 0 (Absorbing Ruin State)
          </text>
          <line x1={32} y1={15} x2={32} y2={150} stroke="#94a3b8" strokeWidth={1.2} />
          {/* Starting wealth line */}
          {(() => {
            const sy = 150 - (startWealth / maxY) * 130;
            return (
              <line x1={32} y1={sy} x2={405} y2={sy} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth={1} />
            );
          })()}

          {trajectories.slice(-30).map((traj, idx) => (
            <polyline
              key={idx}
              fill="none"
              stroke={traj.ruined ? '#f43f5e' : '#10b981'}
              strokeWidth={1.5}
              opacity={0.65}
              points={traj.points
                .map((w, step) => {
                  const x = 32 + (step / 180) * 370;
                  const y = 150 - (w / maxY) * 130;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
          ))}
          {trajectories.length === 0 && (
            <text x={215} y={85} textAnchor="middle" fontSize="11" fill="#94a3b8">
              Click "+25 Gamblers" to launch wealth trajectories!
            </text>
          )}
        </svg>
      </div>
    </InteractiveLabShell>
  );
};
