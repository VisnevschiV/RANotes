import React from 'react';
import {
  BookOpen,
  Cpu,
  FlaskConical,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  Circle,
  Sparkles,
  Calculator,
} from 'lucide-react';
import { MB } from './Math';

export const SectionHeader: React.FC<{
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  mastered: boolean;
  onToggleMastered: () => void;
}> = ({ id, code, title, subtitle, mastered, onToggleMastered }) => (
  <div id={id} className="scroll-mt-24 border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 mb-2">
          Section {code}
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
      <button
        onClick={onToggleMastered}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
          mastered
            ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300 shadow-xs'
            : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-500'
        }`}
      >
        {mastered ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
        {mastered ? 'Mastered' : 'Mark as Mastered'}
      </button>
    </div>
  </div>
);

export const IntuitionBox: React.FC<{ title?: string; children: React.ReactNode }> = ({
  title = 'Plain-English Intuition',
  children,
}) => (
  <div className="my-4 rounded-2xl border border-sky-200/80 dark:border-sky-900/70 bg-sky-50/70 dark:bg-sky-950/25 p-4 sm:p-5">
    <div className="flex items-center gap-2 text-sky-800 dark:text-sky-300 font-semibold text-sm mb-2">
      <Lightbulb className="w-4 h-4 shrink-0" />
      <span>{title}</span>
    </div>
    <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 space-y-2">
      {children}
    </div>
  </div>
);

export const AlgorithmCard: React.FC<{
  name: string;
  badge?: string;
  plainExplanation: string;
  steps: string[];
  guarantee?: React.ReactNode;
}> = ({ name, badge, plainExplanation, steps, guarantee }) => (
  <div className="my-5 rounded-2xl border border-indigo-200 dark:border-indigo-900/80 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
    <div className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-900 dark:to-violet-900 px-5 py-3 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-white font-semibold text-sm sm:text-base">
        <Cpu className="w-4 h-4 shrink-0" />
        <span className="font-mono tracking-tight">{name}</span>
      </div>
      {badge && (
        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs">
          {badge}
        </span>
      )}
    </div>
    <div className="p-4 sm:p-5 space-y-4">
      <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 p-3.5">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          In Plain English
        </div>
        <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {plainExplanation}
        </p>
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Algorithm Steps
        </div>
        <ol className="space-y-1.5 font-mono text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/70 rounded-xl p-3.5 border border-slate-200/70 dark:border-slate-800">
          {steps.map((s, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="text-indigo-500 dark:text-indigo-400 font-bold select-none">
                {idx + 1}.
              </span>
              <span className="leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
      </div>
      {guarantee && (
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/60 rounded-xl px-3.5 py-2.5">
          <span className="font-bold uppercase text-[11px] tracking-wider">Guarantee:</span>
          <span>{guarantee}</span>
        </div>
      )}
    </div>
  </div>
);

export const FormulaCard: React.FC<{
  title: string;
  label?: string;
  formulas: { caption?: string; tex: string }[];
  note?: React.ReactNode;
}> = ({ title, label, formulas, note }) => (
  <div className="my-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-xs overflow-hidden">
    <div className="px-4 sm:px-5 py-2.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 font-semibold text-sm text-slate-800 dark:text-slate-100">
        <Calculator className="w-4 h-4 text-indigo-500 shrink-0" />
        <span>{title}</span>
      </div>
      {label && (
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{label}</span>
      )}
    </div>
    <div className="p-4 sm:p-5 space-y-3">
      {formulas.map((f, idx) => (
        <div
          key={idx}
          className="rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800/80 px-3 py-2"
        >
          {f.caption && (
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              {f.caption}
            </div>
          )}
          <MB>{f.tex}</MB>
        </div>
      ))}
      {note && (
        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 pt-1 leading-relaxed">
          {note}
        </div>
      )}
    </div>
  </div>
);

export const ExampleBox: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div className="my-4 rounded-2xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-4 sm:p-5">
    <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-semibold text-sm mb-2">
      <BookOpen className="w-4 h-4 shrink-0" />
      <span>Worked Example — {title}</span>
    </div>
    <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-2">
      {children}
    </div>
  </div>
);

export const ExamTipBox: React.FC<{ title?: string; children: React.ReactNode }> = ({
  title = 'Exam Tip & Common Trap',
  children,
}) => (
  <div className="my-4 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 p-4">
    <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-xs sm:text-sm uppercase tracking-wide mb-1.5">
      <AlertTriangle className="w-4 h-4 shrink-0" />
      <span>{title}</span>
    </div>
    <div className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-1.5">
      {children}
    </div>
  </div>
);

export const InteractiveLabShell: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => (
  <div className="my-6 rounded-2xl border-2 border-indigo-200/90 dark:border-indigo-800/80 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
    <div className="px-4 sm:px-5 py-3 bg-indigo-50/90 dark:bg-indigo-950/60 border-b border-indigo-200/70 dark:border-indigo-800/70 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="p-1.5 rounded-lg bg-indigo-600 text-white">
          <FlaskConical className="w-4 h-4" />
        </span>
        <div>
          <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
            {title}
          </h4>
          {subtitle && (
            <p className="text-xs text-slate-600 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
      </div>
      <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-indigo-600/10 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-300">
        Interactive Lab
      </span>
    </div>
    <div className="p-4 sm:p-5 lab-grid-bg">{children}</div>
  </div>
);
