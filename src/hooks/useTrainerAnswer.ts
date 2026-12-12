import { useState } from 'react';
import type { TrainerExerciseType, TrainerTask } from '../data/grammar-trainer';
import type { Checked } from '../lib/exercise-answer';
import { isCorrectAnswer, normalizeAnswer } from '../lib/trainer-answers';

export function useTrainerAnswer(type: TrainerExerciseType, task?: TrainerTask) {
  const [selected, setSelected] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [orderPick, setOrderPick] = useState<string[]>([]);
  const [orderUsed, setOrderUsed] = useState<number[]>([]);
  const [checked, setChecked] = useState<Checked>(null);

  const reset = () => {
    setSelected(null);
    setTextInput('');
    setOrderPick([]);
    setOrderUsed([]);
    setChecked(null);
  };
  const canCheck = () => {
    if (!task || checked !== null) return false;
    if (type === 'choice' || type === 'match') return selected !== null;
    if (type === 'order') return orderPick.length > 0;
    return textInput.trim().length > 0;
  };
  const check = () => {
    if (!task) return false;
    const correct = type === 'choice' || type === 'match'
      ? selected !== null && normalizeAnswer(selected) === normalizeAnswer(task.answer)
      : type === 'order'
        ? normalizeAnswer(orderPick.join(' ')) === normalizeAnswer(task.answer)
        : isCorrectAnswer(textInput, task);
    setChecked(correct ? 'correct' : 'wrong');
    return correct;
  };

  return { selected, setSelected, textInput, setTextInput, orderPick, setOrderPick, orderUsed, setOrderUsed, checked, reset, canCheck, check };
}
