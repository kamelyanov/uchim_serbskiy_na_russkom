import type { Exercise } from '../types';
import { allLessons, sections } from '../data';
import { grammarTopicForLesson } from '../data/grammar-map';

export interface MarathonPlan {
  /** The 15 randomly picked exercises for this round. */
  exercises: Exercise[];
  /** Incomplete lesson ids inside the range (first one is completed per round). */
  lessonsToComplete: string[];
  /** Total exercises available in the range. */
  available: number;
  sectionTitle: string;
  /** Section this marathon was started from (unlocked on completion). */
  sectionIndex: number;
  cefr: string;
  /** Accent colors from the target section's first unit. */
  color: string;
  colorDeep: string;
}

function shuffle<T>(input: T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Build a marathon round: 15 random exercises from all lessons between the
 * user's current progress position and the end of the target section.
 */
export function buildMarathon(
  sectionIndex: number,
  completed: string[],
  count = 15
): MarathonPlan | null {
  const target = sections.find((s) => s.index === sectionIndex);
  if (!target || target.units.length === 0) return null;

  // Позиция целевой секции в массиве (loc.sectionIndex — array-индекс,
  // а sectionIndex — её поле index; раньше тут была путаница и марафон
  // захватывал упражнения следующего модуля).
  const targetPos = sections.indexOf(target);

  // Last global index that belongs to the target section (range end).
  let endIdx = -1;
  allLessons.forEach((loc, i) => {
    if (loc.sectionIndex <= targetPos) endIdx = i;
  });
  if (endIdx < 0) return null;

  // First incomplete lesson in global order (progress position).
  let startIdx = allLessons.findIndex(
    (loc) => !completed.includes(loc.theme.lessons[loc.lessonIndex].id)
  );
  if (startIdx === -1) startIdx = 0;

  const from = Math.min(startIdx, endIdx);
  const pool: Exercise[] = [];
  const lessonsToComplete: string[] = [];
  for (const loc of allLessons.slice(from, endIdx + 1)) {
    const lesson = loc.theme.lessons[loc.lessonIndex];
    if (lesson.hidden) continue;
    pool.push(...lesson.exercises);
    if (!completed.includes(lesson.id)) lessonsToComplete.push(lesson.id);
  }

  return {
    exercises: shuffle(pool).slice(0, count),
    lessonsToComplete,
    available: pool.length,
    sectionTitle: target.titleRu,
    sectionIndex,
    cefr: target.cefr,
    color: target.units[0].color,
    colorDeep: target.units[0].colorDeep,
  };
}

/** Минимум ошибок по теме, чтобы она считалась «слабой». */
const WEAK_THRESHOLD = 2;
/** Сколько слабых тем берём в один персональный марафон. */
const WEAK_TOPICS_MAX = 3;

/**
 * Персональный марафон: упражнения из уроков, привязанных к самым ошибочным
 * грамматическим темам пользователя (errorStats). Уроки не засчитываются
 * и модули не разблокируются — это чистая тренировка.
 */
export function buildWeakMarathon(
  errorStats: Record<string, number>,
  count = 15
): MarathonPlan | null {
  const weakTopics = Object.entries(errorStats)
    .filter(([, n]) => n >= WEAK_THRESHOLD)
    .sort((a, b) => b[1] - a[1])
    .slice(0, WEAK_TOPICS_MAX)
    .map(([topic]) => topic);
  if (weakTopics.length === 0) return null;

  const pool: Exercise[] = [];
  for (const loc of allLessons) {
    const lesson = loc.theme.lessons[loc.lessonIndex];
    if (lesson.hidden) continue;
    const topic = grammarTopicForLesson(lesson.id);
    if (topic && weakTopics.includes(topic)) pool.push(...lesson.exercises);
  }
  if (pool.length === 0) return null;

  return {
    exercises: shuffle(pool).slice(0, count),
    lessonsToComplete: [],
    available: pool.length,
    sectionTitle: 'Слабые места',
    sectionIndex: -1,
    cefr: '',
    color: '275 30% 55%',
    colorDeep: '275 35% 40%',
  };
}
