import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Play, RotateCcw, Zap, Shuffle } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';
import { M } from '../components/Math';

interface NodePos {
  id: number;
  x: number;
  y: number;
  label: string;
}

type GraphPreset = 'k5' | 'petersen' | 'grid' | 'bipartite';

const PRESETS: Record<GraphPreset, { name: string; nodes: NodePos[]; edges: [number, number][] }> = {
  k5: {
    name: 'Complete K₅ (m = 10)',
    nodes: Array.from({ length: 5 }, (_, i) => {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      return { id: i, x: 180 + 105 * Math.cos(a), y: 145 + 105 * Math.sin(a), label: `v${i + 1}` };
    }),
    edges: [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [1, 2], [1, 3], [1, 4],
      [2, 3], [2, 4], [3, 4],
    ],
  },
  petersen: {
    name: 'Petersen Graph (m = 15)',
    nodes: [
      ...Array.from({ length: 5 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        return { id: i, x: 180 + 115 * Math.cos(a), y: 145 + 115 * Math.sin(a), label: `v${i + 1}` };
      }),
      ...Array.from({ length: 5 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        return { id: i + 5, x: 180 + 55 * Math.cos(a), y: 145 + 55 * Math.sin(a), label: `u${i + 1}` };
      }),
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 0],
      [0, 5], [1, 6], [2, 7], [3, 8], [4, 9],
      [5, 7], [7, 9], [9, 6], [6, 8], [8, 5],
    ],
  },
  grid: {
    name: '3×3 Grid (m = 12)',
    nodes: Array.from({ length: 9 }, (_, i) => ({
      id: i,
      x: 85 + (i % 3) * 95,
      y: 55 + Math.floor(i / 3) * 90,
      label: `v${i + 1}`,
    })),
    edges: [
      [0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8],
      [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8],
    ],
  },
  bipartite: {
    name: 'K₃,₃ Bipartite (m = 9)',
    nodes: [
      { id: 0, x: 95, y: 55, label: 'a1' },
      { id: 1, x: 95, y: 145, label: 'a2' },
      { id: 2, x: 95, y: 235, label: 'a3' },
      { id: 3, x: 265, y: 55, label: 'b1' },
      { id: 4, x: 265, y: 145, label: 'b2' },
      { id: 5, x: 265, y: 235, label: 'b3' },
    ],
    edges: [
      [0, 3], [0, 4], [0, 5],
      [1, 3], [1, 4], [1, 5],
      [2, 3], [2, 4], [2, 5],
    ],
  },
};

export const MaxCutLab: React.FC = () => {
  const [preset, setPreset] = useState<GraphPreset>('petersen');
  const graph = PRESETS[preset];
  const [sides, setSides] = useState<Array<'L' | 'R' | null>>(() =>
    PRESETS.petersen.nodes.map(() => null)
  );
  const [animIdx, setAnimIdx] = useState<number>(-1);
  const [history, setHistory] = useState<number[]>([]);

  const m = graph.edges.length;
  const expected = m / 2;
  const variance = m / 4;

  const resetGraph = useCallback((p: GraphPreset) => {
    setPreset(p);
    setSides(PRESETS[p].nodes.map(() => null));
    setAnimIdx(-1);
    setHistory([]);
  }, []);

  const countCut = useCallback(
    (assignment: Array<'L' | 'R' | null>) =>
      graph.edges.reduce((acc, [u, v]) => {
        if (assignment[u] && assignment[v] && assignment[u] !== assignment[v]) return acc + 1;
        return acc;
      }, 0),
    [graph.edges]
  );

  // Step-by-step animation
  useEffect(() => {
    if (animIdx < 0) return;
    if (animIdx >= graph.nodes.length) {
      setAnimIdx(-1);
      setHistory((prev) => [...prev, countCut(sides)]);
      return;
    }
    const timer = setTimeout(() => {
      const choice: 'L' | 'R' = Math.random() < 0.5 ? 'L' : 'R';
      setSides((prev) => {
        const next = [...prev];
        next[animIdx] = choice;
        return next;
      });
      setAnimIdx((i) => i + 1);
    }, 170);
    return () => clearTimeout(timer);
  }, [animIdx, graph.nodes.length, countCut, sides]);

  const startAnimatedRun = () => {
    setSides(graph.nodes.map(() => null));
    setAnimIdx(0);
  };

  const runMany = (trials: number) => {
    setAnimIdx(-1);
    let lastSides: Array<'L' | 'R'> = [];
    const results: number[] = [];
    for (let t = 0; t < trials; t++) {
      const s = graph.nodes.map(() => (Math.random() < 0.5 ? 'L' : 'R'));
      lastSides = s;
      results.push(countCut(s));
    }
    setSides(lastSides);
    setHistory((prev) => [...prev, ...results]);
  };

  const toggleVertex = (id: number) => {
    if (animIdx >= 0) return;
    setSides((prev) => {
      const next = [...prev];
      next[id] = next[id] === 'L' ? 'R' : 'L';
      return next;
    });
  };

  const currentCut = countCut(sides);

  const stats = useMemo(() => {
    if (history.length === 0) return null;
    const mean = history.reduce((a, b) => a + b, 0) / history.length;
    const empVar = history.reduce((a, b) => a + (b - mean) ** 2, 0) / history.length;
    const counts = Array(m + 1).fill(0);
    history.forEach((v) => {
      if (v >= 0 && v <= m) counts[v]++;
    });
    const maxCount = Math.max(...counts, 1);
    return { mean, empVar, counts, maxCount };
  }, [history, m]);

  return (
    <InteractiveLabShell
      title="Simple-Max-Cut Live Coin-Flip Simulator"
      subtitle="Flip a fair coin for each vertex to place it in L (indigo) or R (amber), or click any vertex to flip it manually."
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as GraphPreset[]).map((k) => (
            <button
              key={k}
              onClick={() => resetGraph(k)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                preset === k
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              {PRESETS[k].name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={startAnimatedRun}
            disabled={animIdx >= 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" /> Animate Run
          </button>
          <button
            onClick={() => runMany(1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 hover:bg-indigo-200 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> +1 Instant
          </button>
          <button
            onClick={() => runMany(500)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-700 text-white cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" /> +500 Trials
          </button>
          <button
            onClick={() => resetGraph(preset)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        {/* Graph SVG */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex flex-col items-center">
          <svg viewBox="0 0 360 290" className="w-full max-w-[360px] h-auto select-none">
            {graph.edges.map(([u, v], idx) => {
              const nu = graph.nodes[u];
              const nv = graph.nodes[v];
              const isCut = sides[u] && sides[v] && sides[u] !== sides[v];
              const isSame = sides[u] && sides[v] && sides[u] === sides[v];
              return (
                <line
                  key={idx}
                  x1={nu.x}
                  y1={nu.y}
                  x2={nv.x}
                  y2={nv.y}
                  stroke={isCut ? '#10b981' : isSame ? '#cbd5e1' : '#94a3b8'}
                  strokeWidth={isCut ? 3.5 : 1.75}
                  strokeDasharray={isCut ? 'none' : isSame ? '4 4' : 'none'}
                  opacity={isSame ? 0.45 : 0.95}
                  className="transition-all duration-300"
                />
              );
            })}
            {graph.nodes.map((node) => {
              const s = sides[node.id];
              const isActive = animIdx === node.id;
              const fill =
                s === 'L' ? '#4f46e5' : s === 'R' ? '#f59e0b' : '#e2e8f0';
              const textFill = s ? '#ffffff' : '#334155';
              return (
                <g
                  key={node.id}
                  onClick={() => toggleVertex(node.id)}
                  className="cursor-pointer"
                >
                  {isActive && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={24}
                      fill="none"
                      stroke="#6366f1"
                      strokeWidth={3}
                      opacity={0.7}
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={17}
                    fill={fill}
                    stroke={s === 'L' ? '#312e81' : s === 'R' ? '#b45309' : '#64748b'}
                    strokeWidth={2.5}
                    className="transition-all duration-200"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={textFill}
                  >
                    {s ? `${node.label}:${s}` : node.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs mt-1 text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-indigo-600 inline-block" /> Set L
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" /> Set R
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-1 rounded-full bg-emerald-500 inline-block" /> Cut edge ({currentCut}/{m})
            </span>
          </div>
        </div>

        {/* Stats & Histogram */}
        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-slate-200/70 dark:border-slate-800">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">Current Cut X</div>
              <div className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                {currentCut} <span className="text-xs font-normal text-slate-400">/ {m}</span>
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-slate-200/70 dark:border-slate-800">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">
                Theory <M>{'\\E[X] = m/2'}</M>
              </div>
              <div className="text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
                {expected.toFixed(1)}
              </div>
              <div className="text-[11px] text-slate-500">
                <M>{`\\Var[X] = m/4 = ${variance.toFixed(2)}`}</M>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Empirical Distribution ({history.length} trials)
              </span>
              {stats && (
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  mean={stats.mean.toFixed(2)}, var={stats.empVar.toFixed(2)}
                </span>
              )}
            </div>
            {stats ? (
              <div className="h-36 flex items-end gap-1 pt-4 pb-1 px-1 bg-slate-50 dark:bg-slate-900/70 rounded-lg border border-slate-200/60 dark:border-slate-800">
                {stats.counts.map((cnt, k) => {
                  const pct = (cnt / stats.maxCount) * 100;
                  const isExpected = Math.abs(k - expected) <= 0.5;
                  return (
                    <div key={k} className="flex-1 flex flex-col items-center h-full justify-end group">
                      <div
                        className={`w-full rounded-t-sm transition-all duration-300 ${
                          isExpected ? 'bg-emerald-500' : 'bg-indigo-500/80'
                        }`}
                        style={{ height: `${Math.max(pct, cnt > 0 ? 4 : 0)}%` }}
                        title={`Cut size ${k}: ${cnt} times (${((cnt / history.length) * 100).toFixed(1)}%)`}
                      />
                      <span className="text-[9px] font-mono text-slate-500 mt-1">{k}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-36 flex items-center justify-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-dashed border-slate-300 dark:border-slate-700">
                Click "Animate Run" or "+500 Trials" to verify E[X] = m/2 & Var[X] = m/4!
              </div>
            )}
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
