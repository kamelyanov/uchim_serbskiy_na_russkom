import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Check, ChevronRight, Dumbbell, Target, X } from 'lucide-react';
import type { Script } from '../types';
import { sr } from '../lib/transliterate';
import { RuleText } from '../components/RuleText';
import { buildWeakTrainerSet, weakGrammarTopics, type WeakSet } from '../lib/trainer-weak';
import { grammarSections } from '../data/grammar';
import { cn } from '@/lib/utils';
import {
  grammarTrainerManifest,
  loadAllTrainerTopicMetas,
  loadTrainerTopic,
  LEVEL_ORDER,
  LEVEL_LABELS,
  type TrainerLevelId,
  type TrainerTopicMeta,
  type TrainerTopic,
  type TrainerExercise,
  type TrainerExerciseType,
  type TrainerTask,
} from '../data/grammar-trainer';
import { MainMenu, type MainSection } from '../components/MainMenu';

interface Props {
  script: Script;
  onBack: () => void;
  /** Ошибки по темам грамматики (для персональной тренировки слабых мест). */
  errorStats?: Record<string, number>;
  /** Гасит одну ошибку по теме после верного ответа в тренировке слабых мест. */
  onFixError?: (grammarTopic: string) => void;
  /** Навигация по основным разделам (меню под шапкой). */
  onNavigate?: (section: MainSection) => void;
}

type Phase = 'list' | 'topic';

const EXERCISE_TYPE_LABELS: Record<TrainerExerciseType, string> = {
  choice: 'Выберите правильный вариант',
  fill: 'Вставьте слово',
  transform: 'Преобразуйте',
  match: 'Выберите соответствие',
  translate: 'Переведите',
  order: 'Расставьте слова',
  short: 'Краткий ответ',
  correct: 'Исправьте ошибку',
};

function normalizeAnswer(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[„“”«»"]/g, '')
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*\/\s*/g, '/');
}

function isCorrectAnswer(input: string, task: TrainerTask): boolean {
  const n = normalizeAnswer(input);
  const candidates = [task.answer, ...(task.alternatives ?? [])];
  return candidates.some((c) => normalizeAnswer(c) === n);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PROGRESS_KEY = 'ucimo-srpski-trainer-v1';

/** Названия грамматических тем (id из errorStats) для чипов слабых мест. */
const GRAMMAR_TOPIC_TITLES: Record<string, string> = Object.fromEntries(
  grammarSections.flatMap((section) => section.topics.map((topic) => [topic.id, topic.titleRu]))
);

function loadTrainerProgress(): Record<string, { done: number; total: number; best: number }> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, { done: number; total: number; best: number }>;
  } catch {
    return {};
  }
}

function saveTrainerProgress(p: Record<string, { done: number; total: number; best: number }>) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); } catch { /* ignore */ }
}

export function GrammarTrainerScreen({ script, onBack, errorStats, onFixError, onNavigate }: Props) {
  const [phase, setPhase] = useState<Phase>('list');
  const [metas, setMetas] = useState<TrainerTopicMeta[] | null>(null);
  const [activeLevel, setActiveLevel] = useState<TrainerLevelId>('beginner');
  const [topic, setTopic] = useState<TrainerTopic | null>(null);
  const [loadingTopic, setLoadingTopic] = useState(false);
  const [tProgress, setTProgress] = useState<Record<string, { done: number; total: number; best: number }>>(loadTrainerProgress);
  const [weakSet, setWeakSet] = useState<WeakSet | null>(null);
  const [weakLoading, setWeakLoading] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadAllTrainerTopicMetas().then((m) => { if (alive) setMetas(m); });
    return () => { alive = false; };
  }, []);

  const openTopic = async (id: string) => {
    setLoadingTopic(true);
    const t = await loadTrainerTopic(id);
    setLoadingTopic(false);
    if (t) { setTopic(t); setPhase('topic'); window.scrollTo(0, 0); }
  };

  const finishTopic = (topicId: string, correct: number, total: number) => {
    setTProgress((prev) => {
      const cur = prev[topicId];
      const next = {
        ...prev,
        [topicId]: {
          done: correct,
          total,
          best: Math.max(cur?.best ?? 0, correct),
        },
      };
      saveTrainerProgress(next);
      return next;
    });
  };

  if (phase === 'topic' && topic) {
    return (
      <TopicRunner
        topic={topic}
        script={script}
        onBack={() => { setPhase('list'); setTopic(null); }}
        onFinish={finishTopic}
      />
    );
  }

  if (weakSet) {
    return (
      <WeakRunner
        weakSet={weakSet}
        script={script}
        onBack={() => setWeakSet(null)}
        onFixError={onFixError}
      />
    );
  }

  const startWeakTraining = async (onlyTopic?: string) => {
    if (!errorStats) return;
    setWeakLoading(onlyTopic ?? 'all');
    const set = await buildWeakTrainerSet(errorStats, 10, onlyTopic);
    setWeakLoading(null);
    if (set && set.tasks.length > 0) setWeakSet(set);
  };

  const weakTopics = errorStats ? weakGrammarTopics(errorStats) : [];
  const weakTopicCount = weakTopics.length;

  const levelsPresent = LEVEL_ORDER.filter((l) => grammarTrainerManifest.levels.some((x) => x.id === l));
  const shown = (metas ?? []).filter((m) => m.level === activeLevel);

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <div className="pointer-events-none sticky top-0 z-40 -mx-5 mb-4">
      <header className="screen-header pointer-events-auto relative z-10 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="К урокам"
            className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="flex items-center gap-2 font-display text-2xl text-[hsl(var(--primary))]">
            <Dumbbell className="h-5 w-5" aria-hidden="true" />
            Тренажёр грамматики
          </h1>
        </div>
      </header>
      {onNavigate && <MainMenu current="trainer" onNavigate={onNavigate} />}
      </div>

      <p className="mb-4 text-sm font-semibold text-muted-foreground">
        Интерактивные упражнения по темам: правило + тренировка. Выберите тему и решайте задания по порядку.
      </p>

      {weakTopicCount > 0 && (
        <div className="mb-4 rounded-xl border border-[hsl(var(--error)/0.4)] bg-[hsl(var(--error-bg))] px-4 py-3">
          <button
            type="button"
            disabled={weakLoading !== null}
            onClick={() => startWeakTraining()}
            className="flex w-full cursor-pointer items-center gap-3 text-left disabled:opacity-60"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--error)/0.15)] text-[hsl(var(--error))]">
              <Target className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">Тренировать слабые места</span>
              <span className="block text-xs text-muted-foreground">
                {weakTopicCount} {weakTopicCount === 1 ? 'тема' : weakTopicCount < 5 ? 'темы' : 'тем'} с ошибками из уроков · сет из 10 заданий
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </button>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {weakTopics.slice(0, 5).map(([id, count]) => (
              <button
                key={id}
                type="button"
                disabled={weakLoading !== null}
                onClick={() => startWeakTraining(id)}
                className="cursor-pointer rounded-full border border-[hsl(var(--error)/0.35)] bg-card px-2.5 py-1 text-xs font-medium transition-colors hover:bg-secondary disabled:opacity-60"
              >
                {GRAMMAR_TOPIC_TITLES[id] ?? id} · {count}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {levelsPresent.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setActiveLevel(lvl)}
            className={cn(
              'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
              activeLevel === lvl
                ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]'
                : 'bg-secondary text-secondary-foreground hover:bg-muted'
            )}
          >
            {LEVEL_LABELS[lvl]}
          </button>
        ))}
      </div>

      {!metas && (
        <p className="py-8 text-center text-sm text-muted-foreground">Загружаю темы…</p>
      )}

      {metas && (
        <div className="overflow-hidden rounded-xl border border-border">
          {shown.map((m) => {
            const prog = tProgress[m.id];
            const done = prog && prog.total > 0 && prog.best >= prog.total;
            return (
              <button
                key={m.id}
                type="button"
                disabled={loadingTopic}
                onClick={() => openTopic(m.id)}
                className="flex w-full items-center gap-3 border-t border-border px-4 py-3 text-left transition-colors first:border-t-0 hover:bg-secondary disabled:opacity-60"
              >
                <span className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  done ? 'bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]' : 'bg-secondary text-muted-foreground'
                )}>
                  {done ? <Check className="h-4 w-4" /> : m.id.split('-').pop()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{m.titleRu || m.titleEn}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {sr(m.titleSr || m.titleEn, script)} · {m.taskCount} заданий
                  </span>
                </span>
                <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {m.categoryTitleRu}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
            );
          })}
          {shown.length === 0 && (
            <p className="px-4 py-6 text-sm text-muted-foreground">В этом уровне пока нет тем.</p>
          )}
        </div>
      )}
    </div>
  );
}

function TopicRunner({
  topic,
  script,
  onBack,
  onFinish,
}: {
  topic: TrainerTopic;
  script: Script;
  onBack: () => void;
  onFinish: (topicId: string, correct: number, total: number) => void;
}) {
  type Stage = 'rule' | 'menu' | 'exercise';
  const totalTasks = topic.exercises.reduce((n, e) => n + e.tasks.length, 0);

  const [stage, setStage] = useState<Stage>('menu');
  const [exIdx, setExIdx] = useState(0);
  const [taskIdx, setTaskIdx] = useState(0);
  const [done, setDone] = useState<boolean[]>(() => topic.exercises.map(() => false));
  const [selected, setSelected] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [orderPick, setOrderPick] = useState<string[]>([]);
  const [orderUsed, setOrderUsed] = useState<number[]>([]);
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [showRule, setShowRule] = useState(false);
  const [finished, setFinished] = useState(false);
  const nextTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (nextTimer.current !== null) window.clearTimeout(nextTimer.current);
  }, []);

  const exercise = topic.exercises[exIdx];
  const cur = stage === 'exercise' ? exercise.tasks[taskIdx] : undefined;

  const resetAnswer = () => {
    setSelected(null);
    setTextInput('');
    setOrderPick([]);
    setOrderUsed([]);
    setChecked(null);
  };

  const startExercise = (i: number) => {
    setExIdx(i);
    setTaskIdx(0);
    resetAnswer();
    setShowRule(false);
    setStage('exercise');
  };

  const canCheck = (): boolean => {
    if (!cur || checked !== null) return false;
    const t = exercise.type;
    if (t === 'choice' || t === 'match') return selected !== null;
    if (t === 'order') return orderPick.length > 0;
    return textInput.trim().length > 0;
  };

  const check = () => {
    if (!cur) return;
    const t = exercise.type;
    let ok = false;
    if (t === 'choice' || t === 'match') {
      ok = selected !== null && normalizeAnswer(selected) === normalizeAnswer(cur.answer);
    } else if (t === 'order') {
      ok = normalizeAnswer(orderPick.join(' ')) === normalizeAnswer(cur.answer);
    } else {
      ok = isCorrectAnswer(textInput, cur);
    }
    setChecked(ok ? 'correct' : 'wrong');
    if (ok) {
      setCorrectCount((n) => n + 1);
      // Автопереход: «Проверить» + «Далее» в один клик
      nextTimer.current = window.setTimeout(handleNext, 650);
    } else setMistakes((n) => n + 1);
  };

  const handleNext = () => {
    if (nextTimer.current !== null) {
      window.clearTimeout(nextTimer.current);
      nextTimer.current = null;
    }
    if (stage === 'rule') {
      setStage('menu');
      return;
    }
    if (taskIdx + 1 < exercise.tasks.length) {
      setTaskIdx((i) => i + 1);
      resetAnswer();
      return;
    }
    // упражнение завершено
    const nextDone = done.map((d, i) => (i === exIdx ? true : d));
    setDone(nextDone);
    resetAnswer();
    if (nextDone.every(Boolean)) {
      // correctCount уже учитывает последнее задание (обновлён в check())
      onFinish(topic.id, correctCount, totalTasks);
      setFinished(true);
      return;
    }
    setStage('menu');
  };

  if (finished) {
    const pct = totalTasks ? Math.round((correctCount / totalTasks) * 100) : 0;
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]">
          <Check className="h-8 w-8" />
        </div>
        <h2 className="font-display text-2xl">Тема пройдена</h2>
        <p className="text-muted-foreground font-semibold">
          {topic.titleRu || topic.titleEn}
        </p>
        <p className="text-lg font-medium">
          {correctCount} из {totalTasks} правильно · {pct}%
        </p>
        {mistakes > 0 && (
          <p className="text-sm text-muted-foreground">Ошибок: {mistakes}. Можно пройти тему ещё раз для закрепления.</p>
        )}
        <div className="flex w-full max-w-xs flex-col gap-3">
          <button
            type="button"
            className="btn-push btn-gradient px-6 py-3"
            onClick={() => {
              setStage('menu'); setExIdx(0); setTaskIdx(0);
              setDone(topic.exercises.map(() => false));
              setCorrectCount(0); setMistakes(0); setFinished(false);
              resetAnswer(); setShowRule(false);
            }}
          >
            Пройти ещё раз
          </button>
          <button
            type="button"
            className="btn-push bg-secondary px-6 py-3 text-secondary-foreground"
            onClick={onBack}
          >
            К списку тем
          </button>
        </div>
      </div>
    );
  }

  const doneExCount = done.filter(Boolean).length;
  const progress =
    stage === 'rule' ? 0 :
    stage === 'menu' ? doneExCount / Math.max(1, topic.exercises.length) :
    (exIdx + taskIdx / Math.max(1, exercise.tasks.length)) / topic.exercises.length;
  const counter =
    stage === 'rule' ? 'Правило' :
    stage === 'menu' ? `${doneExCount}/${topic.exercises.length}` :
    `${taskIdx + 1}/${exercise.tasks.length}`;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl lg:max-w-none lg:w-[900px] flex-col px-5">
      <header className="screen-header sticky top-0 z-40 -mx-5 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { if (stage === 'rule') setStage('menu'); else onBack(); }}
            aria-label={stage === 'rule' ? 'К упражнениям' : 'К списку тем'}
            className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-medium">{topic.titleRu || topic.titleEn}</p>
            <p className="truncate text-xs text-muted-foreground">
              {stage === 'exercise'
                ? `${EXERCISE_TYPE_LABELS[exercise.type]} · ${exercise.tasks.length} заданий`
                : sr(topic.titleSr || '', script)}
            </p>
          </div>
          <span className="shrink-0 text-sm font-medium text-muted-foreground">{counter}</span>
        </div>
        <div className="mt-2 flex items-center gap-1.5" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Прогресс темы">
          {topic.exercises.map((ex, i) => (
            <span
              key={ex.id}
              className={cn(
                'h-2 w-2 rounded-full transition-colors',
                done[i]
                  ? 'bg-[hsl(var(--success))]'
                  : stage === 'exercise' && i === exIdx
                    ? 'bg-[hsl(var(--primary))]'
                    : 'bg-secondary'
              )}
            />
          ))}
        </div>
      </header>

      <div className="mx-auto w-full py-4 lg:w-[680px]">
        {stage === 'rule' && (
          <div className="rounded-xl border border-border bg-card px-4 py-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-[hsl(var(--ink3))]">Правило</p>
            <RuleText text={topic.rule.summaryRu} />
            {topic.rule.examples?.length > 0 && (
              <ul className="mt-3 space-y-1">
                {topic.rule.examples.map((ex, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-medium">{sr(ex.sr, script)}</span>
                    {ex.ru ? <span className="text-muted-foreground"> — {ex.ru}</span> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {stage === 'menu' && (
          <div className="overflow-hidden rounded-xl border border-border">
            <button
              type="button"
              onClick={() => { resetAnswer(); setShowRule(false); setStage('rule'); }}
              className="flex w-full items-center gap-3 border-t border-border px-4 py-3 text-left transition-colors first:border-t-0 hover:bg-secondary"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <BookOpen className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">Правило</span>
                <span className="block truncate text-xs text-muted-foreground">
                  Описание темы с примерами
                </span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </button>
            {topic.exercises.map((ex, i) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => startExercise(i)}
                className="flex w-full items-center gap-3 border-t border-border px-4 py-3 text-left transition-colors hover:bg-secondary"
              >
                <span className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  done[i] ? 'bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]' : 'bg-secondary text-muted-foreground'
                )}>
                  {done[i] ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {ex.instructionRu || EXERCISE_TYPE_LABELS[ex.type]}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {EXERCISE_TYPE_LABELS[ex.type]} · {ex.tasks.length} заданий
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        {stage === 'exercise' && (
          <button
            type="button"
            onClick={() => setShowRule((v) => !v)}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-muted"
          >
            <BookOpen className="h-3.5 w-3.5" />
            {showRule ? 'Скрыть правило' : 'Показать правило'}
          </button>
        )}

        {stage === 'exercise' && showRule && (
          <div className="mb-5 rounded-xl border border-border bg-card px-4 py-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-[hsl(var(--ink3))]">Правило</p>
            <RuleText text={topic.rule.summaryRu} />
          </div>
        )}

        {cur && (
          <div key={`${exercise.id}-${cur.id}`} className="slide-up rounded-[28px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
          <TaskView
            exercise={exercise}
            task={cur}
            script={script}
            selected={selected}
            onSelect={setSelected}
            textInput={textInput}
            onTextInput={setTextInput}
            orderPick={orderPick}
            setOrderPick={setOrderPick}
            orderUsed={orderUsed}
            setOrderUsed={setOrderUsed}
            checked={checked}
            onEnter={() => {
              if (checked === null) { if (canCheck()) check(); }
              else handleNext();
            }}
          />
          </div>
        )}
      </div>

      <div className="flex-1" />

      <div className="sticky bottom-0 -mx-5 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto w-full lg:w-[680px]">
          <div className="mb-3 min-h-[28px]">
            {checked && (
              <div className={cn('flex items-start gap-2 text-sm font-medium', checked === 'correct' ? 'text-[hsl(var(--success))]' : 'text-[hsl(var(--error))]')}>
                {checked === 'correct' ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : <X className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>
                  {checked === 'correct' ? 'Правильно!' : (
                    <>Не совсем. Правильный ответ: <span className="font-semibold">{cur?.answer}</span></>
                  )}
                </span>
              </div>
            )}
          </div>
          {stage === 'rule' ? (
            <button
              type="button"
              className="btn-push btn-gradient w-full px-5 py-3"
              onClick={handleNext}
            >
              К упражнениям
            </button>
          ) : stage === 'menu' ? (
            <p className="py-3 text-center text-sm text-muted-foreground">
              Выберите упражнение, чтобы начать. Каждое можно пройти в любом порядке.
            </p>
          ) : checked === null ? (
            <button
              type="button"
              className="btn-push btn-gradient w-full px-5 py-3 disabled:opacity-50"
              disabled={!canCheck()}
              onClick={check}
            >
              Проверить
            </button>
          ) : checked === 'wrong' ? (
            <div className="flex gap-3">
              <button
                type="button"
                className="btn-push flex-1 bg-secondary px-5 py-3 text-secondary-foreground"
                onClick={resetAnswer}
              >
                Повторить
              </button>
              <button
                type="button"
                className="btn-push btn-gradient flex-1 px-5 py-3"
                onClick={handleNext}
              >
                {taskIdx + 1 >= exercise.tasks.length ? 'Завершить' : 'Дальше'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-push w-full bg-[hsl(var(--success))] px-5 py-3 text-white"
              onClick={handleNext}
            >
              {taskIdx + 1 >= exercise.tasks.length ? 'Завершить упражнение' : 'Дальше'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function WeakRunner({
  weakSet,
  script,
  onBack,
  onFixError,
}: {
  weakSet: WeakSet;
  script: Script;
  onBack: () => void;
  onFixError?: (grammarTopic: string) => void;
}) {
  const tasks = weakSet.tasks;
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [fixed, setFixed] = useState(0);
  const [finished, setFinished] = useState(false);
  const nextTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (nextTimer.current !== null) window.clearTimeout(nextTimer.current);
  }, []);

  const cur = tasks[pos];

  const resetAnswer = () => {
    setSelected(null);
    setTextInput('');
    setChecked(null);
  };

  const canCheck = (): boolean => {
    if (!cur || checked !== null) return false;
    if (cur.exercise.type === 'choice') return selected !== null;
    return textInput.trim().length > 0;
  };

  const check = () => {
    if (!cur) return;
    const ok =
      cur.exercise.type === 'choice'
        ? selected !== null && normalizeAnswer(selected) === normalizeAnswer(cur.task.answer)
        : isCorrectAnswer(textInput, cur.task);
    setChecked(ok ? 'correct' : 'wrong');
    if (ok) {
      setCorrectCount((n) => n + 1);
      onFixError?.(cur.grammarTopic);
      setFixed((n) => n + 1);
      // Автопереход: «Проверить» + «Далее» в один клик
      nextTimer.current = window.setTimeout(handleNext, 650);
    }
  };

  const handleNext = () => {
    if (nextTimer.current !== null) {
      window.clearTimeout(nextTimer.current);
      nextTimer.current = null;
    }
    if (pos + 1 >= tasks.length) {
      setFinished(true);
      return;
    }
    setPos((p) => p + 1);
    resetAnswer();
  };

  if (finished) {
    const pct = tasks.length ? Math.round((correctCount / tasks.length) * 100) : 0;
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]">
          <Check className="h-8 w-8" />
        </div>
        <h2 className="font-display text-2xl">Тренировка слабых мест</h2>
        <p className="text-lg font-medium">
          {correctCount} из {tasks.length} правильно · {pct}%
        </p>
        {fixed > 0 && (
          <p className="text-sm text-muted-foreground">
            Погашено ошибок: {fixed}. Темы: {weakSet.topics.map(([, title]) => title).join(' · ')}.
          </p>
        )}
        <div className="flex w-full max-w-xs flex-col gap-3">
          <button
            type="button"
            className="btn-push btn-gradient px-6 py-3"
            onClick={onBack}
          >
            К списку тем
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl lg:max-w-none lg:w-[900px] flex-col px-5">
      <header className="screen-header sticky top-0 z-40 -mx-5 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="К списку тем"
            className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-medium">Слабые места</p>
            <p className="truncate text-xs text-muted-foreground">
              {cur?.topicTitle ?? ''}
            </p>
          </div>
          <span className="shrink-0 text-sm font-medium text-muted-foreground">{pos + 1}/{tasks.length}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuenow={pos + (checked ? 1 : 0)} aria-valuemin={0} aria-valuemax={tasks.length}>
          <div className="h-full rounded-full bg-[hsl(var(--primary))] transition-all" style={{ width: `${((pos + (checked ? 1 : 0)) / tasks.length) * 100}%` }} />
        </div>
      </header>

      <div className="mx-auto w-full py-4 lg:w-[680px]">
        {cur && (
          <div key={`${cur.exercise.id}-${cur.task.id}-${pos}`} className="slide-up rounded-[28px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
          <TaskView
            exercise={cur.exercise}
            task={cur.task}
            script={script}
            selected={selected}
            onSelect={setSelected}
            textInput={textInput}
            onTextInput={setTextInput}
            orderPick={[]}
            setOrderPick={() => undefined}
            orderUsed={[]}
            setOrderUsed={() => undefined}
            checked={checked}
            onEnter={() => {
              if (checked === null) { if (canCheck()) check(); }
              else handleNext();
            }}
          />
          </div>
        )}
      </div>

      <div className="flex-1" />

      <div className="sticky bottom-0 -mx-5 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto w-full lg:w-[680px]">
          <div className="mb-3 min-h-[28px]">
            {checked && (
              <div className={cn('flex items-start gap-2 text-sm font-medium', checked === 'correct' ? 'text-[hsl(var(--success))]' : 'text-[hsl(var(--error))]')}>
                {checked === 'correct' ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : <X className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>
                  {checked === 'correct' ? 'Правильно! Ошибка по теме погашена.' : (
                    <>Не совсем. Правильный ответ: <span className="font-semibold">{cur?.task.answer}</span></>
                  )}
                </span>
              </div>
            )}
          </div>
          {checked === null ? (
            <button
              type="button"
              className="btn-push btn-gradient w-full px-5 py-3 disabled:opacity-50"
              disabled={!canCheck()}
              onClick={check}
            >
              Проверить
            </button>
          ) : checked === 'wrong' ? (
            <div className="flex gap-3">
              <button
                type="button"
                className="btn-push flex-1 bg-secondary px-5 py-3 text-secondary-foreground"
                onClick={resetAnswer}
              >
                Повторить
              </button>
              <button
                type="button"
                className="btn-push btn-gradient flex-1 px-5 py-3"
                onClick={handleNext}
              >
                {pos + 1 >= tasks.length ? 'Завершить' : 'Дальше'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-push w-full bg-[hsl(var(--success))] px-5 py-3 text-white"
              onClick={handleNext}
            >
              {pos + 1 >= tasks.length ? 'Завершить' : 'Дальше'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TaskView({
  exercise,
  task,
  script,
  selected,
  onSelect,
  textInput,
  onTextInput,
  orderPick,
  setOrderPick,
  orderUsed,
  setOrderUsed,
  checked,
  onEnter,
}: {
  exercise: TrainerExercise;
  task: TrainerTask;
  script: Script;
  selected: string | null;
  onSelect: (v: string) => void;
  textInput: string;
  onTextInput: (v: string) => void;
  orderPick: string[];
  setOrderPick: (v: string[]) => void;
  orderUsed: number[];
  setOrderUsed: (v: number[]) => void;
  checked: 'correct' | 'wrong' | null;
  /** Enter в поле ввода: проверить ответ / перейти дальше. */
  onEnter?: () => void;
}) {
  const t = exercise.type;
  const isChoiceLike = t === 'choice' || t === 'match';
  const isOrder = t === 'order';
  const isInput = !isChoiceLike && !isOrder;

  const promptText = task.text ?? (task.words ? task.words.join(' / ') : '');
  // For choice/match show the prompt; for input also show prompt
  const showPrompt = promptText.length > 0;

  // Build order bank (shuffle once per task)
  const orderBank = useMemo(() => {
    if (t !== 'order') return [] as string[];
    const words = task.words && task.words.length > 0 ? task.words : [];
    return shuffle(words);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id, task.id, t]);

  // Shuffle choice/match options once per task so the right answer isn't always first
  const choiceOptions = useMemo(() => {
    if (!isChoiceLike) return [] as string[];
    return shuffle(task.options ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id, task.id, isChoiceLike]);

  return (
    <div className="w-full">
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[hsl(var(--ink3))]">
        {exercise.instructionRu || exercise.titleEn || 'Задание'}
      </p>
      {exercise.text && (
        <div className="mb-4 rounded-xl border bg-secondary/40 px-4 py-3 text-sm leading-relaxed">
          {exercise.text}
        </div>
      )}

      {showPrompt && (
        <div className="mb-4 rounded-xl border bg-card px-4 py-4">
          <p className="font-serifbian text-[17px] leading-relaxed">{sr(promptText, script)}</p>
        </div>
      )}

      {isChoiceLike && (
        <div className="grid gap-3">
          {choiceOptions.map((opt) => {
            const isSelected = selected === opt;
            const isAnswer = normalizeAnswer(opt) === normalizeAnswer(task.answer);
            const showCorrect = checked !== null && isAnswer;
            const showWrong = checked === 'wrong' && isSelected && !isAnswer;
            return (
              <button
                key={opt}
                type="button"
                disabled={checked !== null}
                onClick={() => onSelect(opt)}
                className={cn(
                  'w-full rounded-xl border px-4 py-3 text-left text-[15px] font-medium transition-all',
                  checked === null && (isSelected ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)] text-[hsl(var(--primary))]' : 'border-border bg-card hover:bg-secondary'),
                  showCorrect && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]',
                  showWrong && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))]',
                  checked !== null && !showCorrect && !showWrong && 'border-border bg-card opacity-60'
                )}
              >
                {sr(opt, script)}
              </button>
            );
          })}
        </div>
      )}

      {isOrder && (
        <div>
          <div className={cn(
            'mb-4 flex min-h-[56px] flex-wrap items-center gap-2 rounded-xl border px-3 py-3',
            checked === null && 'dash-quiet bg-secondary/40',
            checked === 'correct' && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))]',
            checked === 'wrong' && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))]'
          )}>
            {orderPick.length === 0 && <span className="text-sm text-muted-foreground">Составьте ответ из слов ниже:</span>}
            {orderPick.map((w, i) => (
              <button
                key={`${w}-${i}`}
                type="button"
                disabled={checked !== null}
                onClick={() => {
                  const nextPick = orderPick.filter((_, j) => j !== i);
                  const nextUsed = orderUsed.filter((_, j) => j !== i);
                  setOrderPick(nextPick);
                  setOrderUsed(nextUsed);
                }}
                className="rounded-lg border border-[hsl(var(--primary))] bg-card px-3 py-1.5 text-sm font-medium text-[hsl(var(--primary))]"
              >
                {sr(w, script)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {orderBank.map((w, i) => {
              const used = orderUsed.includes(i);
              return (
                <button
                  key={`${w}-${i}`}
                  type="button"
                  disabled={used || checked !== null}
                  onClick={() => { setOrderPick([...orderPick, w]); setOrderUsed([...orderUsed, i]); }}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors',
                    used ? 'invisible' : 'border-border bg-card hover:bg-secondary'
                  )}
                >
                  {sr(w, script)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {isInput && (
        <div>
          <input
            type="text"
            value={textInput}
            disabled={checked !== null}
            onChange={(e) => onTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }}
            placeholder="Введите ответ по-сербски…"
            className={cn(
              'w-full rounded-xl border bg-card px-4 py-3 text-[15px] outline-none transition-colors',
              checked === null && 'border-border focus:border-[hsl(var(--primary))]',
              checked === 'correct' && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))]',
              checked === 'wrong' && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))]'
            )}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          {checked === 'wrong' && task.alternatives && task.alternatives.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              Также принимается: {task.alternatives.join(' / ')}
            </p>
          )}
          {t === 'translate' && (
            <p className="mt-2 text-xs text-muted-foreground">Подсказка: отвечайте на сербском (латиница).</p>
          )}
        </div>
      )}
    </div>
  );
}
