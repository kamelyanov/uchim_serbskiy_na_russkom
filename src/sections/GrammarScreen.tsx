import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, ChevronRight } from 'lucide-react';
import type { Script } from '../types';
import { grammarSections, type GrammarBlock } from '../data/grammar';
import { sr } from '../lib/transliterate';
import { MainMenu, type MainSection } from '../components/MainMenu';

interface Props {
  script: Script;
  onBack: () => void;
  /** Тема, к которой нужно проскроллить при открытии (из урока). */
  initialTopicId?: string;
  /** Навигация по основным разделам (меню под шапкой). */
  onNavigate?: (section: MainSection) => void;
}

function Block({ block, script }: { block: GrammarBlock; script: Script }) {
  if (block.type === 'p') {
    return <p className="mb-3 leading-relaxed">{sr(block.text, script)}</p>;
  }
  if (block.type === 'note') {
    return (
      <div className="mb-4 rounded-xl border border-[hsl(var(--primary)/0.35)] bg-[hsl(var(--primary)/0.08)] px-4 py-3 leading-relaxed">
        {sr(block.text, script)}
      </div>
    );
  }
  if (block.type === 'table') {
    return (
      <div className="mb-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-secondary">
              {block.header.map((h, i) => (
                <th
                  key={i}
                  className="border-b border-border px-3 py-2 text-left font-medium whitespace-nowrap"
                >
                  {sr(h, script)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri} className="odd:bg-secondary/40">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className="border-t border-border px-3 py-2 align-top whitespace-nowrap"
                  >
                    {sr(cell, script)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  // examples
  return (
    <ul className="mb-4">
      {block.items.map((ex, i) => (
        <li key={i} className="border-t border-border py-2 text-[15px] leading-relaxed first:border-t-0 first:pt-0">
          <span className="font-medium">{sr(ex.sr, script)}</span>
          {ex.ru && <span className="text-[13px] text-muted-foreground"> — {ex.ru}</span>}
        </li>
      ))}
    </ul>
  );
}

export function GrammarScreen({ script, onBack, initialTopicId, onNavigate }: Props) {
  const [tocOpen, setTocOpen] = useState(!initialTopicId);
  // С меню под шапкой sticky-хром выше — якоря прокручиваем с запасом.
  const anchorClass = onNavigate ? 'scroll-mt-32' : 'scroll-mt-20';
  const tocRef = useRef<HTMLElement>(null);
  const articlesRef = useRef<HTMLDivElement>(null);

  const scrollToTopic = (topicId: string) => {
    setTocOpen(false);
    // даём React отрисовать список статей перед скроллом
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document
          .getElementById(`grammar-topic-${topicId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  // При открытии из урока сразу показываем нужную тему
  useEffect(() => {
    if (initialTopicId) {
      scrollToTopic(initialTopicId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Кнопка «Скрыть / Оглавление»: при скрытии возвращаемся к статьям,
  // при открытии — к началу оглавления
  const toggleToc = () => {
    setTocOpen((v) => {
      const next = !v;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (next) {
            tocRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            articlesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
      return next;
    });
  };

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      {/* Sticky header */}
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
          <h1 className="flex items-center gap-2 font-display text-2xl text-[hsl(var(--primary))]">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
            Грамматика
          </h1>
          <button
            type="button"
            onClick={toggleToc}
            aria-expanded={tocOpen}
            className="btn-push ml-auto bg-secondary px-3 py-1.5 text-sm text-secondary-foreground"
          >
            {tocOpen ? 'Скрыть' : 'Оглавление'}
          </button>
        </div>
      </header>
      {onNavigate && <MainMenu current="grammar" onNavigate={onNavigate} />}
      </div>

      {/* Оглавление по секциям */}
      {tocOpen && (
        <nav ref={tocRef} className={`mb-5 space-y-4 ${anchorClass}`}>
          {grammarSections.map((section) => (
            <div key={section.id}>
              <p className="mb-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {section.titleRu}
              </p>
              <div className="overflow-hidden rounded-xl border border-border">
                {section.topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => scrollToTopic(topic.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 border-t border-border px-4 py-2.5 text-left text-[15px] font-medium first:border-t-0 hover:bg-[hsl(var(--tint))]"
                  >
                    {topic.titleRu}
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      )}

      {/* Статьи */}
      <div ref={articlesRef} className={anchorClass}>
      {grammarSections.map((section, sIdx) => (
        <div key={section.id} className="mb-4">
          <h2 className="mb-4 border-b border-border pb-2 text-[17px] font-semibold">
            {section.titleRu}
          </h2>
          {section.topics.map((topic, tIdx) => (
            <article
              key={topic.id}
              id={`grammar-topic-${topic.id}`}
              className={`mb-4 rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] ${anchorClass}`}
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--totem-lavender-bg))] text-[hsl(var(--totem-lavender-fg))]">
                  <BookOpen className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase leading-tight tracking-[0.04em] text-[hsl(var(--ink3))]">
                    {sIdx + 1}.{tIdx + 1} · Тема
                  </p>
                  <h3 className="truncate text-[15px] font-medium leading-snug">{topic.titleRu}</h3>
                </div>
              </div>
              {topic.blocks.map((block, i) => (
                <Block key={i} block={block} script={script} />
              ))}
            </article>
          ))}
        </div>
      ))}
      </div>
    </div>
  );
}
