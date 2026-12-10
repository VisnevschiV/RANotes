import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, StepForward } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';

interface ChainPreset {
  name: string;
  states: { id: number; label: string; x: number; y: number }[];
  P: number[][];
  initDist: number[];
  classes: { nodes: number[]; type: 'recurrent-closed' | 'absorbing' | 'transient' }[];
  periodNote: string;
  irreducible: boolean;
}

const PRESETS: Record<'ex51' | 'ex510' | 'periodic' | 'ergodic', ChainPreset> = {
  ex51: {
    name: 'Ex 5.1 & 5.6: 2-State / Parity (α=0.3, β=0.6)',
    states: [
      { id: 0, label: '0', x: 95, y: 95 },
      { id: 1, label: '1', x: 255, y: 95 },
    ],
    P: [
      [0.7, 0.3],
      [0.6, 0.4],
    ],
    initDist: [1, 0],
    classes: [{ nodes: [0, 1], type: 'recurrent-closed' }],
    periodNote: 'Aperiodic (d = 1) · Ergodic → converges to π = (2/3, 1/3)',
    irreducible: true,
  },
  ex510: {
    name: 'Ex 5.10: 4-State Absorbing Chain',
    states: [
      { id: 0, label: '0', x: 50, y: 95 },
      { id: 1, label: '1', x: 135, y: 95 },
      { id: 2, label: '2', x: 220, y: 95 },
      { id: 3, label: '3', x: 305, y: 95 },
    ],
    P: [
      [1, 0, 0, 0],
      [0.5, 0, 0.5, 0],
      [0, 0.5, 0, 0.5],
      [0, 0, 0, 1],
    ],
    initDist: [0, 1, 0, 0],
    classes: [
      { nodes: [0], type: 'absorbing' },
      { nodes: [1, 2], type: 'transient' },
      { nodes: [3], type: 'absorbing' },
    ],
    periodNote: 'Reducible: {0} & {3} absorbing/recurrent, {1, 2} transient. From 1: h₁^{3} = 1/3!',
    irreducible: false,
  },
  periodic: {
    name: 'Ex 5.26: 2-Periodic Flip-Flop',
    states: [
      { id: 0, label: '0', x: 95, y: 95 },
      { id: 1, label: '1', x: 255, y: 95 },
    ],
    P: [
      [0, 1],
      [1, 0],
    ],
    initDist: [1, 0],
    classes: [{ nodes: [0, 1], type: 'recurrent-closed' }],
    periodNote: '2-Periodic! Has invariant π = (0.5, 0.5), yet p(t) oscillates forever & NEVER converges!',
    irreducible: true,
  },
  ergodic: {
    name: '3-State Weather Chain (Ergodic)',
    states: [
      { id: 0, label: 'Sun', x: 175, y: 40 },
      { id: 1, label: 'Cloud', x: 75, y: 145 },
      { id: 2, label: 'Rain', x: 275, y: 145 },
    ],
    P: [
      [0.6, 0.3, 0.1],
      [0.3, 0.4, 0.3],
      [0.2, 0.4, 0.4],
    ],
    initDist: [1, 0, 0],
    classes: [{ nodes: [0, 1, 2], type: 'recurrent-closed' }],
    periodNote: 'Finite, Irreducible & Aperiodic → Ergodic! Unique π = (0.378, 0.365, 0.257)',
    irreducible: true,
  },
};

function multiplyVecMat(v: number[], P: number[][]): number[] {
  const n = v.length;
  const out = Array(n).fill(0);
  for (let j = 0; j < n; j++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += v[i] * P[i][j];
    out[j] = s;
  }
  return out;
}

export const MarkovStudioLab: React.FC = () => {
  const [presetKey, setPresetKey] = useState<'ex51' | 'ex510' | 'periodic' | 'ergodic'>('ex510');
  const chain = PRESETS[presetKey];

  const [step, setStep] = useState<number>(0);
  const [dist, setDist] = useState<number[]>(() => PRESETS.ex510.initDist);
  const [walker, setWalker] = useState<number>(() => PRESETS.ex510.initDist.indexOf(1));
  const [visits, setVisits] = useState<number[]>(() =>
    PRESETS.ex510.states.map((_, i) => (i === 1 ? 1 : 0))
  );
  const [playing, setPlaying] = useState<boolean>(false);

  const loadPreset = (k: 'ex51' | 'ex510' | 'periodic' | 'ergodic') => {
    setPlaying(false);
    setPresetKey(k);
    const c = PRESETS[k];
    setStep(0);
    setDist(c.initDist);
    const startIdx = Math.max(0, c.initDist.indexOf(1));
    setWalker(startIdx);
    setVisits(c.states.map((_, i) => (i === startIdx ? 1 : 0)));
  };

  const advance = () => {
    setStep((s) => s + 1);
    setDist((prev) => multiplyVecMat(prev, chain.P));
    setWalker((curr) => {
      const row = chain.P[curr];
      let r = Math.random();
      let next = curr;
      for (let j = 0; j < row.length; j++) {
        r -= row[j];
        if (r <= 1e-9) {
          next = j;
          break;
        }
      }
      setVisits((v) => {
        const copy = [...v];
        copy[next]++;
        return copy;
      });
      return next;
    });
  };

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(advance, 450);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, step, presetKey]);

  const classColor = (nodeId: number) => {
    const cls = chain.classes.find((c) => c.nodes.includes(nodeId));
    if (!cls) return '#6366f1';
    if (cls.type === 'absorbing') return '#059669';
    if (cls.type === 'transient') return '#f59e0b';
    return '#4f46e5';
  };

  const totalVisits = visits.reduce((a, b) => a + b, 0);

  return (
    <InteractiveLabShell
      title="Interactive Markov Chain Studio: Transitions, p(t) = p(0)Pᵗ & Class Structure"
      subtitle="Step through exact matrix evolution p(t+1) = p(t)·P alongside a live random walker and communicating-class highlights."
    >
      <div className="flex flex-wrap gap-1.5 mb-4">
        {(Object.keys(PRESETS) as Array<keyof typeof PRESETS>).map((k) => (
          <button
            key={k}
            onClick={() => loadPreset(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              presetKey === k
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {PRESETS[k].name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Pause' : 'Animate Steps'}
        </button>
        <button
          onClick={advance}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 cursor-pointer"
        >
          <StepForward className="w-3.5 h-3.5" /> Step +1 (t = {step})
        </button>
        <button
          onClick={() => loadPreset(presetKey)}
          className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 ml-auto">
          {chain.periodNote}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* State Graph SVG */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex flex-col items-center">
          <svg viewBox="0 0 355 190" className="w-full max-w-[360px] h-auto">
            <defs>
              <marker id="mc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
              </marker>
            </defs>
            {/* Edges */}
            {chain.P.map((row, i) =>
              row.map((prob, j) => {
                if (prob <= 0) return null;
                const a = chain.states[i];
                const b = chain.states[j];
                if (i === j) {
                  // Self-loop above node
                  return (
                    <g key={`${i}-${j}`}>
                      <path
                        d={`M ${a.x - 10} ${a.y - 19} C ${a.x - 24} ${a.y - 52}, ${a.x + 24} ${a.y - 52}, ${a.x + 10} ${a.y - 19}`}
                        fill="none"
                        stroke="#94a3b8"
                        strokeWidth={1.6}
                        markerEnd="url(#mc-arrow)"
                      />
                      <text x={a.x} y={a.y - 46} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#64748b">
                        {prob}
                      </text>
                    </g>
                  );
                }
                // Curved edge between i and j
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.hypot(dx, dy) || 1;
                const nx = -dy / len;
                const ny = dx / len;
                const offset = chain.P[j][i] > 0 ? 22 : 0;
                const cx = (a.x + b.x) / 2 + nx * offset;
                const cy = (a.y + b.y) / 2 + ny * offset;
                const startX = a.x + (dx / len) * 22;
                const startY = a.y + (dy / len) * 22;
                const endX = b.x - (dx / len) * 24;
                const endY = b.y - (dy / len) * 24;
                return (
                  <g key={`${i}-${j}`}>
                    <path
                      d={`M ${startX} ${startY} Q ${cx} ${cy} ${endX} ${endY}`}
                      fill="none"
                      stroke="#64748b"
                      strokeWidth={1.6}
                      markerEnd="url(#mc-arrow)"
                    />
                    <text
                      x={cx + nx * 8}
                      y={cy + ny * 8 + 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fontFamily="monospace"
                      fill="#475569"
                    >
                      {prob}
                    </text>
                  </g>
                );
              })
            )}
            {/* Nodes */}
            {chain.states.map((st) => {
              const active = walker === st.id;
              return (
                <g key={st.id}>
                  {active && (
                    <circle
                      cx={st.x}
                      cy={st.y}
                      r={27}
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth={3}
                      opacity={0.8}
                    />
                  )}
                  <circle
                    cx={st.x}
                    cy={st.y}
                    r={20}
                    fill={classColor(st.id)}
                    stroke={active ? '#f43f5e' : '#1e293b'}
                    strokeWidth={active ? 3 : 1.5}
                  />
                  <text
                    x={st.x}
                    y={st.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    {st.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 mt-1">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block" /> Recurrent Class</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" /> Absorbing</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Transient</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full border-2 border-rose-500 inline-block" /> Walker X_{step}</span>
          </div>
        </div>

        {/* Exact Distribution p(t) = p(0) P^t vs Empirical Visit Share */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
            <span>Exact Distribution p({step}) = p(0)·P^{step}</span>
            <span className="font-mono text-slate-400">Walker at: {chain.states[walker].label}</span>
          </div>
          <div className="space-y-2.5">
            {chain.states.map((st, idx) => (
              <div key={st.id} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold">State {st.label}</span>
                  <span>
                    p({step}) = <strong className="text-indigo-600 dark:text-indigo-400">{dist[idx].toFixed(4)}</strong>
                    {' · '}
                    walker visits: {((visits[idx] / Math.max(1, totalVisits)) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, dist[idx] * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 font-mono">
            Irreducible: {chain.irreducible ? 'Yes (1 communicating class)' : `No (${chain.classes.length} classes)`}
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
