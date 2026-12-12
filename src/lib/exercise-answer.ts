import type { Exercise } from '../types';

export type Checked = 'correct' | 'wrong' | null;

export interface ExerciseAnswer {
  choice: number | null;
  build: string[];
  blank: string | null;
}

export function canCheckExercise(exercise: Exercise, answer: ExerciseAnswer, checked: Checked): boolean {
  if (checked !== null) return false;
  if (exercise.type === 'choice' || exercise.type === 'minimal-pair' || exercise.type === 'transform') {
    return answer.choice !== null;
  }
  if (exercise.type === 'build' || exercise.type === 'morpheme-build') return answer.build.length > 0;
  if (exercise.type === 'blank') return answer.blank !== null;
  return false;
}

function answerKey(exercise: Exclude<Exercise, { type: 'match' }>, answer: ExerciseAnswer): string {
  if (exercise.type === 'blank') return answer.blank ?? '';
  if (exercise.type === 'build') return answer.build.join(' ');
  if (exercise.type === 'morpheme-build') return answer.build.join('');
  return String(answer.choice);
}

export function checkExerciseAnswer(exercise: Exercise, answer: ExerciseAnswer): { correct: boolean; key: string } {
  if (exercise.type === 'match') return { correct: false, key: '' };
  const key = answerKey(exercise, answer);
  const correct = exercise.type === 'blank'
    ? key === exercise.answer
    : exercise.type === 'build'
      ? key === exercise.sr
      : exercise.type === 'morpheme-build'
        ? key === exercise.word
        : answer.choice === exercise.answer;
  return { correct, key };
}
