interface SessionTimelineProps {
  items: { time: string; activity: string }[];
}

export default function SessionTimeline({ items }: SessionTimelineProps) {
  return (
    <div className="my-6 space-y-0">
      {items.map((item, i) => (
        <div key={i} className="flex gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-neutral-900 dark:bg-neutral-100 ring-4 ring-neutral-200 dark:ring-neutral-700 shrink-0 mt-1.5" />
            {i < items.length - 1 && <div className="w-0.5 flex-1 bg-neutral-200 dark:bg-neutral-800" />}
          </div>
          <div className="pb-6">
            <span className="inline-block rounded-md bg-neutral-900 dark:bg-neutral-800 px-2 py-0.5 text-xs font-mono font-medium text-white mb-1">
              {item.time}
            </span>
            <p className="text-neutral-900 dark:text-neutral-100 text-sm leading-relaxed">{item.activity}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
