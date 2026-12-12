import type { Script } from '../../types';
import { sr } from '../../lib/transliterate';
import { cn } from '@/lib/utils';
import type { Checked } from '../../lib/exercise-answer';

interface Props {
  bank: string[];
  selected: string[];
  usedIndices: number[];
  script: Script;
  checked: Checked;
  wrongMarks?: string[];
  placeholder: string;
  morphemes?: boolean;
  onPick: (bankIndex: number) => void;
  onUnpick: (selectedIndex: number) => void;
}

export function TileAssembly({ bank, selected, usedIndices, script, checked, wrongMarks, placeholder, morphemes, onPick, onUnpick }: Props) {
  return (
    <>
      <div
        className={cn(
          'mb-4 flex min-h-[64px] flex-wrap items-center rounded-xl border px-3 py-3 transition-colors',
          morphemes ? 'gap-1' : 'gap-2',
          checked === null && 'dash-quiet bg-secondary/40',
          checked === 'correct' && 'border-[hsl(var(--success))] bg-[hsl(var(--success-bg))]',
          checked === 'wrong' && 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))]'
        )}
        aria-label="Your answer"
      >
        {selected.length === 0 && <span className="text-muted-foreground font-semibold px-1">{placeholder}</span>}
        {selected.map((item, i) => (
          <button key={`${item}-${i}`} type="button" onClick={() => onUnpick(i)} disabled={checked !== null} className="tile pop-in border-[hsl(var(--primary))] text-[hsl(var(--primary))]">
            {sr(item, script)}
            {morphemes && i < selected.length - 1 && <span className="text-muted-foreground">·</span>}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {bank.map((item, i) => (
          <button
            key={`${item}-${i}`}
            type="button"
            className="tile pop-in"
            style={{ animationDelay: `${i * 0.04}s` }}
            disabled={usedIndices.includes(i) || checked !== null}
            onClick={() => onPick(i)}
          >
            {sr(item, script)}
          </button>
        ))}
      </div>
      {wrongMarks && wrongMarks.length > 0 && selected.length === 0 && (
        <p className="mb-4 font-medium text-[hsl(var(--error))]">
          Не подходит:{' '}
          {wrongMarks.map((mark, i) => (
            <span key={i} className="font-serifbian line-through">
              {sr(mark, script)}{i < wrongMarks.length - 1 ? '; ' : ''}
            </span>
          ))}
        </p>
      )}
    </>
  );
}
