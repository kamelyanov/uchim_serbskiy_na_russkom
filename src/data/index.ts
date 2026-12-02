import type { Section } from '../types';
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

function withColors(units: Section['units'], offset: number): Section['units'] {
  return units.map((u, i) => {
    const [color, colorDeep] = PALETTE[(i + offset) % PALETTE.length];
    return { ...u, color, colorDeep };
  });
}

const s1 = withColors(section0Units, 0);
const s2 = withColors(section1Units, 1);
const s3 = withColors(section2Units, 2);
const s4 = withColors(section3Units, 3);
const s5 = withColors(section4Units, 4);
const s6 = withColors(section5Units, 5);
const s7 = withColors(section6Units, 6);
const s8 = withColors(section7Units, 7);
const s9 = withColors(section8Units, 8);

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
    cefr: 'B1',
    descriptionRu: 'Обсуждайте более сложные темы',
    units: s7,
  },
  {
    id: 'section-7',
    index: 7,
    titleRu: 'Модуль 8',
    cefr: 'B2',
    descriptionRu: 'Говорите об абстрактных чувствах и мнениях',
    units: s8,
  },
  {
    id: 'section-8',
    index: 8,
    titleRu: 'Модуль 9',
    cefr: 'B2',
    descriptionRu: 'Уверенно общайтесь даже на более узкие темы',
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

/** First lesson in global order that is not yet completed. */
export function findNextLessonId(completedLessons: string[]): string | null {
  for (const loc of allLessons) {
    const id = loc.theme.lessons[loc.lessonIndex].id;
    if (!completedLessons.includes(id)) return id;
  }
  return null;
}

/** First incomplete lesson inside a section (1-based section.index), if any. */
export function firstIncompleteInSection(sectionIndex: number, completedLessons: string[]): string | null {
  const section = sections.find((s) => s.index === sectionIndex);
  if (!section) return null;
  for (const unit of section.units) {
    for (const lesson of unit.lessons) {
      if (!completedLessons.includes(lesson.id)) return lesson.id;
    }
  }
  return null;
}
