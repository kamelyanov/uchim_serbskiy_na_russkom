import { useMemo, useState } from 'react';
import { ArrowLeft, Beaker, Check, Lightbulb, RotateCcw, X } from 'lucide-react';
import type { MorphemeBuildExercise, Script } from '../types';
import { wordLabRoots, wordLabDistractors, otherParts, type WordLabRoot } from '../data/wordlab';
import { MorphemeBuildExerciseView } from '../components/exercises/MorphemeBuildExercise';
import { SpeakerButton } from '../components/SpeakerButton';
import { sr } from '../lib/transliterate';
import { cn } from '@/lib/utils';

interface Props {
  script: Script;
  onBack: () => void;
}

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

export function WordLabScreen({ script, onBack }: Props) {
  const [rootId, setRootId] = useState<string | null>(null);
  const [training, setTraining] = useState(false);

  const root = wordLabRoots.find((r) => r.id === rootId) ?? null;

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl px-4 pb-16">
      <header className="sticky top-0 z-40 -mx-4 mb-4 border-b-2 border-border bg-background/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (root ? (training ? setTraining(false) : setRootId(null)) : onBack())}
            aria-label="Назад"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="flex items-center gap-2 font-display text-lg text-[hsl(var(--primary))]">
            <Beaker className="h-5 w-5" aria-hidden="true" />
            Лаборатория слов
          </h1>
        </div>
      </header>

      {!root && <RootList onPick={setRootId} script={script} />}
      {root && !training && (
        <RootDetail root={root} script={script} onTrain={() => setTraining(true)} />
      )}
      {root && training && <Training key={root.id} root={root} script={script} />}
    </div>
  );
}

function RootList({ onPick, script }: { onPick: (id: string) => void; script: Script }) {
  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-muted-foreground">
        Один корень — десятки слов. Выберите корень и посмотрите, как приставки и
        суффиксы собирают из него целую семью — почти как в русском.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {wordLabRoots.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => onPick(r.id)}
            className="btn-push rounded-2xl border-2 border-b-4 border-border bg-card p-4 text-left transition-colors hover:bg-secondary cursor-pointer"
          >
            <p className="font-serifbian text-2xl font-bold text-[hsl(var(--primary))]">
              {sr(r.root, script)}-
            </p>
            <p className="mt-1 text-sm font-bold">{r.gloss}</p>
            <p className="mt-1 text-xs font-semibold text-muted-foreground">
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
      <div className="mb-4 rounded-2xl border-2 border-border bg-card p-4">
        <p className="font-serifbian text-3xl font-bold text-[hsl(var(--primary))]">
          {sr(root.root, script)}-
        </p>
        <p className="mt-1 font-bold">{root.gloss}</p>
      </div>

      <div className="mb-4 flex items-start gap-2 rounded-2xl border-2 border-border bg-secondary/50 p-4">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
        <p className="text-sm font-semibold leading-relaxed">{root.insight}</p>
      </div>

      <div className="mb-6 overflow-hidden rounded-2xl border-2 border-border">
        {root.members.map((m, i) => (
          <div
            key={m.word}
            className={cn(
              'flex items-center gap-3 px-4 py-3',
              i > 0 && 'border-t border-border'
            )}
          >
            <div className="min-w-0 flex-1">
              <p className="font-serifbian text-lg font-bold">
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
        className="btn-push w-full rounded-2xl bg-[hsl(var(--primary))] px-4 py-3 font-extrabold uppercase tracking-wide text-white"
      >
        Тренировать: собрать {root.members.length} слов
      </button>
    </div>
  );
}

function Training({ root, script }: { root: WordLabRoot; script: Script }) {
  const order = useMemo(
    () => shuffled(root.members.map((_, i) => i)),
    [root]
  );
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState<'correct' | 'wrong' | null>(null);
  const [wrongMarks, setWrongMarks] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const exercise = useMemo(
    () => buildExercise(root, order[pos]),
    [root, order, pos]
  );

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
        <h2 className="mb-2 font-display text-2xl">Семья собрана!</h2>
        <p className="mb-1 font-bold">
          {sr(root.root, script)}-: {order.length} слов, ошибок: {mistakes}
        </p>
        <p className="mb-6 text-sm font-semibold text-muted-foreground">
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
          className="btn-push rounded-2xl bg-secondary px-6 py-3 font-extrabold uppercase tracking-wide text-secondary-foreground"
        >
          Ещё раз
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-[hsl(var(--primary))] transition-all"
            style={{ width: `${(pos / order.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-extrabold text-muted-foreground">
          {pos + 1}/{order.length}
        </span>
      </div>

      <MorphemeBuildExerciseView
        key={`${root.id}-${order[pos]}`}
        exercise={exercise}
        script={script}
        selected={selected}
        onChange={setSelected}
        checked={checked}
        wrongMarks={wrongMarks}
      />

      <div className="sticky bottom-0 -mx-4 mt-6 border-t-2 border-border bg-background/95 px-4 py-4 backdrop-blur">
        {checked === null ? (
          <button
            type="button"
            onClick={check}
            disabled={!canCheck}
            className="btn-push w-full rounded-2xl bg-[hsl(var(--primary))] px-4 py-3 font-extrabold uppercase tracking-wide text-white disabled:opacity-40"
          >
            Проверить
          </button>
        ) : checked === 'correct' ? (
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-extrabold text-[hsl(var(--success))]">
              <Check className="h-5 w-5" aria-hidden="true" />
              {sr(exercise.word, script)}
            </span>
            <button
              type="button"
              onClick={next}
              className="btn-push ml-auto rounded-2xl bg-[hsl(var(--success))] px-6 py-3 font-extrabold uppercase tracking-wide text-white"
            >
              {pos + 1 >= order.length ? 'Готово' : 'Дальше'}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-extrabold text-[hsl(var(--error))]">
              <X className="h-5 w-5" aria-hidden="true" />
              Не так
            </span>
            <button
              type="button"
              onClick={retry}
              className="btn-push ml-auto flex items-center gap-1.5 rounded-2xl bg-[hsl(var(--error))] px-6 py-3 font-extrabold uppercase tracking-wide text-white"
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
