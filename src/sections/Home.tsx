import { useMemo, useRef, useState } from 'react';
import {
  MessageCircle, MapPin, UserRound, Users, Building2, HeartHandshake,
  Gamepad2, UtensilsCrossed, PawPrint, Apple, Heart, LifeBuoy, Sparkles,
  Shirt, CalendarDays, Plane, BedDouble, Building, GraduationCap, Coffee,
  MessagesSquare, ShoppingCart, Cake, Truck, Stethoscope, TreePine, Landmark,
  Palmtree, ShoppingBag, Trophy, Briefcase, Bird, Music, CloudSun, Map,
  Star, Lock, Check, Flame, Zap, BookOpen, House, Languages, FileText,
  PartyPopper, Clapperboard, CalendarClock, ChefHat, Baby, ClipboardList,
  Newspaper, Drama, History, Award, ThumbsUp, Wand2, SprayCan, Tent,
  Wallet, ScrollText, Recycle, Luggage, Phone, Repeat, Medal, Wrench,
  Compass, Mic, HeartPulse, Share2, Clock, Camera, Navigation,
  Palette as PaletteIcon,
  Handshake, Smile, Laugh, Mountain, Tv, CalendarCheck, Megaphone, Quote,
  Lightbulb, HeartCrack, Target, KeyRound, Thermometer, Boxes, Scale,
  ClipboardCheck, Sprout, Route, Gavel, CloudRain, Flag, Shield, Radio,
  ThumbsDown, Swords, CloudLightning, Brain, HelpCircle, BadgeCheck, Ban,
  Feather, Percent, Globe, Home as HomeIcon, Play, RotateCcw, ChevronRight,
  Download, Upload,
  BookMarked, Library,
  Dumbbell,
  Volume2, Type, Beaker,
  type LucideIcon,
} from 'lucide-react';
import type { Progress, Script, Theme } from '../types';
import { sections, findLesson, findNextLessonId, firstIncompleteInSection, allLessons } from '../data';
import { sr } from '../lib/transliterate';
import { TipsSheet } from '../components/TipsSheet';
import { Owl } from '../components/Owl';
import { PALETTE_NAMES, PALETTE_SWATCH, PALETTES, nextPalette, type Palette } from '../lib/palettes';
import { cn } from '@/lib/utils';

const ICONS: Record<string, LucideIcon> = {
  MessageCircle, MapPin, UserRound, Users, Building2, HeartHandshake,
  Gamepad2, UtensilsCrossed, PawPrint, Apple, Heart, LifeBuoy, Sparkles,
  Shirt, CalendarDays, Plane, BedDouble, Building, GraduationCap, Coffee,
  MessagesSquare, ShoppingCart, Cake, Truck, Stethoscope, TreePine, Landmark,
  Palmtree, ShoppingBag, Trophy, Briefcase, Bird, Music, CloudSun, Map,
  House, Languages, FileText, PartyPopper, Clapperboard, CalendarClock,
  ChefHat, Baby, ClipboardList, Newspaper, Drama, History, Award, ThumbsUp,
  Wand2, SprayCan, Tent,
  Wallet, ScrollText, Recycle, Luggage, Phone, Repeat, Medal, Wrench,
  Compass, Mic, HeartPulse, Share2, Clock, Camera, Navigation,
  Palette: PaletteIcon,
  Volume2, Type,
  Handshake, Smile, Laugh, Mountain, Tv, CalendarCheck, Megaphone, Quote,
  Lightbulb, HeartCrack, Target, KeyRound, Thermometer, Boxes, Scale,
  ClipboardCheck, Sprout, Route, Gavel, CloudRain, Flag, Shield, Radio,
  ThumbsDown, Swords, CloudLightning, Brain, HelpCircle, BadgeCheck, Ban,
  Feather, Percent, Globe, HomeIcon, Play,
};

interface Props {
  script: Script;
  onToggleScript: () => void;
  palette: Palette;
  onTogglePalette: () => void;
  onSelectPalette: (palette: Palette) => void;
  progress: Progress;
  onStartLesson: (lessonId: string) => void;
  onStartSection: (sectionIndex: number) => void;
  onResetProgress: () => void;
  onImportProgress: (data: unknown) => boolean;
  onStartWeakMarathon: () => void;
  /** Есть ли накопленные слабые темы для персонального марафона. */
  hasWeakSpots: boolean;
  onOpenGrammar: () => void;
  onOpenVocab: () => void;
  onOpenReading: () => void;
  onOpenLab: () => void;
  onOpenTrainer: () => void;
}

export function Home({ script, onToggleScript, palette, onTogglePalette, onSelectPalette, progress, onStartLesson, onStartSection, onResetProgress, onImportProgress, onStartWeakMarathon, hasWeakSpots, onOpenGrammar, onOpenVocab, onOpenReading, onOpenLab, onOpenTrainer }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tipsTheme, setTipsTheme] = useState<Theme | null>(null);

  const nextLessonId = useMemo(
    () => findNextLessonId(progress.completedLessons),
    [progress.completedLessons]
  );

  // Секретные уроки (hidden) открываются, когда весь курс пройден.
  const courseDone = useMemo(
    () =>
      allLessons.every((loc) => {
        const lesson = loc.theme.lessons[loc.lessonIndex];
        return lesson.hidden || progress.completedLessons.includes(lesson.id);
      }),
    [progress.completedLessons]
  );

  const isUnlocked = (lessonId: string): boolean => {
    // unlocked if it is the next lesson in the global path
    if (lessonId === nextLessonId) return true;
    // or if its section was unlocked via a marathon — but only the first
    // incomplete lesson of that section, not all of them
    const loc = findLesson(lessonId);
    if (loc == null) return false;
    // sectionIndex — позиция в массиве sections, а не её поле index
    // (совпадают, пока массив упорядочен по index, но не полагаемся на это)
    const sectionId = sections[loc.sectionIndex].index;
    if (!progress.unlockedSections.includes(sectionId)) return false;
    return lessonId === firstIncompleteInSection(sectionId, progress.completedLessons);
  };

  const totalLessons = useMemo(
    () => sections.reduce((n, s) => n + s.units.reduce((m, u) => m + u.lessons.length, 0), 0),
    []
  );

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl lg:max-w-4xl px-4 pb-14">
      {/* Sticky header */}
      <header className="sticky top-0 z-40 -mx-4 border-b border-border bg-background/95 px-4 py-2 backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Наверх"
              title="Наверх"
              className="flex min-w-0 cursor-pointer items-center gap-2 rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]"
            >
              <Owl size={28} />
              <span
                className="truncate font-narrow text-lg font-semibold uppercase leading-none tracking-tight text-[hsl(var(--primary))] sm:text-xl"
                title="Učimo srpski znajući ruski"
              >
                Učimo srpski znajući ruski
              </span>
            </button>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1 text-sm font-medium text-[hsl(var(--gold-deep))] transition-transform duration-200 hover:scale-105" title="Streak">
              <Flame className="h-4 w-4 fill-current" aria-hidden="true" />
              {progress.streak}
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-[hsl(var(--primary))] transition-transform duration-200 hover:scale-105" title="Total XP">
              <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
              {progress.xp}
            </span>
            <button
              type="button"
              onClick={onTogglePalette}
              aria-label={`Цветовая гамма: ${PALETTE_NAMES[palette]}. Нажми, чтобы переключить`}
              title={`Гамма: ${PALETTE_NAMES[palette]} → ${PALETTE_NAMES[nextPalette(palette)]}`}
              className="flex cursor-pointer items-center rounded-full bg-secondary px-2.5 py-1.5 text-secondary-foreground transition-all duration-200 hover:scale-105 hover:bg-muted"
            >
              <PaletteIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleScript}
              aria-label="Переключить латиницу / кириллицу"
              className="flex cursor-pointer items-center rounded-full bg-secondary px-2.5 py-1.5 text-sm text-secondary-foreground transition-all duration-200 hover:scale-105 hover:bg-muted"
              title="Латиница / кириллица"
            >
              <span className="flex items-center gap-1 leading-none">
                <span className={cn(script === 'latin' ? 'text-sm font-medium' : 'text-[10px] font-medium text-muted-foreground/60')}>ĆL</span>
                <span className="text-[10px] text-muted-foreground/60" aria-hidden="true">↔</span>
                <span className={cn(script === 'cyrillic' ? 'text-sm font-medium' : 'text-[10px] font-medium text-muted-foreground/60')}>ЋЛ</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Tabs: segmented control (прокручивается по горизонтали на узком экране) */}
      <div className="sticky top-[calc(3rem+2px)] z-30 -mx-4 border-b border-border bg-background/95 px-4 py-2 backdrop-blur">
        <div className="overflow-x-auto scrollbar-none">
          <div className="flex w-max min-w-full gap-1 rounded-full bg-secondary p-1">
            {[
              { onClick: onOpenVocab, icon: BookMarked, label: 'Слова' },
              { onClick: onOpenGrammar, icon: Library, label: 'Грамматика' },
              { onClick: onOpenTrainer, icon: Dumbbell, label: 'Тренажёр' },
              { onClick: onOpenReading, icon: Newspaper, label: 'Чтение' },
              { onClick: onOpenLab, icon: Beaker, label: 'Лаборатория' },
            ].map(({ onClick, icon: TabIcon, label }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                className="flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground sm:flex-1"
              >
                <TabIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden min-[420px]:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {sections.map((section) => {
        // Кнопка «Начать модуль» скрыта на первом модуле и на уже начатых
        // (есть хотя бы один пройденный урок — модуль идёт по урокам).
        const started = section.units.some((u) =>
          u.lessons.some((l) => progress.completedLessons.includes(l.id))
        );
        const showStart = section.index !== sections[0].index && !started;
        return (
        <div key={section.id} className="mt-3">
          {/* Section card */}
          {section.units.length > 0 ? (
            <div className="mb-2.5 flex items-center gap-3 rounded-xl bg-secondary px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="mb-0.5 flex items-center gap-2">
                  <p className="text-sm font-semibold">
                    {section.titleRu}
                  </p>
                  <span className="rounded-full bg-card px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    CEFR {section.cefr}
                  </span>
                </div>
                <p className="truncate text-xs text-muted-foreground">{section.descriptionRu}</p>
              </div>
              {showStart && (
                <button
                  type="button"
                  onClick={() => onStartSection(section.index)}
                  className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-[hsl(var(--primary))] transition-colors hover:bg-muted"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Начать модуль
                </button>
              )}
            </div>
          ) : (
            <div className="mb-2.5 rounded-xl border border-dashed border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-muted-foreground">{section.titleRu}</p>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {section.cefr} · Скоро
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">{section.descriptionRu}</p>
            </div>
          )}

          {/* Units */}
          {section.units.map((unit) => {
            const Icon = ICONS[unit.icon] ?? Star;
            const visibleLessons = unit.lessons.filter((l) => !l.hidden);
            const completedCount = visibleLessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const unitDone = completedCount === visibleLessons.length;
            return (
              <div key={unit.id} className="mb-4">
                {/* Unit header card */}
                <div className="mx-auto mb-2.5 flex w-[90%] items-center gap-3 rounded-xl bg-secondary px-3 py-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `hsl(${unit.color} / 0.15)`, color: `hsl(${unit.colorDeep})` }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold leading-tight">{unit.titleRu}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {sr(unit.titleSr, script)} · {completedCount}/{visibleLessons.length}
                      {unitDone && ' · пройдено ★'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTipsTheme(unit)}
                    className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label={`Справочник: ${unit.titleRu}`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Справочник</span>
                  </button>
                </div>

                {/* Lesson list cards */}
                <div className="mx-auto flex w-4/5 flex-col gap-2.5">
                  {unit.lessons.map((lesson, li) => {
                    if (lesson.hidden && !courseDone) return null;
                    const done = progress.completedLessons.includes(lesson.id);
                    const unlocked = isUnlocked(lesson.id);
                    const clickable = done || (lesson.hidden ? courseDone : unlocked);
                    const isNext = lesson.id === nextLessonId;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        disabled={!clickable}
                        onClick={() => clickable && onStartLesson(lesson.id)}
                        title={done ? 'Пройдено — нажми, чтобы повторить' : undefined}
                        aria-label={`${lesson.titleRu}${done ? ' (пройден, нажми чтобы повторить)' : unlocked ? '' : ' (заблокирован)'}`}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl border bg-card px-3 py-2.5 text-left transition-colors',
                          clickable && 'cursor-pointer hover:bg-secondary/60',
                          isNext
                            ? 'border-[hsl(var(--primary))]'
                            : 'border-border',
                          !clickable && 'cursor-not-allowed opacity-55'
                        )}
                      >
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                          style={
                            done
                              ? { backgroundColor: 'hsl(var(--gold) / 0.18)', color: 'hsl(var(--gold-deep))' }
                              : unlocked
                                ? { backgroundColor: `hsl(${unit.color} / 0.15)`, color: `hsl(${unit.colorDeep})` }
                                : { backgroundColor: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }
                          }
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {lesson.hidden && (
                          <span className="shrink-0 rounded-full bg-[hsl(var(--error-bg))] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[hsl(var(--error))]">
                            18+
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] leading-tight text-muted-foreground">
                            Урок {li + 1} · {sr(lesson.titleSr, script)}
                          </span>
                          <span className={cn(
                            'block truncate text-sm font-medium leading-snug',
                            !clickable && 'text-muted-foreground'
                          )}>
                            {lesson.titleRu}
                          </span>
                        </span>
                        {isNext && (
                          <span className="shrink-0 rounded-full bg-[hsl(var(--primary))] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[hsl(var(--primary-foreground))]">
                            Старт
                          </span>
                        )}
                        {done ? (
                          <Check className="h-4 w-4 shrink-0 text-[hsl(var(--gold-deep))]" aria-hidden="true" />
                        ) : unlocked ? (
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                        ) : (
                          <Lock className="h-4 w-4 shrink-0 text-muted-foreground/60" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Planned units for coming-soon sections */}
          {section.units.length === 0 && section.plannedUnits && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {section.plannedUnits.map((u, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 rounded-xl border border-dashed border-border px-3.5 py-2.5 text-muted-foreground"
                >
                  <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium">{u.titleRu}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        );
      })}

      {/* Footer stats */}
      <footer className="mt-6 border-t-2 border-border pt-4 text-center">
        <p className="text-sm font-medium text-muted-foreground">
          {progress.completedLessons.length}/{totalLessons} уроков пройдено ·{' '}
          {progress.xp} XP · серия {progress.streak} дн.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Прогресс сохраняется только в этом браузере — экспортируйте его, чтобы перенести на другое устройство.
        </p>
        {hasWeakSpots && (
          <button
            type="button"
            onClick={onStartWeakMarathon}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-4 py-2 text-sm font-medium text-[hsl(var(--primary-foreground))] transition-opacity hover:opacity-90"
          >
            <Target className="h-4 w-4" aria-hidden="true" />
            Марафон слабых мест
          </button>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'ucimo-srpski-progress.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Экспорт
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Импорт
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Сбросить весь прогресс? Это удалит уроки, XP и серию, сохранённые в этом браузере.')) {
                onResetProgress();
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Сбросить прогресс
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (!file) return;
            file.text().then((text) => {
              let ok = false;
              try {
                ok = onImportProgress(JSON.parse(text));
              } catch {
                ok = false;
              }
              window.alert(ok
                ? 'Прогресс успешно импортирован.'
                : 'Не удалось импортировать: файл не похож на экспорт прогресса.');
            });
          }}
        />

        {/* Palette picker */}
        <div className="mt-4 border-t-2 border-border pt-4">          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Цветовая гамма
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {PALETTES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => onSelectPalette(p)}
                aria-pressed={palette === p}
                aria-label={PALETTE_NAMES[p]}
                title={PALETTE_NAMES[p]}
                className={cn(
                  'flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-all',
                  palette === p
                    ? 'scale-110 border-[hsl(var(--primary))]'
                    : 'border-transparent hover:scale-105'
                )}
              >
                <span
                  className="h-5 w-5 rounded-full border border-black/15"
                  style={{
                    background: `linear-gradient(90deg, ${PALETTE_SWATCH[p][0]} 50%, ${PALETTE_SWATCH[p][1]} 50%)`,
                  }}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </footer>

      {tipsTheme && (
        <TipsSheet theme={tipsTheme} script={script} onClose={() => setTipsTheme(null)} />
      )}
    </div>
  );
}
