import type { Lesson } from '../types';
import { shuffle } from './random';

/**
 * Ротация упражнений по банку урока/темы.
 *
 * В банке может быть в 3–5 раз больше упражнений, чем показывается за одно
 * прохождение. Состояние очереди хранится локально (как прогресс тренажёра):
 * на каждом запуске берётся следующая порция, а весь банк проходится до того,
 * как упражнения начнут повторяться. При изменении размера банка очередь
 * пересобирается.
 */

const STORAGE_KEY = 'ucimo-srpski-exercise-rotation-v1';

interface RotationEntry {
  size: number;
  queue: number[];
}

type RotationStore = Record<string, RotationEntry>;

let memoryStore: RotationStore = {};

function readStore(): RotationStore {
  try {
    if (typeof localStorage === 'undefined') return memoryStore;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as RotationStore;
  } catch {
    return memoryStore;
  }
}

function writeStore(store: RotationStore): void {
  memoryStore = store;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    }
  } catch {
    // Ротация продолжает работать в памяти текущей сессии.
  }
}

function isValidQueue(queue: unknown, size: number): queue is number[] {
  if (!Array.isArray(queue) || queue.length > size) return false;
  const seen = new Set<number>();
  for (const value of queue) {
    if (!Number.isInteger(value) || value < 0 || value >= size || seen.has(value)) {
      return false;
    }
    seen.add(value);
  }
  return true;
}

function allIndices(size: number): number[] {
  return Array.from({ length: size }, (_, i) => i);
}

/**
 * Выбирает `sessionSize` индексов из банка размера `bankSize`.
 * Возвращает индексы в порядке исходного банка, чтобы сохранять авторскую
 * методическую последовательность внутри порции.
 */
export function pickExerciseIndices(
  bankKey: string,
  bankSize: number,
  sessionSize: number
): number[] {
  if (bankSize <= 0 || sessionSize <= 0) return [];
  const take = Math.min(sessionSize, bankSize);
  if (take >= bankSize) return allIndices(bankSize);

  const store = readStore();
  let entry = store[bankKey];
  if (!entry || entry.size !== bankSize || !isValidQueue(entry.queue, bankSize)) {
    entry = { size: bankSize, queue: shuffle(allIndices(bankSize)) };
  }

  let queue = entry.queue;
  while (queue.length < take) {
    const inQueue = new Set(queue);
    const fresh = shuffle(allIndices(bankSize).filter((i) => !inQueue.has(i)));
    queue = queue.concat(fresh);
  }

  const chosen = queue.slice(0, take);
  const rest = queue.slice(take);
  store[bankKey] = { size: bankSize, queue: rest };
  writeStore(store);

  return chosen.sort((a, b) => a - b);
}

/** Сколько упражнений показывать за одно прохождение урока. */
export function getLessonSessionSize(lesson: Lesson): number {
  return Math.min(lesson.sessionSize ?? lesson.exercises.length, lesson.exercises.length);
}
