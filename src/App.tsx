import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Cpu,
  Calculator,
  GraduationCap,
  Home,
  Menu,
  X,
  Sun,
  Moon,
  Search,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { CHAPTERS, ALL_TOPICS, PageId } from './data/syllabus';
import { Chapter1Page } from './pages/Chapter1Page';
import { Chapter2Page } from './pages/Chapter2Page';
import { Chapter3Page } from './pages/Chapter3Page';
import { Chapter4Page } from './pages/Chapter4Page';
import { Chapter5Page } from './pages/Chapter5Page';
import { AppendixPage } from './pages/AppendixPage';
import { OverviewPage, AlgorithmsPage, FormulasPage, QuizPage } from './pages/ExamHubPages';

const STORAGE_MASTERED = 'ra-notes-mastered-v1';
const STORAGE_THEME = 'ra-notes-theme-v1';

const PAGE_ORDER: PageId[] = [
  'overview',
  'ch1',
  'ch2',
  'ch3',
  'ch4',
  'ch5',
  'appendix',
  'algorithms',
  'formulas',
  'quiz',
];

const PAGE_LABELS: Record<PageId, string> = {
  overview: 'Course Overview',
  ch1: 'Ch 1: Introduction',
  ch2: 'Ch 2: Linearity of Expectation',
  ch3: 'Ch 3: Bounds on Probabilities',
  ch4: 'Ch 4: Randomized Rounding',
  ch5: 'Ch 5: Markov Chains',
  appendix: 'Appendix A: Probability',
  algorithms: 'Algorithm Index',
  formulas: 'Formula Cheat Sheet',
  quiz: 'Practice Exam Quiz',
};

function parseHash(): { page: PageId; anchor?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'overview' };
  const [p, anchor] = raw.split(':');
  if (PAGE_ORDER.includes(p as PageId)) {
    return { page: p as PageId, anchor };
  }
  return { page: 'overview' };
}

export const App: React.FC = () => {
  const [page, setPage] = useState<PageId>(() => parseHash().page);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved) return saved === 'dark';
    } catch {
      /* ignore */
    }
    return false;
  });

  const [mastered, setMastered] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MASTERED);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(STORAGE_THEME, dark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [dark]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setPage(parsed.page);
      if (parsed.anchor) {
        setTimeout(() => {
          document.getElementById(parsed.anchor!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleMastered = (id: string) => {
    setMastered((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_MASTERED, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const navigate = (nextPage: PageId, anchor?: string) => {
    setPage(nextPage);
    setSidebarOpen(false);
    setSearchQuery('');
    window.location.hash = anchor ? `#/${nextPage}:${anchor}` : `#/${nextPage}`;
    if (anchor) {
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQuery]);

  const masteredCount = ALL_TOPICS.filter((t) => mastered[t.id]).length;
  const currentIndex = PAGE_ORDER.indexOf(page);
  const prevPage = currentIndex > 0 ? PAGE_ORDER[currentIndex - 1] : null;
  const nextPage = currentIndex < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 h-16 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            onClick={() => navigate('overview')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center font-mono font-extrabold text-sm shadow-xs">
              RA
            </div>
            <div className="hidden sm:block">
              <div className="font-extrabold text-sm leading-tight text-slate-900 dark:text-white">
                Randomized Algorithms
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                UZH Exam Prep · Souza Notes
              </div>
            </div>
          </button>
        </div>

        {/* Global Topic Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Jump to topic (e.g. Chernoff, Max-Cut, Knight, SAT…)"
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 text-xs sm:text-sm focus:outline-none transition"
          />
          {searchResults.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden z-50">
              {searchResults.map((t) => (
                <button
                  key={t.id}
                  onClick={() => navigate(t.page, t.id)}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 flex items-center justify-between text-xs sm:text-sm cursor-pointer border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                >
                  <span>
                    <strong className="font-mono text-indigo-600 dark:text-indigo-400 mr-2">
                      {t.code}
                    </strong>
                    {t.title}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {masteredCount}/{ALL_TOPICS.length}
          </span>
          <button
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer transition"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <div className="flex flex-1 max-w-[1440px] w-full mx-auto">
        {/* Sidebar Navigation */}
        <aside
          className={`fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-72 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto p-4 transition-transform lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          }`}
        >
          <div className="space-y-5">
            {/* Core Hub Links */}
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2.5 mb-1">
                Study Hub
              </div>
              {(
                [
                  ['overview', 'Overview & Progress', Home],
                  ['algorithms', 'Algorithms (Plain English)', Cpu],
                  ['formulas', 'Formula Cheat Sheet', Calculator],
                  ['quiz', 'Practice Exam Quiz', GraduationCap],
                ] as [PageId, string, React.ElementType][]
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  onClick={() => navigate(id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    page === id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Sorted Chapters */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2.5">
                Lecture Notes (Sorted)
              </div>
              {CHAPTERS.map((ch) => {
                const isActive = page === ch.id;
                return (
                  <div key={ch.id} className="space-y-0.5">
                    <button
                      onClick={() => navigate(ch.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        isActive
                          ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-75" />
                        <span className="truncate">
                          {ch.shortLabel}: {ch.title}
                        </span>
                      </span>
                    </button>
                    <div className="pl-4 space-y-0.5 border-l-2 border-slate-200 dark:border-slate-800 ml-3.5 my-1">
                      {ch.topics.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => navigate(ch.id, t.id)}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg text-[11.5px] text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/60 flex items-center justify-between gap-1 cursor-pointer transition"
                        >
                          <span className="truncate">
                            <span className="font-mono text-[10px] mr-1 opacity-75">{t.code}</span>
                            {t.title}
                          </span>
                          {mastered[t.id] && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-6 sm:py-8 max-w-5xl mx-auto w-full">
          {page === 'overview' && (
            <OverviewPage mastered={mastered} onNavigate={navigate} />
          )}
          {page === 'ch1' && (
            <Chapter1Page mastered={mastered} toggleMastered={toggleMastered} />
          )}
          {page === 'ch2' && (
            <Chapter2Page mastered={mastered} toggleMastered={toggleMastered} />
          )}
          {page === 'ch3' && (
            <Chapter3Page mastered={mastered} toggleMastered={toggleMastered} />
          )}
          {page === 'ch4' && (
            <Chapter4Page mastered={mastered} toggleMastered={toggleMastered} />
          )}
          {page === 'ch5' && (
            <Chapter5Page mastered={mastered} toggleMastered={toggleMastered} />
          )}
          {page === 'appendix' && (
            <AppendixPage mastered={mastered} toggleMastered={toggleMastered} />
          )}
          {page === 'algorithms' && <AlgorithmsPage onNavigate={navigate} />}
          {page === 'formulas' && <FormulasPage />}
          {page === 'quiz' && <QuizPage />}

          {/* Bottom Prev/Next Navigation */}
          <div className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            {prevPage ? (
              <button
                onClick={() => navigate(prevPage)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                {PAGE_LABELS[prevPage]}
              </button>
            ) : (
              <div />
            )}
            {nextPage && (
              <button
                onClick={() => navigate(nextPage)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition shadow-xs cursor-pointer"
              >
                {PAGE_LABELS[nextPage]}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
