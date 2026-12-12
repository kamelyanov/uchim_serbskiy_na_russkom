import { PALETTE_NAMES, PALETTE_SWATCH, PALETTES, type Palette } from '../lib/palettes';
import { cn } from '@/lib/utils';

interface Props {
  value: Palette;
  onChange: (palette: Palette) => void;
}

export function PalettePicker({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {PALETTES.map((palette) => (
        <button
          key={palette}
          type="button"
          onClick={() => onChange(palette)}
          aria-pressed={value === palette}
          aria-label={PALETTE_NAMES[palette]}
          title={PALETTE_NAMES[palette]}
          className={cn(
            'flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-all',
            value === palette ? 'scale-110 border-[hsl(var(--primary))]' : 'border-transparent hover:scale-105'
          )}
        >
          <span
            className="h-5 w-5 rounded-full border border-black/15"
            style={{ background: `linear-gradient(90deg, ${PALETTE_SWATCH[palette][0]} 50%, ${PALETTE_SWATCH[palette][1]} 50%)` }}
            aria-hidden="true"
          />
        </button>
      ))}
    </div>
  );
}
