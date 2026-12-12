// Словарь для вкладки «Слова». Парсит текстовые файлы из src/data/vocab/.
// Формат (единый для всех тем):
//   # Тема: 🍎 Название темы
//   srpska reč - русский перевод [| Пример. — Перевод примера.] [| A1]
// Допускается и длинное тире вместо дефиса: «reč — перевод».
// Уровень необязателен для старых строк; новые словарные файлы должны иметь A1–C1.
// Данные собираются скриптом scripts/build_vocab.py:
//   • сербско-русские_пары.txt — ядро (collection: 'core');
//   • еще-больше-слов.txt — дополнительные слова (collection: 'extra').

import { isCognate } from '../lib/cognates';

export type VocabCollection = 'core' | 'extra';
export type VocabLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

const VOCAB_LEVELS = new Set<VocabLevel>(['A1', 'A2', 'B1', 'B2', 'C1']);

function isVocabLevel(value: string): value is VocabLevel {
  return VOCAB_LEVELS.has(value as VocabLevel);
}

export interface VocabWord {
  /** Уникальный id: тема + сербское слово. */
  id: string;
  sr: string;
  ru: string;
  example?: string;
  /** Приблизительный учебный уровень слова; для теста словарного запаса. */
  level?: VocabLevel;
  /** Когнат: сербское слово и перевод сходны корнем (эвристика, см. lib/cognates.ts). */
  cognate: boolean;
}

export interface VocabTheme {
  id: string;
  titleRu: string;
  description?: string;
  collection: VocabCollection;
  words: VocabWord[];
}

/** Пометки, с которых начинается словарная статья, а не перевод. */
const DICTIONARY_TAGS = new Set([
  'грам', 'карт', 'физ', 'мед', 'хим', 'мат', 'биол', 'ист', 'лит', 'муз',
  'спорт', 'воен', 'юр', 'экон', 'филос', 'психол', 'анат', 'бот', 'зоол',
  'геог', 'геол', 'тех', 'жарг', 'диал', 'вульг', 'разг', 'книжн', 'устар',
  'поэт', 'см', 'тж', 'мн', 'ед', 'сов', 'несов', 'перех', 'неперех',
]);

function slugify(title: string, index: number): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  return `${index}-${slug || 'tema'}`;
}

/** Отбрасывает заголовки-схемы, обрывки и строки без пары. */
function isValidPair(sr: string, ru: string, isPhrases: boolean): boolean {
  if (!sr || !ru) return false;
  if (sr.includes(' + ')) return false;
  if (/\d/.test(sr)) return false;
  if (!isPhrases && /[.!?…]/.test(sr)) return false;
  // Помета — это только первое слово многословной статьи («мед. воспаление»).
  // Одиночный перевод, совпавший с пометой («спорт», «поэт»), — не мусор.
  const firstToken = ru.split(/\s+/)[0]?.toLowerCase() ?? '';
  if (DICTIONARY_TAGS.has(firstToken) && ru.trim().split(/\s+/).length > 1) return false;
  if (!/[a-zA-ZčćžšđČĆŽŠĐ]/.test(sr)) return false;
  if (!/[а-яёА-ЯЁ]/.test(ru)) return false;
  if (/[A-Za-z]/.test(ru)) return false;
  return true;
}

/** Ищет разделитель пары: сначала « - », затем « — ». */
function splitPair(line: string): { sr: string; rest: string } | null {
  const dash = line.indexOf(' - ');
  if (dash > 0) return { sr: line.slice(0, dash).trim(), rest: line.slice(dash + 3).trim() };
  const emDash = line.indexOf(' — ');
  if (emDash > 0) return { sr: line.slice(0, emDash).trim(), rest: line.slice(emDash + 3).trim() };
  return null;
}

function parseFile(raw: string, collection: VocabCollection): VocabTheme[] {
  const themes: VocabTheme[] = [];
  let current: VocabTheme | null = null;

  const idCounts = new Map<string, number>();

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('#')) {
      const header = trimmed.replace(/^#+\s*/, '');
      if (header.startsWith('Тема:')) {
        const title = header.slice('Тема:'.length).trim();
        current = {
          id: `${collection}-${slugify(title, themes.length)}`,
          titleRu: title,
          collection,
          words: [],
        };
        themes.push(current);
      } else if (header.startsWith('Описание:') && current) {
        current.description = header.slice('Описание:'.length).trim();
      } else if (/^##/.test(trimmed) && header) {
        // заголовок вида «### Название темы (123)»
        const title = header.replace(/\s*\(\d+\)\s*$/, '').trim();
        current = {
          id: `${collection}-${slugify(title, themes.length)}`,
          titleRu: title,
          collection,
          words: [],
        };
        themes.push(current);
      }
      continue;
    }

    if (!current) continue;

    const pair = splitPair(trimmed);
    if (!pair) continue;
    const { sr } = pair;
    let rest = pair.rest;

    let example: string | undefined;
    let level: VocabLevel | undefined;
    const exSep = rest.indexOf(' | ');
    if (exSep !== -1) {
      const tail = rest.slice(exSep + 3).trim();
      const levelSep = tail.lastIndexOf(' | ');
      const tailEnd = levelSep === -1 ? tail : tail.slice(levelSep + 3).trim();
      if (isVocabLevel(tailEnd)) {
        level = tailEnd;
        if (levelSep !== -1) example = tail.slice(0, levelSep).trim();
      } else {
        example = tail;
      }
      rest = rest.slice(0, exSep).trim();
    }
    if (!isValidPair(sr, rest, current.titleRu.includes('Разговорные фразы'))) continue;

    // Омонимы (одно слово, разные переводы) остаются отдельными статьями,
    // поэтому id получает суффикс: первый сохраняет прежний id (прогресс жив).
    const baseId = `${current.id}:${sr}`;
    const seenTimes = (idCounts.get(baseId) ?? 0) + 1;
    idCounts.set(baseId, seenTimes);
    const id = seenTimes === 1 ? baseId : `${baseId}#${seenTimes}`;

    current.words.push({ id, sr, ru: rest, example, level, cognate: isCognate(sr, rest) });
  }

  return themes.filter((t) => t.words.length > 0);
}

const files = import.meta.glob('./vocab/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const EXTRA_FILE = '02_Ещё_больше_слов.txt';

export const vocabThemes: VocabTheme[] = Object.entries(files)
  .filter(([path]) => !path.endsWith('00-primer.txt'))
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, raw]) =>
    parseFile(raw, path.endsWith(EXTRA_FILE) ? 'extra' : 'core'),
  );

export const coreVocabThemes: VocabTheme[] = vocabThemes.filter(
  (t) => t.collection === 'core',
);

export const extraVocabThemes: VocabTheme[] = vocabThemes.filter(
  (t) => t.collection === 'extra',
);

export const allVocabWords: VocabWord[] = vocabThemes.flatMap((t) => t.words);

export const coreVocabWords: VocabWord[] = coreVocabThemes.flatMap((t) => t.words);

export const extraVocabWords: VocabWord[] = extraVocabThemes.flatMap((t) => t.words);

/** Когнаты из ядра — лёгкий старт: «тот же корень, другая прошивка». */
export const coreCognateWords: VocabWord[] = coreVocabWords.filter((w) => w.cognate);
