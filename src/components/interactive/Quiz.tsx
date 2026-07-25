import { useState } from 'react';

interface QuizOption {
  text: string;
  correct: boolean;
}

interface QuizProps {
  question: string;
  weekId: number;
  quizId: number;
  options: QuizOption[];
  explanation: string;
}

export default function Quiz({ question, options, explanation }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
  };

  const isCorrect = selected !== null && options[selected]?.correct;

  return (
    <div className="my-6 rounded-2xl bg-white/80 dark:bg-neutral-900/70 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800 p-5 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-700 dark:bg-neutral-300 text-white dark:text-neutral-900 text-xs font-semibold" aria-hidden="true">?</span>
        <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm">Quiz</h4>
      </div>
      <p className="font-medium text-neutral-900 dark:text-neutral-100 mb-4">{question}</p>

      <div className="space-y-2" role="radiogroup" aria-label={question}>
        {options.map((opt, i) => {
          let borderColor = 'border-neutral-200/70 dark:border-neutral-700';
          let bg = 'bg-white dark:bg-neutral-800/50';
          let hoverClass = 'hover:border-neutral-400 dark:hover:border-neutral-500';

          if (answered && selected === i) {
            borderColor = opt.correct ? 'border-green-500' : 'border-red-400';
            bg = opt.correct ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20';
            hoverClass = '';
          } else if (answered && opt.correct) {
            borderColor = 'border-green-500';
            bg = 'bg-green-50 dark:bg-green-900/20';
            hoverClass = '';
          } else if (answered) {
            hoverClass = '';
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={answered}
              role="radio"
              aria-checked={selected === i}
              aria-label={`Opsi ${String.fromCharCode(65 + i)}: ${opt.text}`}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm ${borderColor} ${bg} ${hoverClass} ${
                !answered ? 'cursor-pointer press-scale' : 'cursor-default'
              }`}
              style={{
                transition: 'border-color 200ms ease-out, background-color 200ms ease-out, transform 150ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="flex items-center gap-2">
                <span className="shrink-0 w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs" aria-hidden="true">
                  {answered && selected === i ? (opt.correct ? '\u2713' : '\u2717') : String.fromCharCode(65 + i)}
                </span>
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`mt-4 p-3 rounded-xl text-sm animate-fade-in-up ${
            isCorrect
              ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800'
              : 'bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
          }`}
          role="alert"
        >
          <p className="font-medium mb-1">
            {isCorrect ? '\u2713 Benar!' : '\u2717 Belum tepat'}
          </p>
          <p>{explanation}</p>
        </div>
      )}
    </div>
  );
}
