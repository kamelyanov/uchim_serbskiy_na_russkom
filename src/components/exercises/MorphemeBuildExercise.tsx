import { useMemo } from 'react';
import type { MorphemeBuildExercise, Script } from '../../types';
import { TileAssembly } from './TileAssembly';
import { shuffle } from '../../lib/random';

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

export function MorphemeBuildExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  const bank = useMemo(
    () => shuffle([...exercise.morphemes, ...exercise.extra]),
     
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

      <TileAssembly
        bank={bank}
        selected={selected}
        usedIndices={usedIdx}
        script={script}
        checked={checked}
        wrongMarks={wrongMarks}
        placeholder="Нажимайте на морфемы ниже…"
        morphemes
        onPick={pick}
        onUnpick={unpick}
      />
    </div>
  );
}
