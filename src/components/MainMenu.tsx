import { BookMarked, Compass, Library, Dumbbell, Newspaper, Beaker } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useHideOnScroll } from '../hooks/useHideOnScroll';

export type MainSection = 'vocab' | 'topics' | 'grammar' | 'trainer' | 'reading' | 'lab';

const TABS: { id: MainSection; icon: typeof BookMarked; label: string }[] = [
  { id: 'vocab', icon: BookMarked, label: 'Слова' },
  { id: 'topics', icon: Compass, label: 'Темы' },
  { id: 'grammar', icon: Library, label: 'Грамматика' },
  { id: 'trainer', icon: Dumbbell, label: 'Тренажёр' },
  { id: 'reading', icon: Newspaper, label: 'Чтение' },
  { id: 'lab', icon: Beaker, label: 'Лаборатория' },
];

interface Props {
  /** Активный раздел; на главной не передаётся. */
  current?: MainSection;
  onNavigate: (section: MainSection) => void;
}

/** Меню скрывается при прокрутке вниз, а компактная шапка остаётся закреплённой. */
export function MainMenu({ current, onNavigate }: Props) {
  const hidden = useHideOnScroll();

  return (
    <div className={cn('mx-auto grid w-full max-w-xl px-5 transition-[grid-template-rows,opacity] duration-300 ease-out lg:max-w-4xl', hidden ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100')}>
    <nav
      aria-label="Разделы"
      className="screen-header pointer-events-auto relative z-10 overflow-hidden px-3 py-2 [box-shadow:none]"
      inert={hidden}
      aria-hidden={hidden}
    >
      <div className="overflow-x-auto scrollbar-none">
        <div className="flex w-full gap-0.5 rounded-xl bg-secondary/60 p-1 sm:gap-1">
          {TABS.map(({ id, icon: TabIcon, label }) => {
            const active = current === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex min-w-[4.1rem] flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-1 sm:min-w-0 sm:px-1',
                  active
                    ? 'bg-card font-semibold text-[hsl(var(--primary))] shadow-[var(--shadow-sm)]'
                    : 'text-muted-foreground hover:bg-card/60 hover:text-foreground'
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
                <span className="max-w-full truncate text-[9px] font-medium leading-none sm:text-[10px]">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
    </div>
  );
}
