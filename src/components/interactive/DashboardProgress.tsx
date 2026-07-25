import { useState, useEffect } from 'react';

interface WeekInfo {
  week: number;
  title: string;
  slug: string;
  phase: string;
  estimatedTime: string;
}

interface DashboardProgressProps {
  weeks: WeekInfo[];
}

export default function DashboardProgress({ weeks }: DashboardProgressProps) {
  const [progressMap, setProgressMap] = useState<Record<number, { done: number; total: number }>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const map: Record<number, { done: number; total: number }> = {};
    for (const w of weeks) {
      try {
        const saved = localStorage.getItem(`progress-week-${w.week}`);
        if (saved) {
          const arr = JSON.parse(saved) as boolean[];
          map[w.week] = { done: arr.filter(Boolean).length, total: arr.length };
        }
      } catch {}
    }
    setProgressMap(map);
    setLoaded(true);
  }, [weeks]);

  if (!loaded) return null;

  const getWeekProgress = (weekNum: number) => {
    const p = progressMap[weekNum];
    if (!p || p.total === 0) return 0;
    return p.done / p.total;
  };

  const nextWeek = weeks.find(w => getWeekProgress(w.week) < 1);
  const completedWeeks = weeks.filter(w => getWeekProgress(w.week) === 1).length;
  const totalPercent = weeks.length > 0 ? Math.round((completedWeeks / weeks.length) * 100) : 0;

  const phaseOf = (w: WeekInfo) => {
    if (w.phase === 'think') return 'Think & Discover';
    if (w.phase === 'build') return 'Build & Integrate';
    return 'Launch & Earn';
  };

  // First time — no progress at all
  if (!nextWeek || Object.keys(progressMap).length === 0) {
    const first = weeks[0];
    return (
      <div className="mb-10 animate-fade-in-up">
        <a
          href={`/week/${first.slug}`}
          className="group block rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 p-8 text-white shadow-beautiful-sm hover:shadow-beautiful-lg press-scale transition-shadow"
          aria-label={`Mulai belajar Week ${first.week}: ${first.title}`}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/75 mb-4">Kita mulai dari sini</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mb-2">
            <span className="text-white/60">W{first.week}</span> {first.title}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-white/80 mb-6">
            {first.estimatedTime} &middot; {phaseOf(first)}. Nggak perlu maraton—satu langkah kecil hari ini sudah cukup.
          </p>
          <span className="inline-flex items-center gap-2 rounded-full bg-white text-brand-700 px-5 py-2.5 text-sm font-semibold group-hover:bg-brand-50 transition-colors">
            Mulai ditemani
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </span>
        </a>
      </div>
    );
  }

  // Has progress — GPS view
  const currentProgress = getWeekProgress(nextWeek.week);
  const currentProgressPercent = Math.round(currentProgress * 100);
  const nextIdx = weeks.findIndex(w => w.week === nextWeek.week);
  const upcoming = weeks.slice(nextIdx + 1, nextIdx + 3);

  return (
    <div className="mb-10 space-y-4 stagger-children">
      {/* Week-roadmap status. The resume hero is ContinueLearning (above);
          this is the structured 11-week path's progress, kept secondary. */}
      <div className="flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
        <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">Perjalanan belajar kamu</h2>
        <a href={`/week/${nextWeek.slug}`} className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400">
          Lanjut saat siap &rarr;
        </a>
      </div>

      {/* Supporting: Overall Progress + Next Up */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Overall progress */}
        <div className="rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-5">
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-3">Progress keseluruhan</p>
          <div className="flex items-end gap-3 mb-3">
            <span className="text-3xl font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight tabular-nums">{totalPercent}%</span>
            <span className="text-xs text-neutral-400 dark:text-neutral-500 pb-1">{completedWeeks}/{weeks.length} minggu</span>
          </div>
          <div className="h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800">
            <div
              className="h-1.5 rounded-full bg-brand-500 dark:bg-brand-400 origin-left"
              style={{
                width: `${totalPercent}%`,
                transition: 'width 700ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
        </div>

        {/* Next up */}
        <div className="rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm p-5">
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-3">Selanjutnya</p>
          {upcoming.length > 0 ? (
            <div className="space-y-2">
              {upcoming.map(w => (
                <a
                  key={w.week}
                  href={`/week/${w.slug}`}
                  className="group/next flex items-center justify-between py-1.5 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                >
                  <span className="truncate">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mr-2">W{w.week}</span>
                    {w.title}
                  </span>
                  <svg className="w-4 h-4 text-neutral-300 dark:text-neutral-600 shrink-0 ml-2 transition-transform group-hover/next:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-neutral-400 dark:text-neutral-500">Ini minggu terakhir!</p>
          )}
        </div>
      </div>
    </div>
  );
}
