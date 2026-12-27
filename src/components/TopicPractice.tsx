import { useMemo, useState } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import type { Exercise, Script } from '../types';
import type { VocabWord } from '../data/vocab';
import type { TopicPack } from '../data/topics';
import { buildTopicPractice } from '../lib/topic-session';
import { shuffleExerciseOptions } from '../lib/shuffle-exercise';
import { useExerciseAnswer } from '../hooks/useExerciseAnswer';
import { ExerciseView } from './exercises/ExerciseView';
import { ExerciseActionBar, ExerciseButton } from './ExerciseActions';
import { cn } from '@/lib/utils';

interface Props {
  topic: TopicPack;
  words: VocabWord[];
  wordPool: VocabWord[];
  script: Script;
  onExit: () => void;
  onFinish: (correct: number, total: number) => void;
}

/** Итоговая практика темы: серия заданий с попытками до верного ответа. */
export function TopicPractice({ topic, words, wordPool, script, onExit, onFinish }: Props) {
  const [exercises, setExercises] = useState<Exercise[]>(() =>
    buildTopicPractice(topic, words, wordPool)
  );
  const [attempt, setAttempt] = useState(0);

  if (exercises.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-muted-foreground">Для этой темы пока не хватает слов или фраз для практики.</p>
        <button type="button" className="btn-push bg-secondary px-6 py-3 text-secondary-foreground" onClick={onExit}>
          К теме
        </button>
      </div>
    );
  }

  return (
    <PracticeRunner
      key={attempt}
      topic={topic}
      exercises={exercises}
      script={script}
      onExit={onExit}
      onFinish={onFinish}
      onRestart={() => {
        setExercises(buildTopicPractice(topic, words, wordPool));
        setAttempt((n) => n + 1);
      }}
    />
  );
}

function PracticeRunner({
  topic,
  exercises,
  script,
  onExit,
  onFinish,
  onRestart,
}: {
  topic: TopicPack;
  exercises: Exercise[];
  script: Script;
  onExit: () => void;
  onFinish: (correct: number, total: number) => void;
  onRestart: () => void;
}) {
  const [pos, setPos] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hadMistake, setHadMistake] = useState(false);
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const exercise = useMemo(() => shuffleExerciseOptions(exercises[pos]), [exercises, pos]);
  const answer = useExerciseAnswer(exercise);
  const { checked, canCheck } = answer;

  const check = () => {
    const ok = answer.check();
    if (!ok) {
      setMistakes((m) => m + 1);
      setHadMistake(true);
    } else if (!hadMistake) {
      setFirstTryCorrect((n) => n + 1);
    }
  };

  const retry = () => {
    answer.retry();
    setAttempt((n) => n + 1);
  };

  const next = () => {
    if (pos + 1 >= exercises.length) {
      setFinished(true);
      onFinish(firstTryCorrect, exercises.length);
      return;
    }
    setPos((p) => p + 1);
    setHadMistake(false);
    answer.reset();
    setAttempt((n) => n + 1);
  };

  if (finished) {
    const pct = exercises.length
      ? Math.round((firstTryCorrect / exercises.length) * 100)
      : 0;
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]">
          <Check className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl">Практика пройдена</h2>
        <p className="font-semibold text-muted-foreground">{topic.titleRu}</p>
        <p className="text-lg font-medium">
          {firstTryCorrect} из {exercises.length} с первого раза · {pct}%
        </p>
        {mistakes > 0 && (
          <p className="text-sm text-muted-foreground">
            Ошибок: {mistakes}. Можно пройти практику ещё раз — задания и порядок обновятся.
          </p>
        )}
        <div className="flex w-full max-w-xs flex-col gap-3">
          <button type="button" className="btn-push btn-gradient px-6 py-3" onClick={onRestart}>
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

  const total = exercises.length;
  const progress = (pos + (checked ? 1 : 0)) / total;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 lg:w-[900px] lg:max-w-none">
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
            <p className="truncate text-[15px] font-medium">{topic.titleRu}</p>
            <p className="truncate text-xs text-muted-foreground">Итоговая практика</p>
          </div>
          <span className="shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
            {pos + 1}/{total}
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Прогресс практики"
        >
          <div
            className="h-full rounded-full bg-[hsl(var(--primary))] transition-all duration-300"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </header>

      <div className="mx-auto w-full py-4 lg:w-[680px]">
        <div
          key={`${pos}-${attempt}`}
          className="slide-up rounded-[28px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]"
        >
          <ExerciseView
            exercise={exercise}
            script={script}
            answer={answer}
            onMatchComplete={() => undefined}
          />
        </div>
      </div>

      <div className="flex-1" />

      <ExerciseActionBar>
        <div className="mb-3 min-h-[28px]">
          {checked && (
            <div
              className={cn(
                'flex items-start gap-2 text-sm font-medium',
                checked === 'correct' ? 'text-[hsl(var(--success))]' : 'text-[hsl(var(--error))]'
              )}
            >
              {checked === 'correct' ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{checked === 'correct' ? 'Правильно!' : 'Не совсем. Попробуйте ещё раз.'}</span>
            </div>
          )}
        </div>
        {checked === null ? (
          <ExerciseButton disabled={!canCheck} onClick={check}>
            Проверить
          </ExerciseButton>
        ) : checked === 'wrong' ? (
          <ExerciseButton onClick={retry}>Повторить</ExerciseButton>
        ) : (
          <ExerciseButton tone="success" onClick={next}>
            {pos + 1 >= total ? 'Завершить' : 'Дальше'}
          </ExerciseButton>
        )}
      </ExerciseActionBar>
    </div>
  );
}
