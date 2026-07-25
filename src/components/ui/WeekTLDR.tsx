'use client';

interface Props {
  items: string[];
  done: string;
}

export default function WeekTLDR({ items, done }: Props) {
  return (
    <div className="my-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-900 dark:bg-neutral-950 p-6 text-white">
      <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 mb-4">
        Intinya minggu ini
      </p>

      <ul className="space-y-3 mb-5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/10 text-[11px] font-semibold text-neutral-300 tabular-nums">
              {i + 1}
            </span>
            <span className="text-sm text-neutral-200 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
        <p className="text-sm text-neutral-300 leading-relaxed">
          <span className="font-semibold text-white">Done?</span>{' '}
          {done}
        </p>
      </div>
    </div>
  );
}
