import { useState } from 'react';
import type { Exercise } from '../types';
import { canCheckExercise, checkExerciseAnswer, type Checked } from '../lib/exercise-answer';

export function useExerciseAnswer(exercise: Exercise) {
  const [choiceSel, setChoiceSel] = useState<number | null>(null);
  const [buildSel, setBuildSel] = useState<string[]>([]);
  const [blankSel, setBlankSel] = useState<string | null>(null);
  const [checked, setChecked] = useState<Checked>(null);
  const [wrongMarks, setWrongMarks] = useState<string[]>([]);
  const answer = { choice: choiceSel, build: buildSel, blank: blankSel };
  const canCheck = canCheckExercise(exercise, answer, checked);

  const check = () => {
    const result = checkExerciseAnswer(exercise, answer);
    setChecked(result.correct ? 'correct' : 'wrong');
    if (!result.correct) setWrongMarks((marks) => [...marks, result.key]);
    return result.correct;
  };
  const retry = () => {
    setChoiceSel(null);
    setBuildSel([]);
    setBlankSel(null);
    setChecked(null);
  };
  const reset = () => {
    retry();
    setWrongMarks([]);
  };

  return {
    choiceSel, setChoiceSel, buildSel, setBuildSel, blankSel, setBlankSel,
    checked, setChecked, wrongMarks, setWrongMarks, canCheck, check, retry, reset,
  };
}

export type ExerciseAnswerState = ReturnType<typeof useExerciseAnswer>;
