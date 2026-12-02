import type { MinimalPairExercise, Script } from '../../types';
import { sr } from '../../lib/transliterate';
import { cn } from '@/lib/utils';

interface Props {
  exercise: MinimalPairExercise;
  script: Script;
  selected: number | null;
  onChange: (index: number | null) => void;
  checked: 'correct' | 'wrong' | null;
  /** Индексы неверно выбранных вариантов — после «Повторить» подсвечены красным. */
  wrongMarks?: string[];
}

export function MinimalPairExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  return (
    <div className="w-full">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        Отличите минимальную пару
      </p>
      <div className="mb-4 rounded-2xl border-2 border-border bg-card px-4 py-3">
        <p className="font-serifbian text-xl">{exercise.ru}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 pop-in-stagger">
        {exercise.options.map((opt, i) => {
          const isSelected = selected === i;
          const isAnswer = i === exercise.answer;
          return (
            <button
              key={i}
              type="button"
              disabled={checked !== null}
              onClick={() => onChange(i)}
              className={cn(
                'w-full rounded-2xl border-2 border-b-4 px-4 py-4 text-center font-serifbian font-medium text-xl transition-all duration-150 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]',
                checked === null &&
                  (isSelected
                    ? 'border-[hsl(var(--primary))] bg-[hsl(142_55%_92%)] text-[hsl(var(--primary))]'
                    : 'border-border bg-card hover:bg-secondary active:scale-[0.98]'),
                checked === 'correct' && isAnswer &&
                  'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]',
                checked === 'correct' && !isAnswer && 'border-border bg-card opacity-60',
                // правильный ответ при ошибке НЕ подсвечиваем — иначе повторение бессмысленно
                checked === 'wrong' && isSelected && !isAnswer &&
                  'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))] wiggle',
                wrongMarks?.includes(String(i)) &&
                  'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))]'
              )}
            >
              {sr(opt, script)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
