import { useState, useEffect } from 'react';

interface Week {
  week: number;
  title: string;
  phase: string;
}

interface ProgressTrackerProps {
  weeks: Week[];
  currentWeek?: number;
}

export default function ProgressTracker({ weeks, currentWeek }: ProgressTrackerProps) {
  const [progressMap, setProgressMap] = useState<Record<number, { done: number; total: number }>>({});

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
  }, [weeks]);

  const phases = [
    { id: 'think', label: 'Think & Discover' },
    { id: 'build', label: 'Build & Integrate' },
    { id: 'launch', label: 'Launch & Earn' },
  ];

  return (
    <nav className="space-y-6">
      {phases.map(phase => {
        const phaseWeeks = weeks.filter(w => w.phase === phase.id);
        if (phaseWeeks.length === 0) return null;
        return (
          <div key={phase.id}>
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-3 px-2">
              {phase.label}
            </h3>
            <div className="space-y-1">
              {phaseWeeks.map(w => {
                const prog = progressMap[w.week];
                const pct = prog && prog.total > 0 ? (prog.done / prog.total) * 100 : 0;
                const isActive = w.week === currentWeek;
                return (
                  <a
                    key={w.week}
                    href={`/week/week-${String(w.week).padStart(2, '0')}`}
                    className={`block rounded-xl px-3 py-2 text-sm transition-all ${
                      isActive
                        ? 'bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 font-semibold text-neutral-900 dark:text-neutral-100'
                        : 'hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="truncate">
                        <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 mr-1.5">W{w.week}</span>
                        {w.title}
                      </span>
                      {pct === 100 && <span className="text-neutral-900 dark:text-neutral-100 text-xs" aria-label="Selesai">&#10003;</span>}
                    </div>
                    {prog && prog.total > 0 && (
                      <div className="mt-1.5 h-1 rounded-full bg-neutral-200 dark:bg-neutral-700">
                        <div
                          className="h-1 rounded-full bg-neutral-600 dark:bg-neutral-400 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
