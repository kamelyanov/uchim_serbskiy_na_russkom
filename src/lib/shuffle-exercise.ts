import type { Exercise } from '../types';
import { shuffle } from './random';

/**
 * Перемешивает варианты ответа упражнения, пересчитывая индекс правильного.
 * Данные в src/data хранят правильный ответ часто первым — без перемешивания
 * позиция ответа была бы предсказуемой. Возвращает новый объект, исходник
 * не мутируется. Порядок должен быть стабилен в рамках одного показа —
 * вызывать из useMemo по ключу упражнения/попытки.
 */
export function shuffleExerciseOptions(exercise: Exercise): Exercise {
  if (
    exercise.type !== 'choice' &&
    exercise.type !== 'transform' &&
    exercise.type !== 'minimal-pair' &&
    exercise.type !== 'blank'
  ) {
    return exercise;
  }
  const order = shuffle(exercise.options.map((_, i) => i));
  const options = order.map((i) => exercise.options[i]);
  if (exercise.type === 'blank') {
    return { ...exercise, options };
  }
  const answer = order.indexOf(exercise.answer) as 0 | 1;
  return { ...exercise, options, answer } as Exercise;
}
