export type TrainerLevelId =
  | 'beginner'
  | 'elementary'
  | 'pre-intermediate'
  | 'intermediate'
  | 'upper-intermediate'
  | 'advanced';

export interface TrainerLevelMeta {
  id: TrainerLevelId;
  title: string;
  cefr: string;
  topics: number;
  exercises: number;
  tasks: number;
  file: string;
}

export interface TrainerManifest {
  generatedAt: string;
  schemaVersion: number;
  levels: TrainerLevelMeta[];
  categories: { id: string; titleEn: string; titleRu: string }[];
}

export type TrainerExerciseType =
  | 'choice'
  | 'fill'
  | 'transform'
  | 'match'
  | 'translate'
  | 'order'
  | 'short'
  | 'correct';

export interface TrainerTask {
  id: string;
  text?: string;
  words?: string[];
  options?: string[];
  answer: string;
  alternatives?: string[];
  explain?: string;
}

export interface TrainerExercise {
  id: string;
  type: TrainerExerciseType;
  titleEn?: string;
  instructionRu?: string;
  text?: string;
  tasks: TrainerTask[];
}

export interface TrainerTopic {
  id: string;
  level: TrainerLevelId;
  cefr: string;
  category: string;
  categoryTitleEn?: string;
  categoryTitleRu?: string;
  titleEn?: string;
  titleSr?: string;
  titleRu?: string;
  rule: { summaryRu: string; examples: { sr: string; ru: string }[] };
  /** Сколько упражнений показывать за прохождение темы (по умолчанию 5). */
  sessionSize?: number;
  exercises: TrainerExercise[];
}

export interface TrainerTopicMeta {
  id: string;
  level: TrainerLevelId;
  levelTitle: string;
  cefr: string;
  category: string;
  categoryTitleEn: string;
  categoryTitleRu: string;
  titleEn: string;
  titleSr: string;
  titleRu: string;
  taskCount: number;
  exerciseCount: number;
}

import manifestJson from './Grammar Trainer/json/manifest.json';

export const grammarTrainerManifest = manifestJson as TrainerManifest;

const topicModulesRaw = import.meta.glob<TrainerTopic>(
  './Grammar Trainer/json/topics/*.json'
);

export async function loadTrainerTopic(topicId: string): Promise<TrainerTopic | null> {
  const key = `./Grammar Trainer/json/topics/${topicId}.json`;
  const loader = topicModulesRaw[key];
  if (!loader) return null;
  const mod = await loader();
  const topic = (mod as unknown as { default?: TrainerTopic }).default ?? mod;
  return topic as TrainerTopic;
}

export function getTrainerTopicIds(): string[] {
  return Object.keys(topicModulesRaw)
    .map((k) => k.split('/').pop()!.replace('.json', ''))
    .sort();
}

export async function loadAllTrainerTopicMetas(): Promise<TrainerTopicMeta[]> {
  const entries = Object.entries(topicModulesRaw).sort(([a], [b]) => a.localeCompare(b));
  const topics = await Promise.all(entries.map(async ([, loader]) => {
    const mod = await loader();
    const t = ((mod as unknown as { default?: TrainerTopic }).default ?? mod) as TrainerTopic;
    return t;
  }));
  const levelTitle: Record<string, string> = {
    beginner: 'Beginner',
    elementary: 'Elementary',
    'pre-intermediate': 'Pre-Intermediate',
    intermediate: 'Intermediate',
    'upper-intermediate': 'Upper-Intermediate',
    advanced: 'Advanced',
  };
  return topics.map((t) => ({
    id: t.id,
    level: t.level,
    levelTitle: levelTitle[t.level] ?? t.level,
    cefr: t.cefr,
    category: t.category,
    categoryTitleEn: t.categoryTitleEn ?? t.category,
    categoryTitleRu: t.categoryTitleRu ?? t.category,
    titleEn: t.titleEn ?? '',
    titleSr: t.titleSr ?? '',
    titleRu: t.titleRu ?? t.titleSr ?? t.id,
    taskCount: t.exercises.reduce((n, e) => n + e.tasks.length, 0),
    exerciseCount: t.exercises.length,
  }));
}

export const LEVEL_ORDER: TrainerLevelId[] = [
  'beginner',
  'elementary',
  'pre-intermediate',
  'intermediate',
  'upper-intermediate',
  'advanced',
];
export const LEVEL_LABELS: Record<TrainerLevelId, string> = {
  beginner: 'Beginner (A1)',
  elementary: 'Elementary (A2)',
  'pre-intermediate': 'Pre-Intermediate (B1)',
  intermediate: 'Intermediate (B1+)',
  'upper-intermediate': 'Upper-Intermediate (B2)',
  advanced: 'Advanced (C1)',
};
