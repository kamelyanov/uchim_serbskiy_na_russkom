import type { BlankExercise, Script } from '../../types';
import { sr } from '../../lib/transliterate';
import { cn } from '@/lib/utils';
import { AnswerOption } from './AnswerOption';

interface Props {
  exercise: BlankExercise;
  script: Script;
  selected: string | null;
  onChange: (value: string | null) => void;
  checked: 'correct' | 'wrong' | null;
  /** Неверно выбранные слова — после «Повторить» их тайлы подсвечены красным. */
  wrongMarks?: string[];
}

export function BlankExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  return (
    <div className="w-full">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        Вставьте пропущенное слово
      </p>
      <p className="mb-4 text-muted-foreground font-semibold">{exercise.ru}</p>

      <div className="mb-5 rounded-xl border bg-card px-4 py-5">
        <p className="font-serifbian text-2xl leading-relaxed">
          {sr(exercise.before, script)}
          <span
            className={cn(
              'mx-1 inline-block min-w-[72px] rounded-md border-b-2 px-2 text-center align-baseline',
              selected
                ? 'border-[hsl(var(--primary))] text-[hsl(var(--primary))]'
                : 'border-border text-transparent',
              checked === 'correct' && 'border-[hsl(var(--success))] text-[hsl(var(--success))]',
              checked === 'wrong' && 'border-[hsl(var(--error))] text-[hsl(var(--error))]'
            )}
          >
            {selected ? sr(selected, script) : 'blank'}
          </span>
          {sr(exercise.after, script)}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pop-in-stagger">
        {exercise.options.map((opt) => (
          <AnswerOption
            key={opt}
            variant="tile"
            selected={selected === opt}
            correct={opt === exercise.answer}
            checked={checked}
            wrong={wrongMarks?.includes(opt) ?? false}
            onClick={() => onChange(opt)}
            className="tile px-5 py-3 text-lg"
          >
            {sr(opt, script)}
          </AnswerOption>
        ))}
      </div>
    </div>
  );
}
