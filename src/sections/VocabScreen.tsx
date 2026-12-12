import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpenCheck, Check, Gauge, Layers, RotateCcw, Search, X, Zap } from 'lucide-react';
import type { Script } from '../types';
import {
  allVocabWords,
  coreVocabThemes,
  coreVocabWords,
  coreCognateWords,
  extraVocabThemes,
  extraVocabWords,
  vocabThemes,
  type VocabTheme,
  type VocabWord,
} from '../data/vocab';
import { sr } from '../lib/transliterate';
import { SpeakerButton } from '../components/SpeakerButton';
import { VocabSizeTest } from '../components/VocabSizeTest';
import { cn } from '@/lib/utils';
import { shuffle } from '../lib/random';

const LESSON_MIN = 25;
const LESSON_MAX = 30;
const REINSERT_MIN = 4;
const REINSERT_MAX = 7;

// ---------------------------------------------------------------- поиск

type VocabFilter = 'all' | 'core' | 'extra' | 'cognate';

const SEARCH_FILTERS: { id: VocabFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'core', label: 'Ядро' },
  { id: 'extra', label: 'Ещё больше' },
  { id: 'cognate', label: 'Когнаты' },
];

interface VocabSearchEntry {
  word: VocabWord;
  themeTitle: string;
  collection: VocabTheme['collection'];
  /** Нормализованные сербский (латиница + кириллица) и русский варианты. */
  srNorm: string;
  srCyrNorm: string;
  ruNorm: string;
  /** Исходные формы в нижнем регистре — для точного совпадения с диакритикой. */
  srRaw: string;
  srCyrRaw: string;
}

/** Приводит текст к виду без диакритики и лишней пунктуации. */
function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[čć]/g, 'c')
    .replace(/đ/g, 'd')
    .replace(/š/g, 's')
    .replace(/ž/g, 'z')
    // Сербские кириллические буквы (ћђљњџј) вне русского диапазона а-я.
    .replace(/[^a-z0-9а-яёћђљњџј\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

let vocabSearchIndex: VocabSearchEntry[] | null = null;

/** Индекс строится один раз, при первом поиске (18k слов). */
function getVocabSearchIndex(): VocabSearchEntry[] {
  if (vocabSearchIndex) return vocabSearchIndex;
  vocabSearchIndex = vocabThemes.flatMap((theme) =>
    theme.words.map((word) => {
      const cyr = sr(word.sr, 'cyrillic');
      return {
        word,
        themeTitle: theme.titleRu,
        collection: theme.collection,
        srNorm: normalizeForSearch(word.sr),
        srCyrNorm: normalizeForSearch(cyr),
        ruNorm: normalizeForSearch(word.ru),
        srRaw: word.sr.toLowerCase(),
        srCyrRaw: cyr.toLowerCase(),
      };
    })
  );
  return vocabSearchIndex;
}

/** 0 — нет совпадения; 5 — целое слово, 3 — начало слова, 1 — внутри. */
function tokenScore(haystack: string, token: string): number {
  const at = haystack.indexOf(token);
  if (at === -1) return 0;
  const before = at === 0 ? ' ' : haystack[at - 1];
  const after = haystack[at + token.length] ?? ' ';
  return before === ' ' && after === ' ' ? 5 : before === ' ' ? 3 : 1;
}

function searchVocab(query: string, filter: VocabFilter): { total: number; items: VocabSearchEntry[] } {
  const tokens = normalizeForSearch(query).split(' ').filter(Boolean);
  if (!tokens.length) return { total: 0, items: [] };
  const rawQuery = query.trim().toLowerCase();

  const matches: { entry: VocabSearchEntry; score: number }[] = [];
  for (const entry of getVocabSearchIndex()) {
    if (filter === 'core' && entry.collection !== 'core') continue;
    if (filter === 'extra' && entry.collection !== 'extra') continue;
    if (filter === 'cognate' && !entry.word.cognate) continue;

    let score = 0;
    let matchedAll = true;
    for (const token of tokens) {
      const srScore = Math.max(
        tokenScore(entry.srNorm, token),
        tokenScore(entry.srCyrNorm, token)
      );
      const ruScore = tokenScore(entry.ruNorm, token);
      if (!srScore && !ruScore) {
        matchedAll = false;
        break;
      }
      // Сербская часть важнее перевода; точное слово-статья — ещё важнее.
      score += srScore * 2 + ruScore;
      if (entry.srNorm === token || entry.srCyrNorm === token) score += 10;
    }
    if (!matchedAll) continue;
    // Совпадение с оригиналом (с диакритикой) — выше «voda» → «vođa».
    if (entry.srRaw === rawQuery || entry.srCyrRaw === rawQuery) score += 20;
    matches.push({ entry, score });
  }

  matches.sort(
    (a, b) => b.score - a.score || a.entry.word.sr.localeCompare(b.entry.word.sr)
  );
  return { total: matches.length, items: matches.slice(0, 100).map((m) => m.entry) };
}


interface Props {
  script: Script;
  learnedWords: string[];
  initialMode?: 'themes' | 'test';
  onMarkLearned: (wordId: string) => void;
  onBack: () => void;
}

interface ThemeListProps {
  themes: VocabTheme[];
  learnedWords: string[];
  openThemeId: string | null;
  onToggle: (id: string) => void;
  onStart: (words: VocabWord[]) => void;
  onReview: (words: VocabWord[]) => void;
}

function ThemeList({
  themes,
  learnedWords,
  openThemeId,
  onToggle,
  onStart,
  onReview,
}: ThemeListProps) {
  return (
    <div className="space-y-2">
      {themes.map((theme) => {
        const learned = theme.words.filter((w) => learnedWords.includes(w.id)).length;
        const open = openThemeId === theme.id;
        return (
          <div
            key={theme.id}
            className={cn(
              'overflow-hidden rounded-xl border border-border bg-card transition-colors',
              open && 'border-[hsl(var(--primary))]'
            )}
          >
            <button
              type="button"
              onClick={() => onToggle(theme.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left hover:bg-secondary"
            >
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-medium">{theme.titleRu}</span>
                {theme.description && (
                  <span className="block truncate text-[13px] text-muted-foreground">
                    {theme.description}
                  </span>
                )}
              </span>
              <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
                {learned}/{theme.words.length}
              </span>
            </button>
            {open && (
              <div className="flex flex-col gap-2 border-t border-border px-4 py-3">
                <button
                  type="button"
                  onClick={() => onStart(theme.words)}
                  className="btn-push btn-gradient w-full px-4 py-2.5 text-[15px] font-medium uppercase tracking-wide"
                >
                  Начать изучение темы
                </button>
                <button
                  type="button"
                  disabled={learned === 0}
                  onClick={() => onReview(theme.words)}
                  className="btn-push flex w-full items-center justify-center gap-2 border border-[hsl(var(--gold-deep))] bg-[hsl(var(--gold))] px-4 py-2.5 text-center text-[15px] font-medium uppercase leading-snug tracking-wide text-[hsl(var(--ink))] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Повторить слова темы
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function VocabScreen({ script, learnedWords, initialMode = 'themes', onMarkLearned, onBack }: Props) {
  const [mode, setMode] = useState<'themes' | 'session' | 'test'>(initialMode);
  const [openThemeId, setOpenThemeId] = useState<string | null>(null);
  const [pool, setPool] = useState<VocabWord[]>([]);
  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [dir, setDir] = useState<'sr2ru' | 'ru2sr'>('sr2ru');
  const [sessionLearned, setSessionLearned] = useState(0);
  const [reviewIds, setReviewIds] = useState<Set<string>>(new Set());
  // свайп карточки: вправо — «знаю», влево — «не знаю»
  const [dragX, setDragX] = useState(0);
  const [hintSwipe, setHintSwipe] = useState(false);
  const [exitDir, setExitDir] = useState<'left' | 'right' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState<VocabFilter>('all');
  const dragRef = useRef<{ startX: number; dx: number; moved: boolean } | null>(null);

  // Блокировка «резинового» скролла iOS Safari при свайпе карточки:
  // пока экран сессии не скроллится (контент влезает), гасим touchmove.
  // overscroll-behavior не покрывает старые Safari и жест с touch-pan-y.
  useEffect(() => {
    if (mode !== 'session') return;
    const prevent = (e: TouchEvent) => {
      const el = document.scrollingElement;
      if (el && el.scrollHeight <= window.innerHeight + 1) e.preventDefault();
    };
    document.addEventListener('touchmove', prevent, { passive: false });
    return () => document.removeEventListener('touchmove', prevent);
  }, [mode]);

  const total = pool.length;
  const done = mode === 'session' && queue.length === 0;
  const current = queue[0];

  const startSession = (words: VocabWord[]) => {
    if (!words.length) return;
    const count = Math.min(
      LESSON_MIN + Math.floor(Math.random() * (LESSON_MAX - LESSON_MIN + 1)),
      words.length
    );
    // сначала невыученные, выученные — добором
    const fresh = shuffle(words.filter((w) => !learnedWords.includes(w.id)));
    const rest = shuffle(words.filter((w) => learnedWords.includes(w.id)));
    const lesson = [...fresh, ...rest].slice(0, count);
    setPool(lesson);
    setQueue(shuffle(lesson));
    setRevealed(false);
    setDir(Math.random() < 0.5 ? 'sr2ru' : 'ru2sr');
    setSessionLearned(0);
    setReviewIds(new Set());
    setDragX(0);
    setHintSwipe(true);
    setMode('session');
    window.scrollTo({ top: 0 });
  };

  // повторение: в урок попадают только уже выученные слова
  const startReview = (words: VocabWord[]) => {
    const learned = words.filter((w) => learnedWords.includes(w.id));
    if (!learned.length) return;
    startSession(learned);
  };

  const answer = (known: boolean) => {
    if (!current) return;
    const rest = queue.slice(1);
    if (known) {
      onMarkLearned(current.id);
      setSessionLearned((n) => n + 1);
      setQueue(rest);
    } else {
      setReviewIds((s) => new Set(s).add(current.id));
      const at = Math.min(
        rest.length,
        REINSERT_MIN + Math.floor(Math.random() * (REINSERT_MAX - REINSERT_MIN + 1))
      );
      rest.splice(at, 0, current);
      setQueue(rest);
    }
    setRevealed(false);
    setDragX(0);
    setExitDir(null);
    setDir(Math.random() < 0.5 ? 'sr2ru' : 'ru2sr');
  };

  const SWIPE_THRESHOLD = 100;
  const TINT_THRESHOLD = 14; // цвет стороны появляется почти сразу при свайпе

  // за порогом карточка начинает растворяться — видно, что можно отпускать
  const tintSide = dragX >= TINT_THRESHOLD ? 'right' : dragX <= -TINT_THRESHOLD ? 'left' : null;
  const swipeSide = dragX >= SWIPE_THRESHOLD ? 'right' : dragX <= -SWIPE_THRESHOLD ? 'left' : null;
  const overshoot = Math.max(0, Math.abs(dragX) - SWIPE_THRESHOLD);
  const flyOpacity = swipeSide ? Math.max(0, 1 - overshoot / (SWIPE_THRESHOLD * 0.5)) : 1;

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { startX: e.clientX, dx: 0, moved: false };
    setHintSwipe(false);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    d.dx = e.clientX - d.startX;
    if (Math.abs(d.dx) > 8) d.moved = true;
    setDragX(d.dx);
  };
  const onPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (Math.abs(d.dx) >= SWIPE_THRESHOLD) {
      // карточка «прошла точку переключения»: улетает в сторону свайпа
      const dir = d.dx > 0 ? 'right' : 'left';
      setDragX(d.dx);
      setExitDir(dir);
      window.setTimeout(() => answer(dir === 'right'), 180);
    } else {
      setDragX(0);
    }
  };
  const onCardClick = () => {
    if (dragRef.current?.moved) return;
    setHintSwipe(false);
    setRevealed(true);
  };

  const exitSession = () => {
    setMode('themes');
    setQueue([]);
  };

  const learnedCount = useMemo(() => learnedWords.length, [learnedWords]);

  const searchActive = searchQuery.trim().length >= 2;
  const searchResults = useMemo(
    () => (searchActive ? searchVocab(searchQuery, searchFilter) : null),
    [searchActive, searchQuery, searchFilter]
  );

  if (mode === 'test') {
    return <VocabSizeTest script={script} words={allVocabWords} onClose={() => setMode('themes')} />;
  }

  // ---------------------------------------------------------------- session

  if (mode === 'session' && !done) {
    return (
      <div className="mx-auto flex h-[calc(100dvh-6.5rem)] min-h-0 w-full max-w-xl lg:max-w-4xl flex-col px-4">
        <div className="flex items-center gap-3 pt-4 pb-2">
          <button
            type="button"
            onClick={exitSession}
            aria-label="Завершить урок"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="h-4 flex-1 overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-valuenow={total ? Math.round(((total - queue.length) / total) * 100) : 0}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[hsl(var(--primary))] transition-all duration-300"
              style={{
                width: `${total ? ((total - queue.length) / total) * 100 : 0}%`,
              }}
            />
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            {total - queue.length}/{total}
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center py-4">
          <p className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {dir === 'sr2ru' ? 'сербский → русский' : 'русский → сербский'}
            {current?.cognate && (
              <span className="ml-2 text-[hsl(var(--gold-deep))]">· когнат</span>
            )}
          </p>
        <div className="relative mx-auto h-1/2 w-full max-w-[545px]">
          {current && (
            <SpeakerButton
              text={current.sr}
              rate={0.8}
              className="absolute right-3 top-3 z-10 border border-border bg-card"
            />
          )}
          <button
            key={current?.id}
            type="button"
            onClick={onCardClick}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              dragRef.current = null;
              setDragX(0);
            }}
            className={cn(
              'flex h-full min-h-[220px] w-full mx-auto cursor-pointer touch-pan-y flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card px-6 py-8 text-center select-none',
              revealed && 'cursor-default',
              hintSwipe && !revealed && !dragX && 'hint-swipe',
              !exitDir && 'card-enter',
              exitDir
                ? 'transition-all duration-200 ease-out'
                : dragX
                  ? 'transition-none'
                  : 'transition-transform duration-200 ease-out'
            )}
            style={
              exitDir
                ? {
                    transform: `translateX(${exitDir === 'right' ? '130%' : '-130%'}) rotate(${exitDir === 'right' ? 18 : -18}deg)`,
                    opacity: 0,
                  }
                : dragX
                  ? (() => {
                      const side = tintSide;
                      const colorVar = side === 'right' ? 'success' : side === 'left' ? 'error' : null;
                      // 0 → только начало свайпа, 1 → у порога перелёта:
                      // кольцо толще и непрозрачнее, заливка плотнеет
                      const t = Math.min(1, Math.max(0, (Math.abs(dragX) - TINT_THRESHOLD) / (SWIPE_THRESHOLD - TINT_THRESHOLD)));
                      const ringW = 2 + Math.round(t * 3); // 2 → 5px
                      const ringA = 0.35 + t * 0.35;
                      const fillA = t * 0.16;
                      return {
                        transform: `translateX(${dragX}px) rotate(${dragX / 18}deg) scale(${swipeSide ? 0.96 : 1})`,
                        opacity: flyOpacity,
                        boxShadow: colorVar
                          ? [
                              `0 0 0 ${ringW}px hsl(var(--${colorVar}) / ${ringA})`,
                              `inset 0 0 0 9999px hsl(var(--${colorVar}) / ${fillA})`,
                              swipeSide ? `0 6px 16px hsl(var(--${colorVar}) / 0.25)` : '',
                            ]
                              .filter(Boolean)
                              .join(', ')
                          : undefined,
                      };
                    })()
                  : undefined
            }
          >
            <span className="flex flex-1 items-center justify-center overflow-hidden font-display text-3xl leading-snug">
              {current && sr(dir === 'sr2ru' ? current.sr : current.ru, script)}
            </span>
            <span className="flex h-24 w-full flex-col items-center justify-center gap-1 overflow-hidden">
              {revealed && current ? (
                <>
                  <span className="block font-display text-2xl leading-snug text-[hsl(var(--primary))]">
                    {sr(dir === 'sr2ru' ? current.ru : current.sr, script)}
                  </span>
                  {current.example && (
                    <span className="block text-xs font-semibold leading-snug text-muted-foreground">
                      {sr(current.example, script)}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-xs font-semibold text-muted-foreground/70">
                  Нажми, чтобы увидеть перевод · свайп вправо — знаю, влево — нет
                </span>
              )}
            </span>
          </button>
        </div>
        </div>

        <div className="sticky bottom-0 -mx-5 bg-background px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {revealed ? (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => answer(false)}
                className="btn-push flex flex-1 items-center justify-center gap-2 border border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] px-6 py-3.5 font-medium text-[hsl(var(--error))]"
              >
                <RotateCcw className="h-5 w-5" aria-hidden="true" />
                Не знаю
              </button>
              <button
                type="button"
                onClick={() => answer(true)}
                className="btn-push flex flex-1 items-center justify-center gap-2 bg-[hsl(var(--success))] px-6 py-3.5 font-medium text-white"
              >
                <Check className="h-5 w-5" aria-hidden="true" />
                Знаю
              </button>
            </div>
          ) : (
            <p className="flex h-[52px] items-center justify-center text-center font-medium text-muted-foreground">
              Вспомни перевод и нажми на карточку
            </p>
          )}
          <div className="mt-4 border-t-2 border-border" aria-hidden="true" />
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------ session end

  if (mode === 'session' && done) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-xl lg:max-w-4xl flex-col items-center justify-center gap-5 px-6 text-center">
        <BookOpenCheck className="h-16 w-16 text-[hsl(var(--primary))]" aria-hidden="true" />
        <h2 className="font-display text-2xl">Урок завершён!</h2>
        <p className="font-semibold text-muted-foreground">
          Слов в уроке: {total} · отмечено «знаю»: {sessionLearned} · на изучении:{' '}
          {reviewIds.size}
        </p>
        <div className="flex w-full max-w-xs flex-col gap-3">
          <button
            type="button"
            className="btn-push btn-gradient px-6 py-3"
            onClick={() => startSession(pool)}
          >
            Повторить ещё раз
          </button>
          <button
            type="button"
            className="btn-push bg-secondary px-6 py-3 text-secondary-foreground"
            onClick={exitSession}
          >
            К темам
          </button>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------- themes

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <div className="sticky top-11 z-40 mb-3">
      <header className="section-title pointer-events-auto relative z-10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="К урокам"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-display text-2xl text-[hsl(var(--primary))]">Слова</h1>
          <span className="ml-auto text-sm font-medium text-muted-foreground">
            выучено: {learnedCount}
          </span>
        </div>
      </header>
      </div>

      <div className="relative mb-3">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск по сербскому или русскому…"
          aria-label="Поиск по словарю"
          className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-9 text-[15px] outline-none transition-colors placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))] [&::-webkit-search-cancel-button]:hidden"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Очистить поиск"
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {searchActive && searchResults ? (
        <section aria-label="Результаты поиска">
          <div className="mb-3 flex flex-wrap gap-2">
            {SEARCH_FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSearchFilter(id)}
                aria-pressed={searchFilter === id}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  searchFilter === id
                    ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]'
                    : 'bg-secondary text-secondary-foreground hover:bg-muted'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="mb-2 text-xs font-medium text-muted-foreground" aria-live="polite">
            {searchResults.total === 0
              ? 'Ничего не найдено'
              : `Найдено: ${searchResults.total.toLocaleString('ru-RU')}`}
            {searchResults.total > searchResults.items.length && ' · показаны первые 100'}
          </p>

          {searchResults.total === 0 ? (
            <div className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
              Попробуйте другое слово — сербское (латиницей или кириллицей) или русское.
            </div>
          ) : (
            <ul className="space-y-2">
              {searchResults.items.map(({ word, themeTitle, collection }) => {
                const learned = learnedWords.includes(word.id);
                return (
                  <li
                    key={word.id}
                    className="flex select-none items-start gap-2 rounded-xl border border-border bg-card px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-display text-lg leading-tight text-[hsl(var(--primary))]">
                          {sr(word.sr, script)}
                        </span>
                        {word.cognate && (
                          <span title="Когнат — знакомый корень" className="shrink-0 text-[hsl(var(--gold-deep))]">
                            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        )}
                        {learned && (
                          <span title="Выучено" className="shrink-0 text-[hsl(var(--success))]">
                            <Check className="h-4 w-4" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                      <div className="text-sm">{word.ru}</div>
                      {word.example && (
                        <div className="mt-0.5 text-xs text-muted-foreground">{sr(word.example, script)}</div>
                      )}
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                        <span className="truncate">{themeTitle}</span>
                        {collection === 'extra' && (
                          <span className="shrink-0 rounded-full bg-secondary px-1.5 py-0.5">ещё</span>
                        )}
                      </div>
                    </div>
                    <SpeakerButton text={word.sr} size="sm" rate={0.8} />
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : searchQuery.trim().length === 1 ? (
        <p className="mb-3 text-sm text-muted-foreground">Введите хотя бы 2 символа.</p>
      ) : (
        <>
      <button
        type="button"
        onClick={() => setMode('test')}
        className="lift mb-4 flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 text-left cursor-pointer"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--tint))] text-[hsl(var(--primary))]">
          <Gauge className="h-5 w-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[15px] font-semibold">Тест словарного запаса</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">50 вопросов · оценка уровня A1–C1</span>
        </span>
      </button>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => startSession(coreVocabWords)}
          className="lift w-full rounded-[20px] border border-[hsl(var(--primary)/0.4)] bg-[hsl(var(--primary)/0.08)] p-5 text-left cursor-pointer"
        >
          <p className="text-[15px] font-medium text-[hsl(var(--primary))]">Начать изучение слов</p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Все темы ядра · {coreVocabWords.length.toLocaleString('ru-RU')} слов
          </p>
        </button>
        <button
          type="button"
          onClick={() => startSession(coreCognateWords)}
          className="lift w-full rounded-[20px] border border-border bg-card p-5 text-left cursor-pointer"
        >
          <p className="text-[15px] font-medium">Похожие на русские слова</p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {coreCognateWords.length.toLocaleString('ru-RU')} слова с общим корнем
          </p>
        </button>
      </div>

      {openThemeId === null && learnedCount > 0 && (
        <button
          type="button"
          onClick={() => startReview(allVocabWords)}
          className="btn-push mb-4 flex w-full items-center justify-center gap-2 border border-[hsl(var(--gold-deep))] bg-[hsl(var(--gold))] px-6 py-2.5 text-center text-base font-medium uppercase tracking-wide text-[hsl(var(--ink))]"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          Повторить из разных тем
        </button>
      )}
      {openThemeId !== null && <div className="mb-3" />}

      <ThemeList
        themes={coreVocabThemes}
        learnedWords={learnedWords}
        openThemeId={openThemeId}
        onToggle={(id) => setOpenThemeId(openThemeId === id ? null : id)}
        onStart={startSession}
        onReview={startReview}
      />

      {extraVocabThemes.length > 0 && (
        <section className="mt-5">
          <div className="mb-3 rounded-xl border border-border bg-card px-4 py-4">
            <h2 className="flex items-center gap-2 font-display text-base text-[hsl(var(--primary))]">
              <Layers className="h-5 w-5" aria-hidden="true" />
              Ещё больше слов
            </h2>
            <p className="mt-1 text-sm font-semibold text-muted-foreground">
              Дополнительные {extraVocabWords.length.toLocaleString('ru-RU')} слов сверх ядра —
              по тем же темам. Здесь редкие и узкие слова, к ним стоит переходить, когда
              освоены основные.
            </p>
            <button
              type="button"
              onClick={() => startSession(extraVocabWords)}
              className="btn-push mt-3 w-full bg-secondary px-4 py-2.5 text-base font-medium uppercase tracking-wide text-secondary-foreground"
            >
              Учить слова сверх ядра
            </button>
          </div>
          <ThemeList
            themes={extraVocabThemes}
            learnedWords={learnedWords}
            openThemeId={openThemeId}
            onToggle={(id) => setOpenThemeId(openThemeId === id ? null : id)}
            onStart={startSession}
            onReview={startReview}
          />
        </section>
      )}
        </>
      )}
    </div>
  );
}
