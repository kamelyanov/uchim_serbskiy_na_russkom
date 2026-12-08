import { useMemo } from 'react';
import type { MorphemeBuildExercise, Script } from '../../types';
import { sr } from '../../lib/transliterate';
import { cn } from '@/lib/utils';

interface Props {
  exercise: MorphemeBuildExercise;
  script: Script;
  /** Выбранные морфемы в порядке сборки. */
  selected: string[];
  onChange: (morphemes: string[]) => void;
  checked: 'correct' | 'wrong' | null;
  /** Неверно собранные слова — после «Повторить» показаны красным. */
  wrongMarks?: string[];
}

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function MorphemeBuildExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  const bank = useMemo(
    () => shuffled([...exercise.morphemes, ...exercise.extra]),
     
    [exercise]
  );

  // Занятые плитки банка выводим из selected (единый источник истины),
  // чтобы внешний сброс selected (кнопка «Повторить») освобождал банк.
  const usedIdx = useMemo(() => {
    const used: number[] = [];
    const taken = new Set<number>();
    for (const m of selected) {
      const idx = bank.findIndex((b, i) => b === m && !taken.has(i));
      if (idx >= 0) {
        taken.add(idx);
        used.push(idx);
      }
    }
    return used;
  }, [bank, selected]);

  const pick = (bankIndex: number) => {
    if (checked !== null) return;
    onChange([...selected, bank[bankIndex]]);
  };

  const unpick = (selIndex: number) => {
    if (checked !== null) return;
    onChange(selected.filter((_, i) => i !== selIndex));
  };

  return (
    <div className="w-full">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        Соберите слово из морфем
      </p>
      <div className="mb-4 rounded-xl border bg-card px-4 py-3">
        <p className="font-serifbian text-xl">{exercise.ru}</p>
      </div>

      {/* Зона сборки */}
      <div
        className={cn(
          'mb-4 flex min-h-[64px] flex-wrap items-center gap-1 rounded-xl border px-3 py-3 transition-colors',
          checked === null && 'dash-quiet bg-secondary/40',
          checked === 'correct' && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))]',
          checked === 'wrong' && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))]'
        )}
        aria-label="Your answer"
      >
        {selected.length === 0 && (
          <span className="text-muted-foreground font-semibold px-1">
            Нажимайте на морфемы ниже…
          </span>
        )}
        {selected.map((m, i) => (
          <button
            key={`${m}-${i}`}
            type="button"
            onClick={() => unpick(i)}
            disabled={checked !== null}
            className="tile pop-in border-[hsl(var(--primary))] text-[hsl(var(--primary))]"
          >
            {sr(m, script)}
            {i < selected.length - 1 && <span className="text-muted-foreground">·</span>}
          </button>
        ))}
      </div>

      {/* Банк морфем */}
      <div className="flex flex-wrap gap-2">
        {bank.map((m, i) => (
          <button
            key={`${m}-${i}`}
            type="button"
            className="tile pop-in"
            style={{ animationDelay: `${i * 0.04}s` }}
            disabled={usedIdx.includes(i) || checked !== null}
            onClick={() => pick(i)}
          >
            {sr(m, script)}
          </button>
        ))}
      </div>

      {wrongMarks && wrongMarks.length > 0 && selected.length === 0 && (
        <p className="mb-4 font-medium text-[hsl(var(--error))]">
          Не подходит:{' '}
          {wrongMarks.map((w, i) => (
            <span key={i} className="font-serifbian line-through">
              {sr(w, script)}
              {i < wrongMarks.length - 1 ? '; ' : ''}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
