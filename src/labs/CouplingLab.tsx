import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

// 4-state ergodic cycle with self-loops: stationary distribution is uniform (0.25, 0.25, 0.25, 0.25)
const NODES = [
  { id: 0, label: '0', x: 70, y: 80 },
  { id: 1, label: '1', x: 160, y: 35 },
  { id: 2, label: '2 (ref b)', x: 255, y: 80 },
  { id: 3, label: '3', x: 160, y: 125 },
];

function stepSymmetric(s: number): number {
  const r = Math.random();
  if (r < 0.4) return s; // lazy self-loop -> aperiodic!
  if (r < 0.7) return (s + 1) % 4;
  return (s + 3) % 4;
}

export const CouplingLab: React.FC = () => {
  const [t, setT] = useState<number>(0);
  const [xState, setXState] = useState<number>(0); // starts deterministically at 0
  const [yState, setYState] = useState<number>(() => Math.floor(Math.random() * 4)); // starts from stationary π
  const [coupledAt, setCoupledAt] = useState<number | null>(null);
  const [playing, setPlaying] = useState<boolean>(false);

  const reset = () => {
    setPlaying(false);
    setT(0);
    setXState(0);
    setYState(Math.floor(Math.random() * 4));
    setCoupledAt(null);
  };

  const stepBoth = () => {
    setT((prevT) => {
      const nextT = prevT + 1;
      if (coupledAt !== null) {
        // After stopping time M, Z_t follows Y_t forever!
        const nxt = stepSymmetric(yState);
        setXState(nxt);
        setYState(nxt);
      } else {
        const nx = stepSymmetric(xState);
        const ny = stepSymmetric(yState);
        setXState(nx);
        setYState(ny);
        if (nx === ny && nx === 2) {
          setCoupledAt(nextT);
        }
      }
      return nextT;
    });
  };

  useEffect(() => {
    if (!playing) return;
    if (coupledAt !== null && t >= coupledAt + 6) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(stepBoth, 420);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, t, coupledAt, xState, yState]);

  return (
    <InteractiveLabShell
      title="Visual Coupling Proof of Convergence (Theorem 5.29)"
      subtitle="Run Xₜ (indigo, starting at state 0) and Yₜ (amber, starting at stationary π) independently until both meet at reference state b = 2 at stopping time M — then merge them!"
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : 'Animate Coupling'}
        </button>
        <button
          onClick={stepBoth}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 cursor-pointer"
        >
          +1 Step (t = {t})
        </button>
        <button
          onClick={reset}
          className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <span
          className={`ml-auto text-xs font-bold px-3 py-1 rounded-full ${
            coupledAt !== null
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {coupledAt !== null
            ? `COUPLED at M = ${coupledAt}! Now Zₜ = Yₜ ~ π forever!`
            : 'Searching for coupling event Xₜ = Yₜ = b (state 2)…'}
        </span>
      </div>

      <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center">
        <svg viewBox="0 0 330 165" className="w-full max-w-[380px] h-auto">
          {/* Cycle Edges */}
          {[[0, 1], [1, 2], [2, 3], [3, 0]].map(([u, v], i) => (
            <line
              key={i}
              x1={NODES[u].x}
              y1={NODES[u].y}
              x2={NODES[v].x}
              y2={NODES[v].y}
              stroke="#94a3b8"
              strokeWidth={2}
            />
          ))}
          {NODES.map((n) => (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={22}
                fill={n.id === 2 ? '#ecfdf5' : '#f8fafc'}
                stroke={n.id === 2 ? '#10b981' : '#64748b'}
                strokeWidth={n.id === 2 ? 2.5 : 1.5}
              />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">
                {n.label}
              </text>
            </g>
          ))}

          {/* Walker X (indigo) */}
          <circle
            cx={NODES[xState].x - (coupledAt !== null ? 0 : 9)}
            cy={NODES[xState].y - 16}
            r={8}
            fill={coupledAt !== null ? '#10b981' : '#4f46e5'}
            stroke="#fff"
            strokeWidth={2}
            className="transition-all duration-300"
          />
          <text
            x={NODES[xState].x - (coupledAt !== null ? 0 : 9)}
            y={NODES[xState].y - 13}
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="#fff"
          >
            {coupledAt !== null ? 'Z' : 'X'}
          </text>

          {/* Walker Y (amber) */}
          {coupledAt === null && (
            <>
              <circle
                cx={NODES[yState].x + 9}
                cy={NODES[yState].y - 16}
                r={8}
                fill="#f59e0b"
                stroke="#fff"
                strokeWidth={2}
                className="transition-all duration-300"
              />
              <text
                x={NODES[yState].x + 9}
                y={NODES[yState].y - 13}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="800"
                fill="#fff"
              >
                Y
              </text>
            </>
          )}
        </svg>
        <p className="text-[11px] text-slate-500 text-center mt-2 max-w-xl">
          Because <M>{'|\\Pr[X_t=j] - \\pi_j| \\le \\Pr[t < M]'}</M> and <M>{'\\Pr[M < \\infty] = 1'}</M>, as <M>{'t \\to \\infty'}</M> the probability of NOT having coupled yet drops to 0—proving <M>{'\\Pr[X_t = j] \\to \\pi_j'}</M> for every initial distribution!
        </p>
      </div>
    </InteractiveLabShell>
  );
};
