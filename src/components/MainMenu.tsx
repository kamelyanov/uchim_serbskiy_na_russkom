import { BookMarked, Library, Dumbbell, Newspaper, Beaker, UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useHideOnScroll } from '../hooks/useHideOnScroll';

export type MainSection = 'vocab' | 'grammar' | 'trainer' | 'reading' | 'lab' | 'profile';

const TABS: { id: MainSection; icon: typeof BookMarked; label: string }[] = [
  { id: 'vocab', icon: BookMarked, label: 'Слова' },
  { id: 'grammar', icon: Library, label: 'Грамматика' },
  { id: 'trainer', icon: Dumbbell, label: 'Тренажёр' },
  { id: 'reading', icon: Newspaper, label: 'Чтение' },
  { id: 'lab', icon: Beaker, label: 'Лаборатория' },
  { id: 'profile', icon: UserRound, label: 'Кабинет' },
];

interface Props {
  /** Активный раздел; на главной не передаётся. */
  current?: MainSection;
  onNavigate: (section: MainSection) => void;
}

/**
 * Вкладки-меню основных экранов. Живёт внутри sticky-обёртки вместе с шапкой
 * экрана: при прокрутке вниз уезжает под шапку, при прокрутке вверх
 * возвращается. Шапка и меню сами включают pointer-events — обёртка их
 * выключает, чтобы скрытое меню не перехватывало клики.
 */
export function MainMenu({ current, onNavigate }: Props) {
  const hidden = useHideOnScroll();

  return (
    <nav
      aria-label="Разделы"
      className={cn(
        'screen-header relative z-0 px-4 py-2 transition-[transform,opacity] duration-300 ease-out',
        hidden
          ? 'pointer-events-none -translate-y-[calc(100%+1rem)] opacity-0'
          : 'pointer-events-auto'
      )}
      inert={hidden}
      aria-hidden={hidden}
    >
      <div className="overflow-x-auto scrollbar-none">
        <div className="flex w-full gap-1 rounded-full bg-secondary p-1">
          {TABS.map(({ id, icon: TabIcon, label }) => {
            const active = current === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 transition-colors',
                  active
                    ? 'bg-card text-[hsl(var(--primary))]'
                    : 'text-[hsl(215_20%_65%)] hover:bg-card hover:text-[hsl(var(--primary))]'
                )}
              >
                <TabIcon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-all',
                    active ? 'stroke-2' : 'group-hover:stroke-2'
                  )}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="max-w-full truncate text-[10px] font-medium leading-none">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
