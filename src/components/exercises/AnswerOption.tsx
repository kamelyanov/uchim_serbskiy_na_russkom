import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { Checked } from '../../lib/exercise-answer';

interface Props {
  children: ReactNode;
  className: string;
  selected: boolean;
  correct: boolean;
  checked: Checked;
  wrong: boolean;
  onClick: () => void;
  variant: 'card' | 'tile';
}

export function AnswerOption({ children, className, selected, correct, checked, wrong, onClick, variant }: Props) {
  return (
    <button
      type="button"
      disabled={checked !== null}
      onClick={onClick}
      className={cn(
        className,
        checked === null && selected && 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.08)] text-[hsl(var(--primary))]',
        checked === null && !selected && variant === 'card' && 'border-border bg-card hover:bg-secondary active:scale-[0.98]',
        checked === 'correct' && correct && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))] text-[hsl(var(--success))]',
        checked === 'correct' && !correct && variant === 'card' && 'border-border bg-card opacity-60',
        checked === 'correct' && !correct && variant === 'tile' && 'opacity-60',
        checked === 'wrong' && selected && !correct && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))] wiggle',
        wrong && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))] text-[hsl(var(--error))]'
      )}
    >
      {children}
    </button>
  );
}
