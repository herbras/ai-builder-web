import { useState, useRef, useEffect } from 'react';

interface SkillCardProps {
  title: string;
  description: string;
  prompt: string;
  tags: string[];
}

export default function SkillCard({ title, description, prompt, tags }: SkillCardProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [expanded, prompt]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm hover:shadow-beautiful-lg p-5 flex flex-col transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm leading-snug">{title}</h3>
        <button
          onClick={handleCopy}
          aria-label={copied ? 'Prompt berhasil dicopy' : `Copy prompt: ${title}`}
          className="shrink-0 rounded-lg border border-neutral-200/70 dark:border-neutral-700 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100 press-scale transition-colors"
        >
          {copied ? '\u2713 Copied' : 'Copy'}
        </button>
      </div>

      <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-3">{description}</p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {tags.map(tag => (
          <span key={tag} className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto">
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-label={expanded ? `Sembunyikan prompt ${title}` : `Lihat prompt ${title}`}
          className="text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors flex items-center gap-1.5"
        >
          <svg
            className="w-3 h-3 transition-transform"
            style={{
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transitionDuration: '200ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          {expanded ? 'Sembunyikan prompt' : 'Lihat prompt'}
        </button>

        {/* Animated expand/collapse */}
        <div
          style={{
            height: expanded ? height : 0,
            opacity: expanded ? 1 : 0,
            transition: 'height 250ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease-out',
            overflow: 'hidden',
          }}
        >
          <div ref={contentRef} className="pt-3">
            <div className="rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/70 dark:border-neutral-700 p-3">
              <pre className="text-xs text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap leading-relaxed font-mono">{prompt}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
