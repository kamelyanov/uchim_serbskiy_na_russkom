import type { TrainerTask } from '../data/grammar-trainer';

export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[„“”«»"]/g, '')
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*\/\s*/g, '/');
}

export function isCorrectAnswer(input: string, task: TrainerTask): boolean {
  const normalized = normalizeAnswer(input);
  return [task.answer, ...(task.alternatives ?? [])].some(
    (candidate) => normalizeAnswer(candidate) === normalized
  );
}
