// Сборка тематического захода: слова из словаря, привязка к уровню темы
// и генерация итоговой практики (переводы слов/фраз + сборка фраз).

import type { BuildExercise, ChoiceExercise, Exercise } from '../types';
import {
  vocabThemes,
  type VocabLevel,
  type VocabTheme,
  type VocabWord,
} from '../data/vocab';
import type { TopicPack } from '../data/topics';
import { shuffle } from './random';
import { pickExerciseIndices } from './exercise-rotation';

const LEVEL_INDEX: Record<VocabLevel, number> = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
};

/** Максимальный уровень слов для темы: у A1 дополнительно захватываем A2. */
function maxLevelForCefr(cefr: string): number {
  const found = cefr.match(/A1|A2|B1|B2|C1/g) ?? [];
  let max = 1; // A2 по умолчанию
  for (const level of found) {
    const idx = LEVEL_INDEX[level as VocabLevel];
    if (idx > max) max = idx;
  }
  return max;
}

const themeById = new Map<string, VocabTheme>(vocabThemes.map((t) => [t.id, t]));
const poolCache = new Map<string, VocabWord[]>();

/** Все подходящие слова темы (без повторов по сербскому слову). */
export function getTopicWordPool(topic: TopicPack): VocabWord[] {
  const cached = poolCache.get(topic.id);
  if (cached) return cached;

  const maxLevel = maxLevelForCefr(topic.cefr);
  const seen = new Set<string>();
  const words: VocabWord[] = [];
  for (const themeId of topic.vocabThemeIds) {
    const theme = themeById.get(themeId);
    if (!theme) continue;
    for (const word of theme.words) {
      if (word.level && LEVEL_INDEX[word.level] > maxLevel) continue;
      const key = word.sr.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      words.push(word);
    }
  }
  poolCache.set(topic.id, words);
  return words;
}

/** Порция слов на один заход в тему (ротация по банку темы). */
export function pickTopicWords(topic: TopicPack): VocabWord[] {
  const pool = getTopicWordPool(topic);
  const limit = Math.min(topic.wordLimit ?? 20, pool.length);
  if (limit <= 0) return [];
  const indices = pickExerciseIndices(`topic:${topic.id}:words`, pool.length, limit);
  return indices.map((i) => pool[i]);
}

/** Короткое слово, пригодное для вариантов перевода (не фраза). */
function isSingleWord(word: VocabWord): boolean {
  return !/\s/.test(word.sr) && word.sr.length <= 24 && word.ru.length <= 40;
}

function buildChoice(
  prompt: string,
  promptLang: 'ru' | 'sr',
  correct: string,
  pool: string[]
): ChoiceExercise | null {
  const options = [correct];
  for (const candidate of shuffle(pool)) {
    if (options.length >= 4) break;
    if (!candidate || options.includes(candidate)) continue;
    options.push(candidate);
  }
  if (options.length < 3) return null;
  const order = shuffle(options.map((_, i) => i));
  return {
    type: 'choice',
    prompt,
    promptLang,
    options: order.map((i) => options[i]),
    answer: order.indexOf(0),
  };
}

function buildPhraseBuild(
  phrase: { sr: string; ru: string },
  allPhrases: { sr: string; ru: string }[]
): BuildExercise | null {
  const tokens = phrase.sr.split(' ');
  if (tokens.length < 2 || tokens.length > 8) return null;
  const solution = new Set(tokens.map((t) => t.toLowerCase()));
  const extra: string[] = [];
  for (const other of shuffle(allPhrases)) {
    for (const token of other.sr.split(' ')) {
      if (extra.length >= 3) break;
      if (token.length < 2) continue;
      const lower = token.toLowerCase();
      if (solution.has(lower) || extra.includes(token)) continue;
      extra.push(token);
    }
    if (extra.length >= 3) break;
  }
  if (extra.length === 0) return null;
  return { type: 'build', ru: phrase.ru, sr: phrase.sr, extra };
}

/**
 * Итоговая практика темы: переводы слов в обе стороны, переводы фраз
 * (выбор и сборка) — вперемешку, с ротацией выбора при каждом заходе.
 */
export function buildTopicPractice(
  topic: TopicPack,
  words: VocabWord[],
  wordPool: VocabWord[] = words
): Exercise[] {
  const size = topic.practiceSize ?? 12;
  const exercises: Exercise[] = [];

  const singleWords = words.filter(isSingleWord);
  const wordCandidates = singleWords.length >= 6 ? singleWords : words;
  const poolSingle = wordPool.filter(isSingleWord);
  const distractorPool = poolSingle.length >= 4 ? poolSingle : wordCandidates;

  const wordTarget = Math.min(Math.max(4, Math.round(size * 0.5)), size);
  const chosenWords = shuffle(wordCandidates).slice(0, wordTarget);
  chosenWords.forEach((word, index) => {
    const srToRu = index % 2 === 0;
    const exercise = srToRu
      ? buildChoice(word.sr, 'sr', word.ru, distractorPool.map((w) => w.ru))
      : buildChoice(word.ru, 'ru', word.sr, distractorPool.map((w) => w.sr));
    if (exercise) exercises.push(exercise);
  });

  const phrases = topic.phrases;
  const phraseRoom = Math.max(0, size - exercises.length);
  if (phraseRoom > 0 && phrases.length >= 2) {
    const phrasePoolRu = phrases.map((p) => p.ru);
    const phrasePoolSr = phrases.map((p) => p.sr);
    const shuffledPhrases = shuffle(phrases);
    const choiceCount = Math.min(phraseRoom, phrases.length >= 4 ? 2 : 1, 2);

    for (let q = 0; q < choiceCount; q++) {
      const phrase = shuffledPhrases[q];
      const exercise =
        q % 2 === 0
          ? buildChoice(phrase.sr, 'sr', phrase.ru, phrasePoolRu)
          : buildChoice(phrase.ru, 'ru', phrase.sr, phrasePoolSr);
      if (exercise) exercises.push(exercise);
    }

    const used = new Set(shuffledPhrases.slice(0, choiceCount).map((p) => p.sr));
    for (const phrase of shuffle(phrases.filter((p) => !used.has(p.sr)))) {
      if (exercises.length >= size) break;
      const exercise = buildPhraseBuild(phrase, phrases);
      if (exercise) exercises.push(exercise);
    }
  }

  return shuffle(exercises).slice(0, size);
}
