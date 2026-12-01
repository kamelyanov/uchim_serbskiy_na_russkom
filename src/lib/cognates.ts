// Когнаты: сербское слово и русский перевод «похожи» — тот же корень.
// Эвристика: русская часть транслитерируется в сербскую латиницу и
// сравнивается с сербской по нормированному расстоянию Левенштейна.

const RU_TO_SR_LATIN: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'ž', з: 'z',
  и: 'i', й: 'j', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', ш: 'š', щ: 'š',
  ъ: '', ы: 'i', ь: '', э: 'e', ю: 'ju', я: 'ja',
};

function ruToSrLatin(text: string): string {
  return text
    .toLowerCase()
    .split('')
    .map((ch) => RU_TO_SR_LATIN[ch] ?? ch)
    .join('')
    .replace(/[^a-zčćžšđ]/g, '');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const prev = Array.from({ length: n + 1 }, (_, j) => j);
  const curr = Array.from({ length: n + 1 }, () => 0);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev.splice(0, n + 1, ...curr);
  }
  return prev[n];
}

/** Первое «слово» из словарной записи (без вариантов через запятую/«/»). */
function firstToken(text: string): string {
  return text.split(/[,;/(]/)[0]?.trim() ?? '';
}

/**
 * Считает пару когнатами: сербское слово и первый русский перевод сходны.
 * Короткие слова (<3 букв) исключаем — слишком много ложных совпадений.
 */
export function isCognate(sr: string, ru: string): boolean {
  const srNorm = firstToken(sr).toLowerCase().replace(/[^a-zčćžšđ]/g, '');
  const ruLat = ruToSrLatin(firstToken(ru));
  if (srNorm.length < 3 || ruLat.length < 3) return false;
  const dist = levenshtein(srNorm, ruLat);
  const sim = 1 - dist / Math.max(srNorm.length, ruLat.length);
  return sim >= 0.6;
}
