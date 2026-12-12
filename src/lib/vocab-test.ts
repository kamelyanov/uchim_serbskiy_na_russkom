import { shuffle } from './random';
import type { VocabLevel, VocabWord } from '../data/vocab';

export const TEST_LEVELS: VocabLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const WORDS_PER_LEVEL = 10;

export interface VocabTestQuestion {
  word: VocabWord;
  options: string[];
}

export interface VocabTestResult {
  level: VocabLevel;
  score: number;
  total: number;
  byLevel: Record<VocabLevel, { correct: number; total: number }>;
}

const LEVEL_INDEX = Object.fromEntries(TEST_LEVELS.map((level, index) => [level, index])) as Record<VocabLevel, number>;

export function createVocabTest(words: VocabWord[]): VocabTestQuestion[] {
  const selected = TEST_LEVELS.flatMap((level) =>
    shuffle(words.filter((word) => word.level === level && !word.cognate)).slice(0, WORDS_PER_LEVEL)
  );
  const fallback = shuffle(words);

  return selected.map((word) => {
    const options = [word.ru];
    for (const candidate of [...fallback, ...shuffle(words)]) {
      if (options.length === 4) break;
      if (candidate.sr === word.sr) continue;
      if (options.some((option) => option.toLocaleLowerCase('ru') === candidate.ru.toLocaleLowerCase('ru'))) continue;
      options.push(candidate.ru);
    }
    return { word, options: shuffle(options) };
  });
}

export function evaluateVocabTest(questions: VocabTestQuestion[], answers: string[]): VocabTestResult {
  const byLevel = Object.fromEntries(
    TEST_LEVELS.map((level) => [level, { correct: 0, total: 0 }])
  ) as VocabTestResult['byLevel'];
  let score = 0;

  questions.forEach((question, index) => {
    const level = question.word.level ?? 'A1';
    byLevel[level].total += 1;
    if (answers[index] === question.word.ru) {
      byLevel[level].correct += 1;
      score += 1;
    }
  });

  let level: VocabLevel = 'A1';
  for (const candidate of TEST_LEVELS) {
    const stats = byLevel[candidate];
    if (stats.total > 0 && stats.correct / stats.total >= 0.6) level = candidate;
  }

  return { level, score, total: questions.length, byLevel };
}

export function nextLevel(level: VocabLevel): VocabLevel {
  return TEST_LEVELS[Math.min(LEVEL_INDEX[level] + 1, TEST_LEVELS.length - 1)];
}
