// Персональная тренировка слабых мест (Фаза 4.5): по errorStats
// (темы грамматики из grammar-map) подбираем темы тренажёра и собираем
// короткий сет заданий (по умолчанию 10).

import {
  loadAllTrainerTopicMetas,
  loadTrainerTopic,
  type TrainerExercise,
  type TrainerTask,
} from '../data/grammar-trainer';

/** Мост: тема грамматики (id из grammar-map) → категория тренажёра. */
const GRAMMAR_TO_CATEGORY: Record<string, string> = {
  'grafika-fonetika': 'varieties',
  'imenice-rod-broj': 'nouns',
  'imenice-prvo-sklonjenje': 'cases',
  'imenice-srednji-rod': 'cases',
  'imenice-drugo-sklonjenje': 'cases',
  'imenice-trece-sklonjenje': 'cases',
  'pridevi-osnovno': 'adjectives-adverbs',
  'pridevi-komparativ': 'adjectives-adverbs',
  'zamenice-lice': 'pronouns',
  'zamenice-prisvojne-pokazne': 'pronouns',
  'zamenice-upitne': 'pronouns',
  'zamenice-kratke': 'pronouns',
  brojevi: 'numbers',
  'glagoli-prezent': 'tenses',
  'glagoli-vid': 'tenses-aspect',
  'glagoli-imperativ': 'verbs',
  'glagoli-perfekat': 'tenses',
  'glagoli-futur': 'tenses',
  'glagoli-aorist': 'tenses',
  'glagoli-kondicional': 'tenses',
  'glagoli-povratni': 'verbs',
  'glagoli-modalni': 'modals',
  prilozi: 'adjectives-adverbs',
  predlozi: 'prepositions',
  'veznici-recce-uzvici': 'discourse',
  veznici: 'discourse',
  'tvorba-reci': 'word-formation',
  'red-reci': 'word-order',
  enklitike: 'word-order',
  'pasiv-bezlicne': 'syntax',
  'slozene-recenice': 'sentences',
  'pravopis-interpunkcija': 'style',
};

/** Типы упражнений, которые подходят для быстрого сета (без пар/порядка). */
const SUPPORTED_TYPES = new Set(['choice', 'fill', 'translate', 'correct', 'short']);

export interface WeakTask {
  exercise: TrainerExercise;
  task: TrainerTask;
  /** id темы грамматики (для fixError). */
  grammarTopic: string;
  topicTitle: string;
}

export interface WeakSet {
  tasks: WeakTask[];
  /** Темы, из которых собран сет (id → название). */
  topics: [string, string][];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Слабые темы грамматики (≥1 ошибки), которые вообще можно тренировать. */
export function weakGrammarTopics(errorStats: Record<string, number>): [string, number][] {
  return Object.entries(errorStats)
    .filter(([g, n]) => n >= 1 && Boolean(GRAMMAR_TO_CATEGORY[g]))
    .sort((a, b) => b[1] - a[1]);
}

/** Собрать сет из слабых тем (≥1 ошибки). null — если тренировать нечего. */
export async function buildWeakTrainerSet(
  errorStats: Record<string, number>,
  size = 10,
  onlyGrammarTopic?: string
): Promise<WeakSet | null> {
  const allWeak = weakGrammarTopics(errorStats);
  const weak = (onlyGrammarTopic ? allWeak.filter(([g]) => g === onlyGrammarTopic) : allWeak)
    .slice(0, 3);
  if (weak.length === 0) return null;

  const cats = new Set<string>();
  for (const [g] of weak) {
    const c = GRAMMAR_TO_CATEGORY[g];
    if (c) cats.add(c);
  }
  if (cats.size === 0) return null;

  const metas = await loadAllTrainerTopicMetas();
  const matched = metas.filter((m) => cats.has(m.category));
  if (matched.length === 0) return null;

  // Берём до 6 тем: приоритет — более слабой категории, внутри — по порядку.
  const loaded = await Promise.all(shuffle(matched).slice(0, 6).map((m) => loadTrainerTopic(m.id)));

  const tasks: WeakTask[] = [];
  const usedTopics = new Map<string, string>();
  for (const topic of loaded) {
    if (!topic) continue;
    const grammarTopic = weak.find(([g]) => GRAMMAR_TO_CATEGORY[g] === topic.category)?.[0];
    if (!grammarTopic) continue;
    for (const ex of topic.exercises) {
      if (!SUPPORTED_TYPES.has(ex.type)) continue;
      for (const task of ex.tasks) {
        tasks.push({ exercise: ex, task, grammarTopic, topicTitle: topic.titleRu ?? topic.titleSr ?? topic.id });
      }
    }
    usedTopics.set(grammarTopic, topic.titleRu ?? topic.titleSr ?? topic.id);
  }
  if (tasks.length === 0) return null;

  return { tasks: shuffle(tasks).slice(0, size), topics: [...usedTopics.entries()] };
}
