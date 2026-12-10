import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { InteractiveLabShell } from '../components/TopicBlocks';

type Dim = '1d' | '2d' | '3d';

export const RandomWalkDimLab: React.FC = () => {
  const [dim, setDim] = useState<Dim>('2d');
  const [p1d, setP1d] = useState<number>(0.5);
  const [path, setPath] = useState<[number, number, number][]>([[0, 0, 0]]);
  const [returns, setReturns] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  const reset = (newDim = dim) => {
    setPlaying(false);
    setDim(newDim);
    setPath([[0, 0, 0]]);
    setReturns(0);
  };

  const stepWalk = (count = 1) => {
    setPath((prev) => {
      const next = [...prev];
      let [x, y, z] = next[next.length - 1];
      let retAdd = 0;
      for (let s = 0; s < count; s++) {
        if (dim === '1d') {
          x += Math.random() < p1d ? 1 : -1;
        } else if (dim === '2d') {
          const r = Math.floor(Math.random() * 4);
          if (r === 0) x++;
          else if (r === 1) x--;
          else if (r === 2) y++;
          else y--;
        } else {
          const r = Math.floor(Math.random() * 6);
          if (r === 0) x++;
          else if (r === 1) x--;
          else if (r === 2) y++;
          else if (r === 3) y--;
          else if (r === 4) z++;
          else z--;
        }
        if (x === 0 && y === 0 && z === 0) retAdd++;
        next.push([x, y, z]);
      }
      if (retAdd > 0) setReturns((r) => r + retAdd);
      return next.slice(-400);
    });
  };

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => stepWalk(2), 45);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, path.length, dim, p1d]);

  const current = path[path.length - 1];
  const dist = Math.abs(current[0]) + Math.abs(current[1]) + Math.abs(current[2]);

  // Project 1D/2D/3D onto 340x200 SVG
  const projected = useMemo(() => {
    if (dim === '1d') {
      const len = Math.max(20, path.length);
      const maxAbs = Math.max(8, ...path.map((pt) => Math.abs(pt[0])));
      return path.map((pt, i) => ({
        x: 20 + (i / len) * 300,
        y: 100 - (pt[0] / maxAbs) * 80,
      }));
    }
    if (dim === '2d') {
      const maxAbs = Math.max(8, ...path.flatMap((pt) => [Math.abs(pt[0]), Math.abs(pt[1])]));
      return path.map((pt) => ({
        x: 170 + (pt[0] / maxAbs) * 140,
        y: 100 - (pt[1] / maxAbs) * 82,
      }));
    }
    // 3D isometric projection
    const pts = path.map(([x, y, z]) => ({
      px: (x - y) * 0.866,
      py: (x + y) * 0.45 - z * 0.9,
    }));
    const maxAbs = Math.max(8, ...pts.flatMap((p) => [Math.abs(p.px), Math.abs(p.py)]));
    return pts.map((p) => ({
      x: 170 + (p.px / maxAbs) * 140,
      y: 100 + (p.py / maxAbs) * 82,
    }));
  }, [path, dim]);

  const statusText =
    dim === '1d'
      ? p1d === 0.5
        ? 'RECURRENT: p(2t) ~ 1/√(πt) → ∑ diverges to ∞!'
        : `TRANSIENT (biased p=${p1d}): 4p(1−p) = ${(4 * p1d * (1 - p1d)).toFixed(3)} < 1 → ∑ converges!`
      : dim === '2d'
      ? 'RECURRENT: p(2t) ~ 1/(πt) → ∑ diverges (slowly) to ∞!'
      : 'TRANSIENT (Pólya): p(6m) ≤ c/m^(3/2) → ∑ converges! Return prob ≈ 34% only!';

  return (
    <InteractiveLabShell
      title="Pólya’s Theorem Lab: Random Walks on ℤ, ℤ², and ℤ³ (Section 5.5)"
      subtitle="“A drunk man will always find his way home, but a drunk bird may get lost forever.” Toggle dimension and bias!"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex gap-1.5">
          {(['1d', '2d', '3d'] as Dim[]).map((d) => (
            <button
              key={d}
              onClick={() => reset(d)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                dim === d
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {d === '1d' ? '1D Walk on ℤ' : d === '2d' ? '2D Walk on ℤ²' : '3D Walk on ℤ³'}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Walk'}
          </button>
          <button
            onClick={() => stepWalk(100)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 text-white cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" /> +100 Steps
          </button>
          <button
            onClick={() => reset(dim)}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {dim === '1d' && (
        <div className="mb-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 flex items-center justify-between gap-4 text-xs">
          <span className="font-semibold">1D Right-step probability p = {p1d.toFixed(2)}</span>
          <input
            type="range"
            min={0.3}
            max={0.7}
            step={0.05}
            value={p1d}
            onChange={(e) => {
              setP1d(parseFloat(e.target.value));
              reset('1d');
            }}
            className="w-44 accent-indigo-600"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3">
          <svg viewBox="0 0 340 200" className="w-full h-auto">
            {dim === '1d' ? (
              <line x1={20} y1={100} x2={320} y2={100} stroke="#cbd5e1" strokeDasharray="4 3" />
            ) : (
              <>
                <line x1={170} y1={10} x2={170} y2={190} stroke="#e2e8f0" strokeWidth={1} />
                <line x1={20} y1={100} x2={320} y2={100} stroke="#e2e8f0" strokeWidth={1} />
              </>
            )}
            {/* Origin marker */}
            <circle cx={dim === '1d' ? 20 : 170} cy={100} r={5} fill="#f59e0b" />
            {/* Path */}
            <polyline
              fill="none"
              stroke="#6366f1"
              strokeWidth={1.8}
              opacity={0.85}
              points={projected.map((pt) => `${pt.x},${pt.y}`).join(' ')}
            />
            {/* Current Walker */}
            {projected.length > 0 && (
              <circle
                cx={projected[projected.length - 1].x}
                cy={projected[projected.length - 1].y}
                r={5.5}
                fill="#10b981"
                stroke="#ffffff"
                strokeWidth={1.5}
              />
            )}
          </svg>
        </div>

        <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs">
          <div
            className={`p-2.5 rounded-lg font-bold ${
              (dim === '1d' && p1d === 0.5) || dim === '2d'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
            }`}
          >
            {statusText}
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono">
            <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Steps Taken</div>
              <div className="text-base font-bold">{path.length - 1}</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Returns to 0</div>
              <div className="text-base font-bold text-amber-600">{returns}</div>
            </div>
            <div className="col-span-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-900">
              <div className="text-[10px] text-slate-500">Current Position (L₁ dist = {dist})</div>
              <div className="text-sm font-bold">
                {dim === '1d' ? `x = ${current[0]}` : dim === '2d' ? `(${current[0]}, ${current[1]})` : `(${current[0]}, ${current[1]}, ${current[2]})`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
};
