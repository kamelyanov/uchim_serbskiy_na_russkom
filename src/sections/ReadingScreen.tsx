import { useState } from 'react';
import { ArrowLeft, BookOpen, X } from 'lucide-react';
import type { Script } from '../types';
import { readingTexts, lookupWord, type ReadingText } from '../data/reading';
import { sr as srTrans } from '../lib/transliterate';
import { SpeakerButton } from '../components/SpeakerButton';
import { MainMenu, type MainSection } from '../components/MainMenu';

interface Props {
  script: Script;
  onBack: () => void;
  /** Навигация по основным разделам (меню под шапкой). */
  onNavigate?: (section: MainSection) => void;
}

interface Banner {
  word: string;
  dict: string | null;
  paragraphRu: string;
}

/** Абзац: подзаголовки — строки без знака препинания; слова кликабельны. */
function Paragraph({
  lines,
  script,
  onWord,
}: {
  lines: { sr: string; ru: string; heading: boolean }[];
  script: Script;
  onWord: (word: string, sentenceRu: string) => void;
}) {
  const renderWords = (text: string, sentenceRu: string) =>
    text.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) ? (
        <span key={i}>{' '}</span>
      ) : (
        <button
          key={i}
          type="button"
          onClick={() => onWord(part, sentenceRu)}
          className="inline cursor-pointer rounded px-0.5 text-left transition-colors hover:bg-[hsl(var(--secondary))] focus-visible:outline-2 focus-visible:outline-[hsl(var(--ring))]"
        >
          {srTrans(part, script)}
        </button>
      )
    );

  return (
    <div className="mb-4">
      {lines.map((line, i) =>
        line.heading ? (
          <h2
            key={i}
            className="mt-4 mb-3 font-display text-2xl text-[hsl(var(--primary))] first:mt-0"
          >
            {renderWords(line.sr, line.ru)}
          </h2>
        ) : (
          <p key={i} className="inline text-lg leading-relaxed font-semibold">
            {renderWords(line.sr, line.ru)}{' '}
          </p>
        )
      )}
    </div>
  );
}

function TextView({
  text,
  script,
  onBack,
}: {
  text: ReadingText;
  script: Script;
  onBack: () => void;
}) {
  const [banner, setBanner] = useState<Banner | null>(null);

  const onWord = (word: string, paragraphRu: string) => {
    setBanner({ word, dict: lookupWord(text.dict, word), paragraphRu });
  };

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <header className="screen-header sticky top-0 z-40 -mx-5 mb-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="К списку текстов"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="min-w-0 truncate font-display text-2xl text-[hsl(var(--primary))]">
            {text.titleRu}
          </h1>
        </div>
      </header>

      <div className="mb-14 rounded-[28px] border border-border bg-card p-5 text-[17px] leading-[1.7] shadow-[var(--shadow-sm)]">
        {text.paragraphs.map((p, pi) => (
          <Paragraph key={pi} lines={p.lines} script={script} onWord={onWord} />
        ))}
      </div>

      {banner && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
          role="dialog"
          aria-modal="true"
          aria-label={`Перевод: ${banner.word}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setBanner(null);
          }}
        >
          <div className="slide-up w-full max-w-lg rounded-t-2xl border-t-2 border-border bg-background px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-display text-2xl text-[hsl(var(--primary))]">
                    {srTrans(banner.word, script)}
                  </p>
                  <SpeakerButton text={banner.word} size="sm" rate={0.8} />
                </div>
                {banner.dict ? (
                  <p className="mt-1 text-base font-medium">{banner.dict}</p>
                ) : (
                  <p className="mt-1 text-sm font-semibold text-muted-foreground">
                    В словаре не найдено — посмотри перевод абзаца ниже
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setBanner(null)}
                aria-label="Закрыть"
                className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {banner.paragraphRu && (
              <div className="rounded-xl bg-secondary px-4 py-3">
                <p className="text-sm leading-snug font-semibold text-secondary-foreground">
                  {banner.paragraphRu}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ReadingScreen({ script, onBack, onNavigate }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = readingTexts.find((t) => t.id === activeId) ?? null;

  if (active) {
    return <TextView text={active} script={script} onBack={() => setActiveId(null)} />;
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <div className="pointer-events-none sticky top-0 z-40 -mx-5 mb-4">
      <header className="screen-header pointer-events-auto relative z-10 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="К урокам"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="font-display text-2xl text-[hsl(var(--primary))]">Чтение</h1>
        </div>
      </header>
      {onNavigate && <MainMenu current="reading" onNavigate={onNavigate} />}
      </div>

      {readingTexts.length === 0 ? (
        <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-5 text-center">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[hsl(var(--totem-blue-bg))] text-[hsl(var(--totem-blue-fg))]">
            <BookOpen className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <h2 className="text-[17px] font-semibold">Здесь будут тексты для чтения</h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Короткие сербские тексты с переводом по предложениям — скоро.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[20px] border border-border bg-card shadow-[var(--shadow-sm)]">
          {readingTexts.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveId(t.id)}
              className="lift flex w-full cursor-pointer items-center gap-3 border-t border-border px-4 py-3 text-left first:border-t-0"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--totem-blue-bg))] text-[hsl(var(--totem-blue-fg))]">
                <BookOpen className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase leading-tight tracking-[0.04em] text-[hsl(var(--ink3))]">
                  Текст {i + 1}
                </span>
                <span className="block truncate text-[15px] font-medium">{t.titleRu}</span>
                <span className="block text-[13px] text-muted-foreground">
                  {t.paragraphs.length} абз.
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
