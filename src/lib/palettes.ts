export type Palette = 'light' | 'dark' | 'sepia' | 'amoled' | 'contrast';

export const PALETTES: Palette[] = ['light', 'dark', 'sepia', 'amoled', 'contrast'];

export const PALETTE_NAMES: Record<Palette, string> = {
  light: 'Светлая',
  dark: 'Тёмная',
  sepia: 'Сепия',
  amoled: 'AMOLED чёрная',
  contrast: 'Высокий контраст',
};

/** Характерные цвета палитры для свотча: [основной, фон]. */
export const PALETTE_SWATCH: Record<Palette, [string, string]> = {
  light: ['hsl(243 75% 59%)', 'hsl(220 14% 97%)'],
  dark: ['hsl(234 89% 74%)', 'hsl(222 47% 11%)'],
  sepia: ['hsl(26 91% 37%)', 'hsl(40 46% 92%)'],
  amoled: ['hsl(213 94% 68%)', 'hsl(0 0% 0%)'],
  contrast: ['hsl(225 100% 40%)', 'hsl(0 0% 100%)'],
};

/** Миграция старых значений localStorage (система палитр до редизайна). */
const LEGACY: Record<string, Palette> = {
  white: 'light',
  blue: 'light',
  green: 'light',
  purple: 'light',
};

export function normalizePalette(saved: string | null): Palette {
  if (PALETTES.includes(saved as Palette)) return saved as Palette;
  if (saved && LEGACY[saved]) return LEGACY[saved];
  return 'light';
}

export function nextPalette(current: Palette): Palette {
  return PALETTES[(PALETTES.indexOf(current) + 1) % PALETTES.length];
}
