import { shuffle } from './random';
import { vocabThemes, type VocabLevel, type VocabWord } from '../data/vocab';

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
const THEME_BY_WORD_ID = new Map(vocabThemes.flatMap((theme) => theme.words.map((word) => [word.id, theme.id] as const)));
const wordKey = (value: string) => value.toLocaleLowerCase('sr').trim();
const ruKey = (value: string) => value.toLocaleLowerCase('ru').trim();
const wordCount = (value: string) => value.trim().split(/\s+/).length;

function similarityScore(word: VocabWord, candidate: VocabWord): number {
  const sameTheme = THEME_BY_WORD_ID.get(word.id) === THEME_BY_WORD_ID.get(candidate.id);
  const lengthDelta = Math.abs(word.sr.length - candidate.sr.length);
  const samePrefix = word.sr.slice(0, 2).toLocaleLowerCase('sr') === candidate.sr.slice(0, 2).toLocaleLowerCase('sr');
  const sameSuffix = word.sr.slice(-2).toLocaleLowerCase('sr') === candidate.sr.slice(-2).toLocaleLowerCase('sr');
  return (sameTheme ? 100 : 0) + (samePrefix ? 24 : 0) + (sameSuffix ? 10 : 0) - lengthDelta * 4 - Math.abs(word.ru.length - candidate.ru.length) * 0.5;
}

function chooseDistractors(word: VocabWord, pool: VocabWord[], usedWords: Set<string>, usedTranslations: Set<string>): string[] {
  const options = [word.ru];
  const translations = new Set(options.map(ruKey));
  const candidates = shuffle(pool)
    .filter((candidate) => {
      const key = wordKey(candidate.sr);
      const translation = ruKey(candidate.ru);
      return candidate.level === word.level
        && !candidate.cognate
        && key !== wordKey(word.sr)
        && !usedWords.has(key)
        && !usedTranslations.has(translation)
        && !translations.has(translation)
        && wordCount(candidate.ru) === wordCount(word.ru)
        && Math.abs(candidate.sr.length - word.sr.length) <= 2;
    })
    .map((candidate) => ({ candidate, score: similarityScore(word, candidate) + Math.random() }))
    .sort((a, b) => b.score - a.score);

  for (const { candidate } of candidates) {
    if (options.length === 4) break;
    options.push(candidate.ru);
  }
  return options;
}

export function createVocabTest(words: VocabWord[]): VocabTestQuestion[] {
  const selected: VocabWord[] = [];
  const selectedWords = new Set<string>();
  for (const level of TEST_LEVELS) {
    let levelCount = 0;
    for (const word of shuffle(words)) {
      const key = word.sr.toLocaleLowerCase('sr');
      if (word.level !== level || word.cognate || selectedWords.has(key)) continue;
      selected.push(word);
      selectedWords.add(key);
      levelCount += 1;
      if (levelCount === WORDS_PER_LEVEL) break;
    }
  }
  const usedTranslations = new Set(selected.map((word) => ruKey(word.ru)));
  return selected.map((word) => ({
    word,
    options: shuffle(chooseDistractors(word, words, selectedWords, usedTranslations)),
  }));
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
