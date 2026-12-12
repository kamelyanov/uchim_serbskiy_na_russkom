import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, Heart, X, Zap } from 'lucide-react';
import type { Script } from '../types';
import type { Exercise } from '../types';
import { shuffleExerciseOptions } from '../lib/shuffle-exercise';
import { ExerciseView } from '../components/exercises/ExerciseView';
import { useExerciseAnswer } from '../hooks/useExerciseAnswer';
import { useAutoAdvance } from '../hooks/useAutoAdvance';
import { Owl } from '../components/Owl';
import { cn } from '@/lib/utils';

const MAX_HEARTS = 9;

interface Props {
  exercises: Exercise[];
  sectionTitle: string;
  color: string;
  colorDeep: string;
  script: Script;
  onExit: () => void;
  onComplete: (xp: number, correct: number, mistakes: number) => void;
  onOpenGrammar: () => void;
}

export function MarathonRunner({
  exercises,
  sectionTitle,
  color,
  colorDeep,
  script,
  onExit,
  onComplete,
  onOpenGrammar,
}: Props) {
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const answer = useExerciseAnswer(exercises[index]);
  const { checked, setChecked, setWrongMarks, canCheck } = answer;
  const [xp, setXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [failed, setFailed] = useState(false);
  const exerciseRef = useRef<HTMLDivElement>(null);
  const isFirstExercise = useRef(true);
  const { schedule } = useAutoAdvance();

  // При переходе к следующему упражнению мягко скроллим к его началу,
  // чтобы страница не «прыгала» в самый верх
  useLayoutEffect(() => {
    if (isFirstExercise.current) {
      isFirstExercise.current = false;
      return;
    }
    (document.activeElement as HTMLElement | null)?.blur();
    exerciseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [index]);

  // Варианты ответа перемешиваются один раз на упражнение, чтобы правильный
  // ответ не был всегда первым.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const exercise = useMemo(() => shuffleExerciseOptions(exercises[index]), [exercises[index]]);
  const progress = (index + (checked ? 1 : 0)) / exercises.length;

  const check = () => {
    if (answer.check()) {
      setWrongMarks([]);
      setXp((x) => x + 10);
      setCorrectCount((c) => c + 1);
      // Автопереход: «Проверить» + «Продолжить» в один клик
      schedule(next, 500);
    } else {
      setMistakes((m) => m + 1);
      const h = hearts - 1;
      setHearts(h);
      if (h <= 0) setFailed(true);
    }
  };

  // «Повторить»: то же задание сначала, неверный выбор остаётся подсвечен красным
  const retry = () => {
    answer.retry();
    // Меняем key контейнера, чтобы дочерние упражнения (банк слов, плитки)
    // сбросили внутреннее состояние и слова снова стали доступны.
    setAttempt((a) => a + 1);
  };

  const next = () => {
    if (index + 1 >= exercises.length) {
      onComplete(xp + 10, correctCount, mistakes); // +10 completion bonus
      return;
    }
    setIndex((i) => i + 1);
    answer.reset();
  };

  const onMatchComplete = (matchMistakes: number) => {
    if (matchMistakes === 0) {
      setChecked('correct');
      setXp((x) => x + 10);
      setCorrectCount((c) => c + 1);
      // Автопереход, как после «Проверить» с верным ответом
      schedule(next, 500);
    } else {
      setChecked('wrong');
      setMistakes((m) => m + matchMistakes);
      const h = Math.max(0, hearts - matchMistakes);
      setHearts(h);
      if (h <= 0) setFailed(true);
      // Пары уже соединены — повторить нельзя, переходим дальше сами
      schedule(next, 1500);
    }
  };

  if (failed) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-5 px-6 text-center">
        <Owl size={130} mood="sad" />
        <h2 className="font-display text-2xl">Кажется, вам нужно повторить материал</h2>
        <p className="max-w-sm font-semibold text-muted-foreground">
          Жизни закончились. Повторите материал справочника и попробуйте пройти марафон ещё раз.
        </p>
        <button
          type="button"
          className="btn-push btn-gradient w-full max-w-xs px-6 py-3"
          onClick={onExit}
        >
          На главную
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl lg:max-w-none lg:w-[900px] flex-col px-5">
      {/* Top bar */}
      <div className="flex items-center gap-3 pt-2 pb-2">
        <button
          type="button"
          onClick={onExit}
          aria-label="Выйти из марафона"
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary cursor-pointer focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
        >
          <X className="h-6 w-6" />
        </button>
        <div
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progress * 100}%`, backgroundColor: `hsl(${color})` }}
          />
        </div>
        <div className="flex items-center gap-1 font-medium" style={{ color: `hsl(${colorDeep})` }}>
          <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
          {xp}
        </div>
        <div className="flex items-center gap-1 font-medium text-[hsl(var(--error))]">
          <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
          <span aria-label={`Осталось жизней: ${hearts}`}>{hearts}</span>
        </div>
      </div>

      {/* Exercise body */}
      <div className="mx-auto w-full lg:w-[600px]">
        <div ref={exerciseRef} className="flex scroll-mt-16 flex-col items-start py-4" key={`marathon-${index}-${attempt}`}>
        <p
          className="mb-1 text-xs font-medium uppercase tracking-widest"
          style={{ color: `hsl(${color})` }}
        >
          Marathon · {sectionTitle} · {index + 1}/{exercises.length}
        </p>
        <ExerciseView exercise={exercise} script={script} answer={answer} onMatchComplete={onMatchComplete} />
        </div>
      </div>

      {/* Spacer: прижимает нижний блок к низу даже на коротких заданиях */}
      <div className="flex-1" />

      {/* Bottom: проверка/фидбек + грамматика, приколочены к низу экрана */}
      <div className="sticky bottom-0 -mx-5 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto w-full lg:w-[600px]">
          {/* Фидбек занимает место всегда — кнопка не прыгает при появлении */}
          <div className="mb-3 flex min-h-[32px] items-center">
            {checked !== null && (
              <div className="slide-up flex items-center gap-2">
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full',
                    checked === 'correct'
                      ? 'bg-[hsl(var(--success))] text-white'
                      : 'bg-[hsl(var(--error))] text-white'
                  )}
                >
                  {checked === 'correct' ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
                </span>
                <p
                  className={cn(
                    'text-base font-semibold',
                    checked === 'correct' ? 'text-[hsl(var(--success))]' : 'text-[hsl(var(--error))]'
                  )}
                >
                  {checked === 'correct' ? 'Отлично!' : 'Не совсем…'}
                </p>
              </div>
            )}
          </div>
          {checked === null ? (
            exercise.type === 'match' ? (
              <p className="flex min-h-[52px] items-center justify-center text-center font-medium text-muted-foreground">
                Соедините все пары, чтобы продолжить
              </p>
            ) : (
              <button
                type="button"
                className="btn-push btn-gradient w-full px-5 py-3"
                disabled={!canCheck}
                onClick={check}
              >
                Проверить
              </button>
            )
          ) : (
            <button
              type="button"
              className={cn(
                'btn-push w-full px-5 py-3 text-white',
                checked === 'correct' ? 'bg-[hsl(var(--success))]' : 'bg-[hsl(var(--error))]'
              )}
              onClick={checked === 'wrong' && exercise.type !== 'match' ? retry : next}
              disabled={checked === 'correct'}
            >
              {checked === 'correct'
                ? 'Отлично!'
                : checked === 'wrong' && exercise.type !== 'match'
                  ? 'Повторить'
                  : 'Продолжить'}
            </button>
          )}
          <button
            type="button"
            onClick={onOpenGrammar}
            className="mx-auto mt-3 flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Грамматика
          </button>
        </div>
      </div>
    </div>
  );
}
