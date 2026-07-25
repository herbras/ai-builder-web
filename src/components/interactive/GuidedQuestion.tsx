interface GuidedQuestionProps {
  prompt: string;
  weekId: number;
  questionId: number;
}

export default function GuidedQuestion({ prompt }: GuidedQuestionProps) {
  return (
    <div className="my-6 rounded-2xl border border-neutral-200/70 dark:border-neutral-800 bg-neutral-100/50 dark:bg-neutral-800/50 p-5 animate-fade-in-up">
      <div className="flex items-start gap-3">
        <span className="shrink-0 w-8 h-8 rounded-full bg-neutral-900 dark:bg-neutral-100 flex items-center justify-center text-white dark:text-neutral-900 text-sm" aria-hidden="true">
          &#9998;
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 mb-1.5">
            Guided Question
          </p>
          <p className="text-neutral-900 dark:text-neutral-100 font-medium leading-relaxed">{prompt}</p>
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 dark:text-neutral-500 mt-3">Tulis jawabanmu di Obsidian vault.</p>
        </div>
      </div>
    </div>
  );
}
