import { useState } from 'react';
import { ArrowLeft, Check, RotateCcw } from 'lucide-react';
import type { Script } from '../types';
import { sr } from '../lib/transliterate';
import { shuffle } from '../lib/random';
import { SpeakerButton } from './SpeakerButton';
import { ExerciseActionBar, ExerciseButton } from './ExerciseActions';
import { cn } from '@/lib/utils';

export interface FlashcardItem {
  id: string;
  sr: string;
  ru: string;
  example?: string;
}

interface Props {
  title: string;
  subtitle?: string;
  items: FlashcardItem[];
  script: Script;
  /** Вызывается при нажатии «Знаю» на карточку. */
  onKnown?: (id: string) => void;
  /** Вызывается один раз, когда колода пройдена до конца. */
  onFinish: () => void;
  onExit: () => void;
}

const REINSERT_MIN = 3;
const REINSERT_MAX = 5;

/**
 * Колода карточек «вспомни → проверь себя»: «Не знаю» возвращает карточку
 * в конец очереди, «Знаю» убирает её. Используется для слов и фраз темы.
 */
export function FlashcardSession({ title, subtitle, items, script, onKnown, onFinish, onExit }: Props) {
  const [queue, setQueue] = useState<FlashcardItem[]>(() => shuffle(items));
  const [revealed, setRevealed] = useState(false);
  const [firstTry, setFirstTry] = useState(0);
  const [mistaken, setMistaken] = useState<Set<string>>(new Set());
  const [round, setRound] = useState(0);

  const total = items.length;
  const done = total - queue.length;
  const current = queue[0];

  const restart = () => {
    setQueue(shuffle(items));
    setRevealed(false);
    setFirstTry(0);
    setMistaken(new Set());
    setRound((n) => n + 1);
  };

  const answer = (known: boolean) => {
    if (!current) return;
    const rest = queue.slice(1);
    if (known) {
      onKnown?.(current.id);
      if (!mistaken.has(current.id)) setFirstTry((n) => n + 1);
      setRevealed(false);
      setQueue(rest);
      if (rest.length === 0) onFinish();
    } else {
      setMistaken((prev) => new Set(prev).add(current.id));
      const at = Math.min(
        rest.length,
        REINSERT_MIN + Math.floor(Math.random() * (REINSERT_MAX - REINSERT_MIN + 1))
      );
      rest.splice(at, 0, current);
      setRevealed(false);
      setQueue(rest);
    }
  };

  if (!current) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]">
          <Check className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl">{title}</h2>
        {subtitle && <p className="font-semibold text-muted-foreground">{subtitle}</p>}
        <p className="text-lg font-medium">
          Карточек: {total} · с первого раза: {firstTry}
        </p>
        <div className="flex w-full max-w-xs flex-col gap-3">
          <button type="button" className="btn-push btn-gradient px-6 py-3" onClick={restart}>
            Пройти ещё раз
          </button>
          <button
            type="button"
            className="btn-push bg-secondary px-6 py-3 text-secondary-foreground"
            onClick={onExit}
          >
            К теме
          </button>
        </div>
      </div>
    );
  }

  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div
      key={round}
      className="mx-auto flex min-h-[calc(100dvh-6.5rem)] w-full max-w-xl lg:max-w-4xl flex-col px-5"
    >
      <header className="section-title sticky top-11 z-40 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExit}
            aria-label="К теме"
            className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-medium">{title}</p>
            {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          <span className="shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
            {done}/{total}
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Пройдено карточек"
        >
          <div
            className="h-full rounded-full bg-[hsl(var(--primary))] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center py-6">
        <div className="relative w-full max-w-[545px]">
          {current && (
            <button
              key={`${current.id}-${revealed}`}
              type="button"
              onClick={() => setRevealed(true)}
              className={cn(
                'relative flex min-h-[280px] w-full select-none flex-col items-center justify-center gap-4 rounded-[28px] border border-border bg-card px-6 py-8 text-center shadow-[var(--shadow-sm)] transition-colors',
                revealed ? 'cursor-default' : 'cursor-pointer hover:border-[hsl(var(--primary)/0.5)]',
                !revealed && 'card-enter'
              )}
            >
              <SpeakerButton
                text={current.sr}
                rate={0.8}
                className="absolute right-3 top-3 border border-border bg-card"
              />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {revealed ? 'Перевод' : 'Вспомни перевод'}
              </span>
              <span className="font-display text-2xl leading-snug sm:text-3xl">
                {sr(current.sr, script)}
              </span>
              {revealed ? (
                <>
                  <span className="font-display text-xl leading-snug text-[hsl(var(--primary))]">
                    {sr(current.ru, script)}
                  </span>
                  {current.example && (
                    <span className="text-sm leading-snug text-muted-foreground">
                      {sr(current.example, script)}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-sm text-muted-foreground">
                  Нажми на карточку, чтобы увидеть перевод
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      <ExerciseActionBar className="pb-[max(1rem,env(safe-area-inset-bottom))]">
        {revealed ? (
          <div className="flex gap-3">
            <ExerciseButton
              tone="secondary"
              className="flex flex-1 items-center justify-center gap-2"
              onClick={() => answer(false)}
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              Не знаю
            </ExerciseButton>
            <ExerciseButton
              tone="success"
              className="flex flex-1 items-center justify-center gap-2"
              onClick={() => answer(true)}
            >
              <Check className="h-5 w-5" aria-hidden="true" />
              Знаю
            </ExerciseButton>
          </div>
        ) : (
          <p className="flex min-h-12 items-center justify-center text-center font-medium text-muted-foreground">
            Вспомни перевод и нажми на карточку
          </p>
        )}
      </ExerciseActionBar>
    </div>
  );
}
