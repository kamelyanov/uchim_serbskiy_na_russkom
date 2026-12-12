import { Flame, Palette as PaletteIcon, UserRound, Zap } from 'lucide-react';
import { MainMenu, type MainSection } from './MainMenu';
import { Owl } from './Owl';
import { PALETTE_NAMES, nextPalette, type Palette } from '../lib/palettes';
import type { Script } from '../types';
import { cn } from '@/lib/utils';

interface Props {
  current?: MainSection;
  script: Script;
  palette: Palette;
  streak: number;
  xp: number;
  isAuthenticated: boolean;
  onHome: () => void;
  onNavigate: (section: MainSection) => void;
  onToggleScript: () => void;
  onTogglePalette: () => void;
  onOpenAccount: () => void;
}

export function AppHeader({ current, script, palette, streak, xp, isAuthenticated, onHome, onNavigate, onToggleScript, onTogglePalette, onOpenAccount }: Props) {
  return (
    <>
      <div className="h-11 w-full shrink-0" aria-hidden="true" />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto w-full max-w-xl px-5 lg:max-w-4xl">
        <div className="screen-header -mx-5 px-4 py-2">
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={onHome} aria-label="На главную" title="Učimo srpski znajući ruski" className="flex min-w-0 cursor-pointer items-center gap-2 rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]">
            <Owl size={28} />
            <span className="truncate font-narrow text-lg font-semibold uppercase leading-none tracking-tight text-[hsl(var(--primary))] sm:text-xl">Učimo srpski znajući ruski</span>
          </button>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1 text-sm font-medium text-[hsl(var(--gold-deep))]" title="Streak">
              <Flame className="h-4 w-4 fill-current" aria-hidden="true" />{streak}
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-[hsl(var(--primary))]" title="Total XP">
              <Zap className="h-4 w-4 fill-current" aria-hidden="true" />{xp}
            </span>
            <button type="button" onClick={onOpenAccount} aria-label={isAuthenticated ? 'Личный кабинет' : 'Войти или зарегистрироваться'} title={isAuthenticated ? 'Личный кабинет' : 'Войти / зарегистрироваться'} className={cn('flex cursor-pointer items-center gap-1.5 rounded-full bg-secondary py-1.5 text-secondary-foreground transition-all duration-200 hover:scale-105 hover:bg-muted', isAuthenticated ? 'px-1.5' : 'px-2.5')}>
              <UserRound className="h-4 w-4" aria-hidden="true" />
              {!isAuthenticated && <span className="text-xs font-medium">Войти / зарегистрироваться</span>}
            </button>
            <button type="button" onClick={onTogglePalette} aria-label={`Цветовая гамма: ${PALETTE_NAMES[palette]}. Нажми, чтобы переключить`} title={`Гамма: ${PALETTE_NAMES[palette]} → ${PALETTE_NAMES[nextPalette(palette)]}`} className="flex cursor-pointer items-center rounded-full bg-secondary px-2.5 py-1.5 text-secondary-foreground transition-all duration-200 hover:scale-105 hover:bg-muted">
              <PaletteIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={onToggleScript} aria-label="Переключить латиницу / кириллицу" className="flex cursor-pointer items-center rounded-full bg-secondary px-2.5 py-1.5 text-sm text-secondary-foreground transition-all duration-200 hover:scale-105 hover:bg-muted" title="Латиница / кириллица">
              <span className="flex items-center gap-1 leading-none">
                <span className={cn(script === 'latin' ? 'text-sm font-medium' : 'text-[10px] font-medium text-muted-foreground/60')}>ĆL</span>
                <span className="text-[10px] text-muted-foreground/60" aria-hidden="true">↔</span>
                <span className={cn(script === 'cyrillic' ? 'text-sm font-medium' : 'text-[10px] font-medium text-muted-foreground/60')}>ЋЛ</span>
              </span>
            </button>
          </div>
        </div>
        </div>
        </div>
      </header>
      <MainMenu current={current} onNavigate={onNavigate} />
    </>
  );
}
