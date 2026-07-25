import { useState, useEffect } from 'react';

interface ChecklistProps {
  weekId: number;
  items: string[];
}

export default function Checklist({ weekId, items }: ChecklistProps) {
  const storageKey = `progress-week-${weekId}`;

  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === 'undefined') return items.map(() => false);
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        return items.map((_, i) => parsed[i] ?? false);
      }
    } catch {}
    return items.map(() => false);
  });

  const [justChecked, setJustChecked] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(checked));
  }, [checked, storageKey]);

  const toggle = (index: number) => {
    const newChecked = checked.map((v, i) => (i === index ? !v : v));
    setChecked(newChecked);
    if (newChecked[index]) {
      setJustChecked(index);
      setTimeout(() => setJustChecked(null), 400);
    }
  };

  const completed = checked.filter(Boolean).length;
  const progress = items.length > 0 ? (completed / items.length) * 100 : 0;

  return (
    <div className="my-6 rounded-2xl bg-white/80 dark:bg-neutral-900/70 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800 overflow-hidden animate-fade-in-up">
      {/* Progress bar */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            Progress
          </span>
          <span className="text-xs font-mono text-neutral-900 dark:text-neutral-100 tabular-nums">
            {completed}/{items.length}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" role="progressbar" aria-valuenow={completed} aria-valuemin={0} aria-valuemax={items.length} aria-label={`${completed} dari ${items.length} selesai`}>
          <div
            className="h-1.5 rounded-full bg-neutral-700 dark:bg-neutral-300 origin-left"
            style={{
              width: `${progress}%`,
              transition: 'width 500ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </div>
      </div>

      {/* Items */}
      <div className="px-4 pb-4 pt-2 space-y-1">
        {items.map((item, i) => (
          <label
            key={i}
            className={`flex items-start gap-3 cursor-pointer group rounded-xl px-2 py-2 -mx-2 transition-colors hover:bg-neutral-100/60 dark:hover:bg-neutral-800/40 ${
              justChecked === i ? 'bg-neutral-100/60 dark:bg-neutral-800/40' : ''
            }`}
          >
            <span
              className="relative mt-0.5 shrink-0"
              style={{
                animation: justChecked === i ? 'check-pop 300ms cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none',
              }}
            >
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => toggle(i)}
                className="h-4 w-4 rounded border-2 border-neutral-300 dark:border-neutral-600 text-neutral-700 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-neutral-900 accent-neutral-700 dark:accent-neutral-300"
                aria-label={item}
              />
            </span>
            <span
              className="text-sm leading-relaxed"
              style={{
                color: checked[i] ? 'var(--color-neutral-400)' : 'var(--color-neutral-900)',
                textDecoration: checked[i] ? 'line-through' : 'none',
                transition: 'color 200ms ease-out',
              }}
            >
              {item}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
