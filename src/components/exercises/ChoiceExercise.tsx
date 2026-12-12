import type { ChoiceExercise, Script } from '../../types';
import { sr } from '../../lib/transliterate';
import { SpeakerButton } from '../SpeakerButton';
import { AnswerOption } from './AnswerOption';

interface Props {
  exercise: ChoiceExercise;
  script: Script;
  selected: number | null;
  onChange: (index: number | null) => void;
  /** After checking: index of correct answer; wrong selection gets error style. */
  checked: 'correct' | 'wrong' | null;
  /** Ключи неверно выбранных вариантов — после «Повторить» подсвечены красным. */
  wrongMarks?: string[];
}

export function ChoiceExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  const display = (text: string, lang: 'ru' | 'sr') =>
    lang === 'sr' ? sr(text, script) : text;

  const prompt = display(exercise.prompt, exercise.promptLang);
  const optionLang = exercise.promptLang === 'sr' ? 'ru' : 'sr';

  return (
    <div className="w-full">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        {exercise.promptLang === 'ru' ? 'Переведите на сербский' : 'Переведите на русский'}
      </p>
      <div className="mb-4 flex items-center gap-1 rounded-xl border bg-card px-4 py-3">
        <p className="font-serifbian text-xl flex-1">{prompt}</p>
        {exercise.promptLang === 'sr' && <SpeakerButton text={exercise.prompt} size="sm" />}
      </div>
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
            className="w-full rounded-xl border px-4 py-3 text-left font-medium text-lg transition-all duration-150 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]"
          >
            {display(opt, optionLang)}
          </AnswerOption>
        ))}
      </div>
    </div>
  );
}
