import type { MatchExercise, Section, Theme } from '../types';
import { section0Units } from './section0';
import { section1Units } from './section1';
import { section2Units } from './section2';
import { section3Units } from './section3';
import { section4Units } from './section4';
import { section5Units } from './section5';
import { section6Units } from './section6';
import { section7Units } from './section7';
import { section8Units } from './section8';

// Color cycle for units (derived from a multi-color education palette).
const PALETTE: [string, string][] = [
  ['158 42% 42%', '158 48% 30%'], // teal green
  ['42 85% 50%', '36 85% 40%'], // golden yellow
  ['340 55% 62%', '340 55% 45%'], // pink
  ['210 45% 50%', '210 50% 37%'], // blue
  ['8 68% 58%', '8 62% 44%'], // coral red
  ['275 30% 55%', '275 35% 40%'], // purple
  ['185 45% 38%', '185 50% 28%'], // cyan teal
  ['25 80% 53%', '25 75% 40%'], // orange
];

// Every "соедини пары" exercise must have exactly 7 pairs. Authored
// exercises start with 4-5, so we top them up from the theme's own tips and
// from the other match exercises of the same unit, falling back to basic
// vocabulary. Candidates are deduplicated by normalized Serbian/Russian text.
const FALLBACK_PAIRS: { sr: string; ru: string }[] = [
  { sr: 'knjiga', ru: 'книга' },
  { sr: 'voda', ru: 'вода' },
  { sr: 'kuća', ru: 'дом' },
  { sr: 'dan', ru: 'день' },
  { sr: 'noć', ru: 'ночь' },
  { sr: 'grad', ru: 'город' },
  { sr: 'vreme', ru: 'время' },
  { sr: 'čovek', ru: 'человек' },
  { sr: 'žena', ru: 'женщина' },
  { sr: 'dete', ru: 'ребёнок' },
  { sr: 'hleb', ru: 'хлеб' },
  { sr: 'mleko', ru: 'молоко' },
  { sr: 'more', ru: 'море' },
  { sr: 'sunce', ru: 'солнце' },
  { sr: 'ruka', ru: 'рука' },
  { sr: 'noga', ru: 'нога' },
  { sr: 'glava', ru: 'голова' },
  { sr: 'put', ru: 'дорога' },
  { sr: 'posao', ru: 'работа' },
  { sr: 'škola', ru: 'школа' },
  { sr: 'prijatelj', ru: 'друг' },
  { sr: 'ljubav', ru: 'любовь' },
  { sr: 'sreća', ru: 'счастье' },
  { sr: 'zdravlje', ru: 'здоровье' },
  { sr: 'misao', ru: 'мысль' },
  { sr: 'reč', ru: 'слово' },
  { sr: 'pesma', ru: 'песня' },
  { sr: 'priča', ru: 'рассказ' },
  { sr: 'istina', ru: 'правда' },
];

function normalizePairText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.!?,;:…]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isShortPair(pair: { sr: string; ru: string }): boolean {
  const srText = normalizePairText(pair.sr);
  const ruText = normalizePairText(pair.ru);
  if (!srText || !ruText) return false;
  // Full sentences and exclamations make poor matching cards.
  if (/[!?,;]/.test(srText)) return false;
  if (srText.split(' ').length > 3) return false;
  if (srText.length > 24) return false;
  return true;
}

/** True when `needle` occurs in `haystack` as a sequence of whole words. */
function containsPhrase(haystack: string, needle: string): boolean {
  const words = haystack.split(' ');
  const phrase = needle.split(' ');
  if (phrase.length > words.length) return false;
  for (let i = 0; i + phrase.length <= words.length; i++) {
    if (phrase.every((word, j) => words[i + j] === word)) return true;
  }
  return false;
}

function conflictsWithPair(
  candidate: { sr: string; ru: string },
  existing: { sr: string; ru: string }[]
): boolean {
  const srText = normalizePairText(candidate.sr);
  const ruText = normalizePairText(candidate.ru);
  return existing.some((pair) => {
    const existingSr = normalizePairText(pair.sr);
    const existingRu = normalizePairText(pair.ru);
    if (srText === existingSr || ruText === existingRu) return true;
    return (
      containsPhrase(existingSr, srText) ||
      containsPhrase(srText, existingSr) ||
      containsPhrase(existingRu, ruText) ||
      containsPhrase(ruText, existingRu)
    );
  });
}

function uniquePairs(pairs: { sr: string; ru: string }[]): { sr: string; ru: string }[] {
  const seenSr = new Set<string>();
  const seenRu = new Set<string>();
  const out: { sr: string; ru: string }[] = [];
  for (const pair of pairs) {
    const srText = normalizePairText(pair.sr);
    const ruText = normalizePairText(pair.ru);
    if (seenSr.has(srText) || seenRu.has(ruText)) continue;
    seenSr.add(srText);
    seenRu.add(ruText);
    out.push(pair);
  }
  return out;
}

function withSevenPairs(units: Theme[]): Theme[] {
  // Curated pairs from every match exercise in the module: the best source of
  // extra vocabulary, because they are already authored and level-appropriate.
  const sectionPairs = uniquePairs(
    units.flatMap((unit) =>
      unit.lessons.flatMap((lesson) =>
        lesson.exercises.flatMap((exercise) =>
          exercise.type === 'match' ? exercise.pairs : []
        )
      )
    )
  );
  const tipPairs = uniquePairs(
    units.flatMap((unit) => unit.tips.flatMap((tip) => tip.examples))
  );

  // Track how often each pair was added so far. Picking the least-used pairs
  // spreads the extra vocabulary across lessons instead of repeating the same
  // first few pairs in every exercise.
  const usage = new Map<string, number>();

  const fillFrom = (pool: { sr: string; ru: string }[], pairs: { sr: string; ru: string }[]) => {
    const candidates = pool
      .map((pair, index) => ({ pair, index, used: usage.get(normalizePairText(pair.sr)) ?? 0 }))
      .sort((a, b) => a.used - b.used || a.index - b.index);

    for (const { pair } of candidates) {
      if (pairs.length >= 7) break;
      if (!isShortPair(pair)) continue;
      if (conflictsWithPair(pair, pairs)) continue;
      pairs.push({ ...pair });
      const key = normalizePairText(pair.sr);
      usage.set(key, (usage.get(key) ?? 0) + 1);
    }
  };

  return units.map((unit) => {
    const lessons = unit.lessons.map((lesson) => ({
      ...lesson,
      exercises: lesson.exercises.map((exercise) => {
        if (exercise.type !== 'match') return exercise;

        const pairs = exercise.pairs.map((pair) => ({ ...pair }));

        fillFrom(sectionPairs, pairs);
        if (pairs.length < 7) fillFrom(FALLBACK_PAIRS, pairs);
        if (pairs.length < 7) fillFrom(tipPairs, pairs);

        return { ...exercise, pairs: pairs.slice(0, 7) } satisfies MatchExercise;
      }),
    }));

    return { ...unit, lessons };
  });
}

function withColors(units: Section['units'], offset: number): Section['units'] {
  return units.map((u, i) => {
    const [color, colorDeep] = PALETTE[(i + offset) % PALETTE.length];
    return { ...u, color, colorDeep };
  });
}

function prepareUnits(units: Section['units'], offset: number): Section['units'] {
  return withColors(withSevenPairs(units), offset);
}

const s1 = prepareUnits(section0Units, 0);
const s2 = prepareUnits(section1Units, 1);
const s3 = prepareUnits(section2Units, 2);
const s4 = prepareUnits(section3Units, 3);
const s5 = prepareUnits(section4Units, 4);
const s6 = prepareUnits(section5Units, 5);
const s7 = prepareUnits(section6Units, 6);
const s8 = prepareUnits(section7Units, 7);
const s9 = prepareUnits(section8Units, 8);

export const sections: Section[] = [
  {
    id: 'section-0',
    index: 0,
    titleRu: 'Модуль 1',
    cefr: 'A0',
    descriptionRu: 'Фонетический код и две азбуки: звук = буква, ударение, чтение',
    units: s1,
  },
  {
    id: 'section-1',
    index: 1,
    titleRu: 'Модуль 2',
    cefr: 'A1',
    descriptionRu: 'Скелет языка: jesam/imati, род, местоимения, se-глаголы, u/na + Lok/Akz',
    units: s2,
  },
  {
    id: 'section-2',
    index: 2,
    titleRu: 'Модуль 3',
    cefr: 'A1→A2',
    descriptionRu: 'Презент: три спряжения; падежная машина: все 7 падежей как система',
    units: s3,
  },
  {
    id: 'section-3',
    index: 3,
    titleRu: 'Модуль 4',
    cefr: 'A2',
    descriptionRu: 'Время и вид: perfekt, futur I, видовая пара, imperativ, аорист',
    units: s4,
  },
  {
    id: 'section-4',
    index: 4,
    titleRu: 'Модуль 5',
    cefr: 'B1',
    descriptionRu: 'Kondicional, причастия и деепричастия, пассив, se-глаголы, предлоги и связи',
    units: s5,
  },
  {
    id: 'section-5',
    index: 5,
    titleRu: 'Модуль 6',
    cefr: 'B1→B2',
    descriptionRu: 'Косвенная речь, koji/čiji, связки, порядок слов и клитики, письмо и дискуссия',
    units: s6,
  },
  {
    id: 'section-6',
    index: 6,
    titleRu: 'Модуль 7',
    cefr: 'B2',
    descriptionRu: 'Два стандарта: ekavica/ijekavica; словообразование; стили и регистры речи; фразеологизмы',
    units: s7,
  },
  {
    id: 'section-7',
    index: 7,
    titleRu: 'Модуль 8',
    cefr: 'B2→C1',
    descriptionRu: 'Мнение и оценка, аргументация, эмоции и гипотетика (kondicional II)',
    units: s8,
  },
  {
    id: 'section-8',
    index: 8,
    titleRu: 'Модуль 9',
    cefr: 'C1',
    descriptionRu: 'Культура речи и норма, живой дискурс, культурные коды, итоговая беглость',
    units: s9,
  },
];

// Flattened lookup helpers --------------------------------------------------

export interface LessonLocation {
  sectionIndex: number;
  unitIndex: number;
  lessonIndex: number;
  theme: Section['units'][number];
}

/** Ordered list of all playable lessons across all sections. */
export const allLessons: LessonLocation[] = [];
sections.forEach((sec, sectionIndex) => {
  sec.units.forEach((theme, unitIndex) => {
    theme.lessons.forEach((_, lessonIndex) => {
      allLessons.push({ sectionIndex, unitIndex, lessonIndex, theme });
    });
  });
});

const lessonById = new Map<string, LessonLocation>(
  allLessons.map((loc) => [loc.theme.lessons[loc.lessonIndex].id, loc])
);

export function findLesson(lessonId: string): LessonLocation | null {
  return lessonById.get(lessonId) ?? null;
}

/** First lesson in global order that is not yet completed (hidden excluded). */
export function findNextLessonId(completedLessons: string[]): string | null {
  for (const loc of allLessons) {
    const lesson = loc.theme.lessons[loc.lessonIndex];
    if (lesson.hidden) continue;
    if (!completedLessons.includes(lesson.id)) return lesson.id;
  }
  return null;
}

/** First incomplete lesson inside a section (1-based section.index), if any. */
export function firstIncompleteInSection(sectionIndex: number, completedLessons: string[]): string | null {
  const section = sections.find((s) => s.index === sectionIndex);
  if (!section) return null;
  for (const unit of section.units) {
    for (const lesson of unit.lessons) {
      if (lesson.hidden) continue;
      if (!completedLessons.includes(lesson.id)) return lesson.id;
    }
  }
  return null;
}
