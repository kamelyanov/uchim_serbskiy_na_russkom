import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Target, Zap } from 'lucide-react';
import { Owl } from '../components/Owl';

interface Props {
  xp: number;
  total: number;
  mistakes: number;
  streak: number;
  /** Название следующего урока, если он есть. */
  nextLessonTitle?: string | null;
  onContinue: () => void;
  /** Переход к следующему уроку без возврата на карту. */
  onNextLesson?: () => void;
}

export function SummaryScreen({ xp, total, mistakes, streak, nextLessonTitle, onContinue, onNextLesson }: Props) {
  const accuracy = Math.max(0, Math.round(((total - mistakes) / total) * 100));
  const perfect = mistakes === 0;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    confetti({
      particleCount: perfect ? 160 : 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#195736', '#ffbf2e', '#6DBA8D', '#4F86BB', '#EA5150'],
    });
  }, [perfect]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md lg:max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
      <Owl size={140} mood="excited" className="float-slow" />
      <div>
        <h2 className="text-2xl font-semibold text-[hsl(var(--primary))]">
          {perfect ? 'Идеальный урок!' : 'Урок пройден!'}
        </h2>
        <p className="mt-1 font-medium text-muted-foreground">
          {perfect ? 'Ни одной ошибки. Sjajno!' : 'Так держать — svaka čast!'}
        </p>
      </div>

      <div className="grid w-full grid-cols-3 gap-2.5 pop-in-stagger">
        <div className="rounded-xl bg-secondary px-2 py-3">
          <Zap className="mx-auto mb-1 h-5 w-5 fill-[hsl(var(--gold))] text-[hsl(var(--gold))]" />
          <p className="text-lg font-semibold">+{xp}</p>
          <p className="text-xs text-muted-foreground">XP</p>
        </div>
        <div className="rounded-xl bg-secondary px-2 py-3">
          <Target className="mx-auto mb-1 h-5 w-5 text-[hsl(var(--primary))]" />
          <p className="text-lg font-semibold">{accuracy}%</p>
          <p className="text-xs text-muted-foreground">Точность</p>
        </div>
        <div className="rounded-xl bg-secondary px-2 py-3">
          <Flame className="mx-auto mb-1 h-5 w-5 fill-[hsl(var(--error))] text-[hsl(var(--error))]" />
          <p className="text-lg font-semibold">{streak}</p>
          <p className="text-xs text-muted-foreground">Серия</p>
        </div>
      </div>

      <button
        type="button"
        className="btn-push w-full bg-[hsl(var(--primary))] px-6 py-3.5 text-[hsl(var(--primary-foreground))]"
        onClick={onContinue}
      >
        Продолжить
      </button>

      {onNextLesson && (
        <button
          type="button"
          className="btn-push w-full border border-[hsl(var(--primary))] bg-background px-6 py-3 text-[hsl(var(--primary))]"
          onClick={onNextLesson}
        >
          Следующее задание{nextLessonTitle ? `: ${nextLessonTitle}` : ''} →
        </button>
      )}
    </div>
  );
}
