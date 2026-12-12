import { useMemo, useState } from 'react';
import type { BuildExercise, Script } from '../../types';
import { TileAssembly } from './TileAssembly';
import { shuffle } from '../../lib/random';

interface Props {
  exercise: BuildExercise;
  script: Script;
  selected: string[];
  onChange: (words: string[]) => void;
  checked: 'correct' | 'wrong' | null;
  /** Неверно собранные фразы — после «Повторить» показаны красным. */
  wrongMarks?: string[];
}

export function BuildExerciseView({ exercise, script, selected, onChange, checked, wrongMarks }: Props) {
  const solutionWords = useMemo(() => exercise.sr.split(' '), [exercise.sr]);
  // Bank tiles: solution words + distractors, shuffled once per exercise.
  const bank = useMemo(
    () => shuffle([...solutionWords, ...exercise.extra]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [exercise]
  );

  // Track which bank indexes are used, so duplicate words work.
  // Сброс при смене упражнения не нужен: раннер ремоунтит контейнер по key.
  const [usedIdx, setUsedIdx] = useState<number[]>([]);

  const pick = (bankIndex: number) => {
    if (checked !== null) return;
    const word = bank[bankIndex];
    const nextUsed = [...usedIdx, bankIndex];
    setUsedIdx(nextUsed);
    onChange([...selected, word]);
  };

  const unpick = (selIndex: number) => {
    if (checked !== null) return;
    const nextSel = selected.filter((_, i) => i !== selIndex);
    // remove the usedIdx entry that corresponds to this selected index
    const nextUsed = usedIdx.filter((_, i) => i !== selIndex);
    setUsedIdx(nextUsed);
    onChange(nextSel);
  };

  return (
    <div className="w-full">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        Соберите сербское предложение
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
        placeholder="Нажимайте на слова ниже…"
        onPick={pick}
        onUnpick={unpick}
      />
    </div>
  );
}
