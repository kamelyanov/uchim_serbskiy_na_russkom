import { useMemo, useState } from 'react';
import { ArrowRight, Gauge, Trophy, X } from 'lucide-react';
import type { Script } from '../types';
import type { VocabWord } from '../data/vocab';
import { sr } from '../lib/transliterate';
import { cn } from '@/lib/utils';
import {
  TEST_LEVELS,
  createVocabTest,
  evaluateVocabTest,
  nextLevel,
  type VocabTestResult,
} from '../lib/vocab-test';
import { SpeakerButton } from './SpeakerButton';
import { ExerciseActionBar, ExerciseButton } from './ExerciseActions';

interface Props {
  script: Script;
  words: VocabWord[];
  onClose: () => void;
}

const LEVEL_NAMES = {
  A1: 'Начальный',
  A2: 'Элементарный',
  B1: 'Средний',
  B2: 'Выше среднего',
  C1: 'Продвинутый',
};

export function VocabSizeTest({ script, words, onClose }: Props) {
  const questions = useMemo(() => createVocabTest(words), [words]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<VocabTestResult | null>(null);
  const current = questions[index];
  const finished = result !== null;

  const choose = (option: string) => {
    if (selected) return;
    setSelected(option);
    setAnswers((items) => [...items, option]);
  };

  const advance = () => {
    if (index + 1 === questions.length) {
      setResult(evaluateVocabTest(questions, answers));
    } else {
      setIndex((value) => value + 1);
      setSelected(null);
    }
  };

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl px-5 pb-10 lg:max-w-4xl">
      <div className="flex items-center gap-3 py-4">
        <button type="button" onClick={onClose} aria-label="Вернуться к словарю" className="cursor-pointer rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-[hsl(var(--ring))]">
          <X className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-display text-xl">Тест словарного запаса</h1>
          <p className="text-xs text-muted-foreground">{questions.length} вопросов · уровни A1–C1</p>
        </div>
      </div>

      {finished ? (
        <div className="mx-auto max-w-lg pt-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[hsl(var(--tint))] text-[hsl(var(--primary))]">
            <Trophy className="h-8 w-8" aria-hidden="true" />
          </div>
          <p className="mt-5 text-sm text-muted-foreground">Ориентировочный уровень</p>
          <p className="mt-1 font-display text-5xl text-[hsl(var(--primary))]">{result.level}</p>
          <p className="mt-1 font-display text-xl">{LEVEL_NAMES[result.level]}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Правильных ответов: <strong className="text-foreground">{result.score} из {result.total}</strong>
          </p>
          <div className="mt-6 grid grid-cols-5 gap-2" aria-label="Результаты по уровням">
            {TEST_LEVELS.map((level) => {
              const stats = result.byLevel[level];
              const passed = stats.correct / stats.total >= 0.6;
              return (
                <div key={level} className={cn('rounded-xl border px-2 py-3', passed ? 'border-[hsl(var(--success)/0.35)] bg-[hsl(var(--success-bg))]' : 'border-border bg-card')}>
                  <p className="text-sm font-bold">{level}</p>
                  <p className="mt-1 text-xs tabular-nums text-muted-foreground">{stats.correct}/{stats.total}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-left text-xs leading-relaxed text-muted-foreground">
            Это приблизительная оценка по случайной выборке слов. Рекомендуемая следующая ступень: <strong>{nextLevel(result.level)}</strong>.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={() => { setIndex(0); setSelected(null); setAnswers([]); setResult(null); }} className="btn-push btn-gradient px-5 py-3 font-semibold">
              Пройти ещё раз
            </button>
            <button type="button" onClick={onClose} className="btn-push bg-secondary px-5 py-3 font-semibold">
              К словарю
            </button>
          </div>
        </div>
      ) : current ? (
        <div className="mx-auto max-w-lg pt-4">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuenow={index} aria-valuemin={0} aria-valuemax={questions.length}>
              <div className="h-full rounded-full bg-[hsl(var(--primary))] transition-all" style={{ width: `${(index / questions.length) * 100}%` }} />
            </div>
            <span className="text-xs tabular-nums text-muted-foreground">{index + 1}/{questions.length}</span>
          </div>

          <div className="flex h-56 select-none flex-col rounded-2xl border border-border bg-card px-6 py-6 text-center shadow-[var(--shadow-sm)]">
            <p className="text-xs text-muted-foreground">Выбери перевод</p>
            <div className="flex flex-1 items-center justify-center gap-1">
              <span className="font-display text-3xl text-[hsl(var(--primary))]">{sr(current.word.sr, script)}</span>
              <SpeakerButton text={current.word.sr} size="sm" rate={0.8} />
            </div>
            <p className={cn('min-h-5 text-sm font-medium', selected && (selected === current.word.ru ? 'text-[hsl(var(--success))]' : 'text-[hsl(var(--error))]'))} aria-live="polite">
              {selected ? (selected === current.word.ru ? 'Верно' : `Правильно: ${current.word.ru}`) : ''}
            </p>
          </div>

          <div className="mt-4 grid gap-2">
            {current.options.map((option) => {
              const isAnswer = option === current.word.ru;
              const isSelected = option === selected;
              return (
                <button key={option} type="button" disabled={selected !== null} onClick={() => choose(option)} className={cn(
                  'flex min-h-12 cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[hsl(var(--ring))]',
                  !selected && 'border-border bg-card hover:border-[hsl(var(--primary)/0.45)] hover:bg-[hsl(var(--tint))]',
                  selected && isAnswer && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]',
                  selected && isSelected && !isAnswer && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))]',
                  selected && !isAnswer && !isSelected && 'border-border bg-card text-muted-foreground'
                )}>
                  <span>{option}</span>
                  {selected && isAnswer && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>

          <ExerciseActionBar className="mt-4">
            <ExerciseButton disabled={!selected} onClick={advance}>
              {index + 1 === questions.length ? 'Показать результат' : 'Дальше'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ExerciseButton>
          </ExerciseActionBar>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">
          <Gauge className="h-5 w-5" aria-hidden="true" />Недостаточно слов для теста.
        </div>
      )}
    </div>
  );
}
