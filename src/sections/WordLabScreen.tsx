import { useMemo, useState } from 'react';
import { ArrowLeft, Beaker, Check, Lightbulb, RotateCcw, X } from 'lucide-react';
import type { MorphemeBuildExercise, Script } from '../types';
import { wordLabRoots, wordLabDistractors, otherParts, type WordLabRoot } from '../data/wordlab';
import { MorphemeBuildExerciseView } from '../components/exercises/MorphemeBuildExercise';
import { SpeakerButton } from '../components/SpeakerButton';
import { MainMenu, type MainSection } from '../components/MainMenu';
import { sr } from '../lib/transliterate';
import { cn } from '@/lib/utils';

interface Props {
  script: Script;
  onBack: () => void;
  /** Навигация по основным разделам (меню под шапкой). */
  onNavigate?: (section: MainSection) => void;
}

type Mode = 'list' | 'detail' | 'train' | 'mixed' | 'quiz';

function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Упражнение «собери слово» из члена семьи + отвлекатели. */
function buildExercise(root: WordLabRoot, memberIndex: number): MorphemeBuildExercise {
  const m = root.members[memberIndex];
  const foreign = shuffled(otherParts(root.id)).slice(0, 3);
  const generic = shuffled(wordLabDistractors.filter((d) => !m.parts.includes(d))).slice(0, 3);
  return {
    type: 'morpheme-build',
    ru: m.ru,
    morphemes: m.parts,
    extra: [...foreign, ...generic],
    word: m.word,
  };
}

export function WordLabScreen({ script, onBack, onNavigate }: Props) {
  const [mode, setMode] = useState<Mode>('list');
  const [rootId, setRootId] = useState<string | null>(null);

  const root = wordLabRoots.find((r) => r.id === rootId) ?? null;

  const goBack = () => {
    if (mode === 'detail') setMode('list');
    else if (mode === 'train' || mode === 'mixed' || mode === 'quiz') setMode('list');
    else onBack();
  };

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-5 pb-10">
      <div className="pointer-events-none sticky top-0 z-40 -mx-5 mb-4">
      <header className="screen-header pointer-events-auto relative z-10 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goBack}
            aria-label="Назад"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="flex items-center gap-2 font-display text-2xl text-[hsl(var(--primary))]">
            <Beaker className="h-5 w-5" aria-hidden="true" />
            Лаборатория слов
          </h1>
        </div>
      </header>
      {mode === 'list' && onNavigate && <MainMenu current="lab" onNavigate={onNavigate} />}
      </div>

      {mode === 'list' && (
        <RootList
          onPick={(id) => { setRootId(id); setMode('detail'); }}
          onMixed={() => setMode('mixed')}
          onQuiz={() => setMode('quiz')}
          script={script}
        />
      )}
      {mode === 'detail' && root && (
        <RootDetail root={root} script={script} onTrain={() => setMode('train')} />
      )}
      {mode === 'train' && root && (
        <BuildRunner key={root.id} script={script} title={`Собрать слова: ${root.gloss}`} exercises={root.members.map((_, i) => buildExercise(root, i))} />
      )}
      {mode === 'mixed' && (
        <BuildRunner
          key="mixed"
          script={script}
          title="Смешанная тренировка"
          exercises={mixedExercises()}
        />
      )}
      {mode === 'quiz' && <RecognizeRunner key="quiz" script={script} />}
    </div>
  );
}

/** 10 случайных слов из всех семей. */
function mixedExercises(): MorphemeBuildExercise[] {
  const all: { root: WordLabRoot; i: number }[] = [];
  for (const r of wordLabRoots) r.members.forEach((_, i) => all.push({ root: r, i }));
  return shuffled(all)
    .slice(0, 10)
    .map(({ root, i }) => buildExercise(root, i));
}

function RootList({ onPick, onMixed, onQuiz, script }: { onPick: (id: string) => void; onMixed: () => void; onQuiz: () => void; script: Script }) {
  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-muted-foreground">
        Один корень — десятки слов. Выберите корень и посмотрите, как приставки и
        суффиксы собирают из него целую семью — почти как в русском.
      </p>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onMixed}
          className="lift w-full rounded-[20px] border border-[hsl(var(--primary)/0.4)] bg-[hsl(var(--primary)/0.08)] p-5 text-left cursor-pointer"
        >
          <p className="text-[15px] font-medium text-[hsl(var(--primary))]">Смешанная тренировка</p>
          <p className="mt-1 text-[13px] text-muted-foreground">10 случайных слов из всех семей</p>
        </button>
        <button
          type="button"
          onClick={onQuiz}
          className="lift w-full rounded-[20px] border border-border bg-card p-5 text-left cursor-pointer"
        >
          <p className="text-[15px] font-medium">Понимаешь ли?</p>
          <p className="mt-1 text-[13px] text-muted-foreground">10 слов → выбрать перевод</p>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {wordLabRoots.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => onPick(r.id)}
            className="lift w-full rounded-[20px] border border-border bg-card p-5 text-left cursor-pointer"
          >
            <p className="text-[11px] font-semibold uppercase leading-tight tracking-[0.04em] text-[hsl(var(--ink3))]">
              Корень
            </p>
            <p className="font-serifbian text-[17px] text-[hsl(var(--primary))]">
              {sr(r.root, script)}-
            </p>
            <p className="mt-1 text-[15px] font-medium">{r.gloss}</p>
            <p className="mt-1 text-xs font-medium tabular-nums text-muted-foreground">
              {r.members.length} слов в семье
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

function RootDetail({
  root,
  script,
  onTrain,
}: {
  root: WordLabRoot;
  script: Script;
  onTrain: () => void;
}) {
  return (
    <div>
      <div className="mb-4 rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
        <p className="font-serifbian text-3xl font-medium text-[hsl(var(--primary))]">
          {sr(root.root, script)}-
        </p>
        <p className="mt-1 font-medium">{root.gloss}</p>
      </div>

      <div className="mb-4 flex items-start gap-2 rounded-xl border border-border bg-secondary/50 p-4">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
        <p className="text-sm font-semibold leading-relaxed">{root.insight}</p>
      </div>

      <div className="mb-4 overflow-hidden rounded-xl border border-border">
        {root.members.map((m, i) => (
          <div
            key={m.word}
            className={cn(
              'flex items-center gap-3 px-4 py-3',
              i > 0 && 'border-t border-border'
            )}
          >
            <div className="min-w-0 flex-1">
              <p className="font-serifbian text-lg font-medium">
                {m.parts.map((p, j) => (
                  <span key={j}>
                    <span className={cn(p === root.root || p.startsWith(root.root) || root.root.startsWith(p) ? 'text-[hsl(var(--primary))]' : 'text-muted-foreground')}>
                      {sr(p, script)}
                    </span>
                    {j < m.parts.length - 1 && <span className="text-muted-foreground/50">·</span>}
                  </span>
                ))}
              </p>
              <p className="text-sm font-semibold text-muted-foreground">{m.ru}</p>
            </div>
            <SpeakerButton text={m.word} rate={0.85} />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onTrain}
        className="btn-push btn-gradient w-full rounded-xl px-4 py-2.5 font-medium uppercase tracking-wide"
      >
        Тренировать: собрать {root.members.length} слов
      </button>
    </div>
  );
}

/** Универсальный прогон сборки слов из морфем (одна семья или смешанный сет). */
function BuildRunner({
  exercises,
  script,
  title,
}: {
  exercises: MorphemeBuildExercise[];
  script: Script;
  title: string;
}) {
  const order = useMemo(() => shuffled(exercises.map((_, i) => i)), [exercises]);
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);
  const [wrongMarks, setWrongMarks] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const exercise = exercises[order[pos]];

  const canCheck = selected.length > 0 && checked === null;

  const check = () => {
    const answer = selected.join('');
    if (answer === exercise.word) {
      setChecked('correct');
    } else {
      setChecked('wrong');
      setMistakes((n) => n + 1);
      setWrongMarks((w) => [...w, answer]);
    }
  };

  const next = () => {
    if (pos + 1 >= order.length) {
      setDone(true);
    } else {
      setPos((p) => p + 1);
      setSelected([]);
      setChecked(null);
      setWrongMarks([]);
    }
  };

  const retry = () => {
    setSelected([]);
    setChecked(null);
  };

  if (done) {
    return (
      <div className="flex flex-col items-center pt-16 text-center">
        <Check className="mb-4 h-16 w-16 text-[hsl(var(--success))]" aria-hidden="true" />
        <h2 className="mb-2 font-display text-2xl">Все слова собраны!</h2>
        <p className="mb-1 font-medium">
          {title}: {order.length} слов, ошибок: {mistakes}
        </p>
        <p className="mb-4 text-sm font-semibold text-muted-foreground">
          Теперь эти слова не нужно учить по одному — вы знаете, как они устроены.
        </p>
        <button
          type="button"
          onClick={() => {
            setPos(0);
            setSelected([]);
            setChecked(null);
            setWrongMarks([]);
            setMistakes(0);
            setDone(false);
          }}
          className="btn-push rounded-xl bg-secondary px-6 py-2.5 font-medium uppercase tracking-wide text-secondary-foreground"
        >
          Ещё раз
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-muted-foreground">{title}</p>
      <div className="mb-4 flex items-center gap-2">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-[hsl(var(--primary))] transition-all"
            style={{ width: `${(pos / order.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {pos + 1}/{order.length}
        </span>
      </div>

      <MorphemeBuildExerciseView
        key={order[pos]}
        exercise={exercise}
        script={script}
        selected={selected}
        onChange={setSelected}
        checked={checked}
        wrongMarks={wrongMarks}
      />

      <div className="sticky bottom-0 -mx-5 mt-4 border-t border-border bg-background/95 px-4 py-4 backdrop-blur">
        {checked === null ? (
          <button
            type="button"
            onClick={check}
            disabled={!canCheck}
            className="btn-push btn-gradient w-full rounded-xl px-4 py-2.5 font-medium uppercase tracking-wide disabled:opacity-40"
          >
            Проверить
          </button>
        ) : checked === 'correct' ? (
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-medium text-[hsl(var(--success))]">
              <Check className="h-5 w-5" aria-hidden="true" />
              {sr(exercise.word, script)}
            </span>
            <button
              type="button"
              onClick={next}
              className="btn-push ml-auto rounded-xl bg-[hsl(var(--success))] px-6 py-2.5 font-medium uppercase tracking-wide text-white"
            >
              {pos + 1 >= order.length ? 'Готово' : 'Дальше'}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-medium text-[hsl(var(--error))]">
              <X className="h-5 w-5" aria-hidden="true" />
              Не так
            </span>
            <button
              type="button"
              onClick={retry}
              className="btn-push ml-auto flex items-center gap-1.5 rounded-xl bg-[hsl(var(--error))] px-6 py-2.5 font-medium uppercase tracking-wide text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Повторить
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Квиз «понимаешь ли?»: сербское слово → выбрать перевод из 4. */
function RecognizeRunner({ script }: { script: Script }) {
  const questions = useMemo(() => {
    const all = wordLabRoots.flatMap((r) => r.members.map((m) => ({ m, root: r })));
    return shuffled(all)
      .slice(0, 10)
      .map(({ m }) => {
        const distractors = shuffled(all.filter((x) => x.m.ru !== m.ru)).slice(0, 3).map((x) => x.m.ru);
        return { word: m.word, ru: m.ru, options: shuffled([m.ru, ...distractors]) };
      });
  }, []);

  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[pos];

  const pick = (opt: string) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === q.ru) setCorrectCount((n) => n + 1);
  };

  const next = () => {
    if (pos + 1 >= questions.length) setDone(true);
    else {
      setPos((p) => p + 1);
      setPicked(null);
    }
  };

  if (done) {
    return (
      <div className="flex flex-col items-center pt-16 text-center">
        <Check className="mb-4 h-16 w-16 text-[hsl(var(--success))]" aria-hidden="true" />
        <h2 className="mb-2 font-display text-2xl">Понимание проверено</h2>
        <p className="mb-4 font-medium">
          {correctCount} из {questions.length} верно
        </p>
        <p className="mb-4 text-sm font-semibold text-muted-foreground">
          Пропустили мимо глаз слово из знакомого корня? Зайдите в его семью и соберите слова.
        </p>
        <button
          type="button"
          onClick={() => { setPos(0); setPicked(null); setCorrectCount(0); setDone(false); }}
          className="btn-push rounded-xl bg-secondary px-6 py-2.5 font-medium uppercase tracking-wide text-secondary-foreground"
        >
          Ещё раз
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-muted-foreground">
        Как переводится это слово? (семья знакома — значит, и слово угадать можно)
      </p>
      <div className="mb-4 flex items-center gap-2">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-[hsl(var(--primary))] transition-all"
            style={{ width: `${((pos + (picked !== null ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {pos + 1}/{questions.length}
        </span>
      </div>

      <div className="mb-4 rounded-xl border border-border bg-card px-4 py-4 text-center">
        <p className="font-serifbian text-3xl font-medium">{sr(q.word, script)}</p>
      </div>

      <div className="grid gap-2.5">
        {q.options.map((opt) => {
          const isPicked = picked === opt;
          const isRight = opt === q.ru;
          const showState = picked !== null;
          return (
            <button
              key={opt}
              type="button"
              disabled={showState}
              onClick={() => pick(opt)}
              className={cn(
                'w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer',
                !showState && 'border-border bg-card hover:bg-secondary',
                showState && isRight && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]',
                showState && isPicked && !isRight && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))]',
                showState && !isRight && !isPicked && 'border-border bg-card opacity-60'
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="sticky bottom-0 -mx-5 mt-4 border-t border-border bg-background/95 px-4 py-4 backdrop-blur">
          <button
            type="button"
            onClick={next}
            className={cn(
              'btn-push w-full rounded-xl px-4 py-2.5 font-medium uppercase tracking-wide text-white',
              picked === q.ru ? 'bg-[hsl(var(--success))]' : 'bg-[hsl(var(--primary))]'
            )}
          >
            {pos + 1 >= questions.length ? 'Готово' : 'Дальше'}
          </button>
        </div>
      )}
    </div>
  );
}
