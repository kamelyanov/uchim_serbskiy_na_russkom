import type { Script, TransformExercise } from '../../types';
import { sr } from '../../lib/transliterate';
import { SpeakerButton } from '../SpeakerButton';
import { cn } from '@/lib/utils';

interface Props {
  exercise: TransformExercise;
  script: Script;
  selected: number | null;
  onChange: (index: number | null) => void;
  checked: 'correct' | 'wrong' | null;
  /** Ключи неверно выбранных вариантов — после «Повторить» подсвечены красным. */
  wrongMarks?: string[];
}

export function TransformExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  return (
    <div className="w-full">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        {exercise.instruction}
      </p>
      <div className="mb-2 flex items-center gap-1 rounded-2xl border-2 border-border bg-card px-4 py-3">
        <p className="font-serifbian text-xl flex-1">{sr(exercise.sr, script)}</p>
        <SpeakerButton text={exercise.sr} size="sm" />
      </div>
      <p className="mb-4 text-sm font-semibold text-muted-foreground">{exercise.ru}</p>
      <div className="grid gap-3 pop-in-stagger">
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
                'w-full rounded-2xl border-2 border-b-4 px-4 py-3 text-left font-serifbian font-medium text-lg transition-all duration-150 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]',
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
