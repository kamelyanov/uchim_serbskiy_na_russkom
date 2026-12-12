import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useKeyboardInset } from '../hooks/useKeyboardInset';

interface BarProps {
  children: ReactNode;
  className?: string;
}

export function ExerciseActionBar({ children, className }: BarProps) {
  const keyboardInset = useKeyboardInset();
  return (
    <div
      className={cn('sticky z-20 -mx-5 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur pb-[max(1rem,env(safe-area-inset-bottom))]', className)}
      style={{ bottom: keyboardInset || 0 }}
    >
      <div className="mx-auto w-full lg:max-w-[680px]">{children}</div>
    </div>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'primary' | 'success' | 'error' | 'secondary';
}

export function ExerciseButton({ tone = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'btn-push min-h-12 w-full px-5 py-3 text-base font-semibold',
        tone === 'primary' && 'btn-gradient',
        tone === 'success' && 'bg-[hsl(var(--success))] text-white',
        tone === 'error' && 'bg-[hsl(var(--error))] text-white',
        tone === 'secondary' && 'bg-secondary text-secondary-foreground',
        className
      )}
      {...props}
    />
  );
}
