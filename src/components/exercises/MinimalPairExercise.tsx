import type { MinimalPairExercise, Script } from '../../types';
import { sr } from '../../lib/transliterate';
import { AnswerOption } from './AnswerOption';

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
      <div className="mb-4 rounded-xl border bg-card px-4 py-3">
        <p className="font-serifbian text-xl">{exercise.ru}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 pop-in-stagger">
        {exercise.options.map((opt, i) => (
          <AnswerOption
            key={i}
            variant="card"
            selected={selected === i}
            correct={i === exercise.answer}
            checked={checked}
            wrong={wrongMarks?.includes(String(i)) ?? false}
            onClick={() => onChange(i)}
            className="w-full rounded-xl border px-4 py-4 text-center font-serifbian font-medium text-xl transition-all duration-150 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]"
          >
            {sr(opt, script)}
          </AnswerOption>
        ))}
      </div>
    </div>
  );
}
