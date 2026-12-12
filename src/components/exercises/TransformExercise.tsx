import type { Script, TransformExercise } from '../../types';
import { sr } from '../../lib/transliterate';
import { SpeakerButton } from '../SpeakerButton';
import { AnswerOption } from './AnswerOption';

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
      <div className="mb-2 flex items-center gap-1 rounded-xl border bg-card px-4 py-3">
        <p className="font-serifbian text-xl flex-1">{sr(exercise.sr, script)}</p>
        <SpeakerButton text={exercise.sr} size="sm" />
      </div>
      <p className="mb-4 text-sm font-semibold text-muted-foreground">{exercise.ru}</p>
      <div className="grid gap-3 pop-in-stagger">
        {exercise.options.map((opt, i) => (
          <AnswerOption
            key={i}
            variant="card"
            selected={selected === i}
            correct={i === exercise.answer}
            checked={checked}
            wrong={wrongMarks?.includes(String(i)) ?? false}
            onClick={() => onChange(i)}
            className="w-full rounded-xl border px-4 py-3 text-left font-serifbian font-medium text-lg transition-all duration-150 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]"
          >
            {sr(opt, script)}
          </AnswerOption>
        ))}
      </div>
    </div>
  );
}
