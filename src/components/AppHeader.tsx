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
            <button type="button" onClick={onHome} aria-label="На главную" title="Učimo srpski znajući ruski" className="group flex min-w-0 cursor-pointer items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--ring))]">
              <Owl size={28} className="shrink-0 rounded-lg transition-transform duration-200 group-hover:-rotate-3" />
              <span className="hidden truncate font-display text-lg leading-none text-foreground sm:inline">Učimo srpski <span className="font-normal text-muted-foreground">znajući ruski</span></span>
              <span className="hidden truncate font-display text-base leading-none text-foreground min-[400px]:inline sm:hidden">Učimo srpski</span>
            </button>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <div className="flex h-8 items-center gap-2 px-1">
                <span className="flex items-center gap-1 text-xs font-semibold tabular-nums text-[hsl(var(--gold-deep))]" title="Серия дней">
                  <Flame className="h-3.5 w-3.5 fill-current" aria-hidden="true" />{streak}
                </span>
                <span className="h-3 w-px bg-border" aria-hidden="true" />
                <span className="flex items-center gap-1 text-xs font-semibold tabular-nums text-[hsl(var(--primary))]" title="Всего XP">
                  <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />{xp}
                </span>
              </div>
              <button type="button" onClick={onOpenAccount} aria-label={isAuthenticated ? 'Личный кабинет' : 'Войти или зарегистрироваться'} title={isAuthenticated ? 'Личный кабинет' : 'Войти / зарегистрироваться'} className={cn('flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]', isAuthenticated ? 'w-8' : 'w-8 px-0 text-[hsl(var(--primary))] sm:w-auto sm:px-2.5')}>
                <UserRound className="h-4 w-4" aria-hidden="true" />
                {!isAuthenticated && <span className="hidden text-xs font-semibold sm:inline">Войти / зарегистрироваться</span>}
              </button>
              <button type="button" onClick={onTogglePalette} aria-label={`Цветовая гамма: ${PALETTE_NAMES[palette]}. Нажми, чтобы переключить`} title={`Гамма: ${PALETTE_NAMES[palette]} → ${PALETTE_NAMES[nextPalette(palette)]}`} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]">
                <PaletteIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={onToggleScript} aria-label="Переключить латиницу / кириллицу" className="flex h-8 cursor-pointer items-center rounded-lg px-2 text-muted-foreground transition-colors duration-200 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--ring))]" title="Латиница / кириллица">
                <span className="flex items-center gap-1 leading-none">
                  <span className={cn('transition-all', script === 'latin' ? 'text-xs font-bold text-[hsl(var(--primary))]' : 'text-[10px] font-medium text-muted-foreground/60')}>ĆL</span>
                  <span className="text-[9px] text-muted-foreground/50" aria-hidden="true">↔</span>
                  <span className={cn('transition-all', script === 'cyrillic' ? 'text-xs font-bold text-[hsl(var(--primary))]' : 'text-[10px] font-medium text-muted-foreground/60')}>ЋЛ</span>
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
