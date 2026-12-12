import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookMarked, Dumbbell, Flame, Gauge, LogOut, Palette as PaletteIcon, RotateCcw, Settings2, Target, Zap } from 'lucide-react';
import type { Progress, Script } from '../types';
import type { AuthUser } from '../types/auth';
import { DAILY_GOALS, type DailyGoal, type TrainerProgressStore } from '../types/profile';
import type { Palette } from '../lib/palettes';
import { PalettePicker } from '../components/PalettePicker';
import { loadAllTrainerTopicMetas } from '../data/grammar-trainer';
import { loadTrainerProgress } from '../lib/trainer-progress';
import { getLearnedVocabulary, getModuleSummaries, getProfileStatistics } from '../lib/profile-stats';
import { sr } from '../lib/transliterate';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { ProgressBar } from '../components/ProgressBar';
import { SpeakerButton } from '../components/SpeakerButton';
import { cn } from '@/lib/utils';

interface Props {
  user: AuthUser;
  script: Script;
  palette: Palette;
  progress: Progress;
  onBack: () => void;
  onOpenVocab: () => void;
  onOpenVocabTest: () => void;
  onStartWeakMarathon: () => void;
  onToggleScript: () => void;
  onSelectPalette: (palette: Palette) => void;
  onLogout: () => void;
}

export function ProfileScreen({ user, script, palette, progress, onBack, onOpenVocab, onOpenVocabTest, onStartWeakMarathon, onToggleScript, onSelectPalette, onLogout }: Props) {
  const { preferences, updatePreferences } = useUserPreferences();
  const [trainerProgress] = useState<TrainerProgressStore>(loadTrainerProgress);
  const [totalTrainerTopics, setTotalTrainerTopics] = useState(0);

  useEffect(() => {
    let active = true;
    loadAllTrainerTopicMetas().then((metas) => { if (active) setTotalTrainerTopics(metas.length); });
    return () => { active = false; };
  }, []);

  const modules = useMemo(() => getModuleSummaries(progress), [progress]);
  const stats = useMemo(() => getProfileStatistics(progress, trainerProgress), [progress, trainerProgress]);
  const learnedWords = useMemo(() => getLearnedVocabulary(progress.learnedWords), [progress.learnedWords]);

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl px-5 pb-14 lg:max-w-4xl">
      <header className="screen-header sticky top-0 z-40 -mx-5 flex items-center gap-2 px-4 py-3">
        <button type="button" onClick={onBack} aria-label="На главную" className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-lg">Личный кабинет</h1>
      </header>

      <section className="mt-6 rounded-[28px] border border-border bg-[hsl(var(--tint))] p-5 shadow-[var(--shadow-md)]">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--primary))] font-display text-2xl text-[hsl(var(--primary-foreground))]">
            {user.name.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-2xl">{user.name}</h2>
            <p className="mt-1 truncate text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <button type="button" onClick={onLogout} className="btn-push mt-4 border border-border bg-card px-4 py-2 text-sm text-secondary-foreground">
          <LogOut className="h-4 w-4" aria-hidden="true" /> Выйти
        </button>
      </section>

      <section className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Общий прогресс">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
          <Zap className="h-5 w-5 text-[hsl(var(--primary))]" aria-hidden="true" />
          <p className="mt-2 font-display text-2xl">{progress.xp}</p>
          <p className="text-xs text-muted-foreground">XP всего</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
          <Flame className="h-5 w-5 text-[hsl(var(--gold-deep))]" aria-hidden="true" />
          <p className="mt-2 font-display text-2xl">{progress.streak}</p>
          <p className="text-xs text-muted-foreground">Дней подряд</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
          <BookMarked className="h-5 w-5 text-[hsl(var(--success))]" aria-hidden="true" />
          <p className="mt-2 font-display text-2xl">{learnedWords.length}</p>
          <p className="text-xs text-muted-foreground">Слов выучено</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-sm)]">
          <Target className="h-5 w-5 text-[hsl(var(--error))]" aria-hidden="true" />
          <p className="mt-2 font-display text-2xl">{stats.activeErrors}</p>
          <p className="text-xs text-muted-foreground">Активных ошибок</p>
        </div>
      </section>

      <section className="mt-4 rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl">Курс</h2>
            <p className="mt-1 text-sm text-muted-foreground">{stats.completedLessons} из {stats.totalLessons} уроков · {stats.completedModules} из {stats.totalModules} модулей</p>
          </div>
          <span className="font-display text-2xl text-[hsl(var(--primary))]">{stats.modulePercent}%</span>
        </div>
        <ProgressBar value={stats.modulePercent} label="Общий прогресс курса" className="mt-4" />
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {modules.map((module) => (
            <div key={module.id} className="rounded-xl bg-secondary/60 px-3 py-2.5">
              <div className="flex justify-between gap-2 text-xs font-medium">
                <span className="truncate">{module.title}</span>
                <span className="shrink-0 text-muted-foreground">{module.completed}/{module.total}</span>
              </div>
              <ProgressBar value={module.percent} label={`Прогресс: ${module.title}`} className="mt-2" />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--totem-lavender-bg))] text-[hsl(var(--totem-lavender-fg))]"><Dumbbell className="h-5 w-5" /></span>
            <div>
              <h2 className="font-display text-xl">Слабые места</h2>
              <p className="text-sm text-muted-foreground">{stats.weakTopics} грамматических тем · {stats.trainerTopicsStarted}/{totalTrainerTopics} тем в тренажёре</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Марафон соберёт упражнения по темам, где накопилось минимум две ошибки.</p>
          <button type="button" onClick={onStartWeakMarathon} disabled={stats.weakTopics === 0} className="btn-push btn-gradient mt-4 w-full px-4 py-2.5">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Повторить слабые темы
          </button>
          {stats.weakTopics === 0 && <p className="mt-2 text-center text-xs text-muted-foreground">Пока нет тем с двумя и более ошибками.</p>}
        </div>

        <div className="rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl">Мой словарь</h2>
              <p className="mt-1 text-sm text-muted-foreground">Отмечено выученными: {learnedWords.length}</p>
            </div>
            <button type="button" onClick={onOpenVocab} className="text-sm font-medium text-[hsl(var(--primary))] hover:underline">Открыть</button>
          </div>
          <button type="button" onClick={onOpenVocabTest} className="mt-3 flex w-full items-center gap-3 rounded-xl bg-[hsl(var(--tint))] px-3 py-2.5 text-left text-[hsl(var(--primary))] transition-colors hover:bg-[hsl(var(--primary)/0.12)]">
            <Gauge className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">Тест словарного запаса · 50 вопросов</span>
          </button>
          {learnedWords.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {learnedWords.slice(0, 5).map((word) => (
                <li key={word.id} className="flex items-center gap-2 rounded-xl bg-secondary/60 px-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[hsl(var(--primary))]">{sr(word.sr, script)}</p>
                    <p className="truncate text-xs text-muted-foreground">{word.ru}</p>
                  </div>
                  <SpeakerButton text={word.sr} size="sm" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground">Выученные слова появятся здесь после занятий в разделе «Слова».</p>
          )}
        </div>
      </section>

      <section className="mt-4 rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)]">
        <h2 className="flex items-center gap-2 font-display text-xl"><Settings2 className="h-5 w-5" /> Настройки</h2>
        <p className="mt-1 text-sm text-muted-foreground">Цель на день: {preferences.dailyGoal} XP. Текущая серия — {progress.streak} дн.</p>
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Дневная цель">
          {DAILY_GOALS.map((goal: DailyGoal) => (
            <button key={goal} type="button" onClick={() => updatePreferences({ dailyGoal: goal })} aria-pressed={preferences.dailyGoal === goal} className={cn('rounded-full px-3 py-1.5 text-sm font-medium transition-colors', preferences.dailyGoal === goal ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'bg-secondary text-secondary-foreground hover:bg-muted')}>
              {goal} XP
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <button type="button" onClick={onToggleScript} className="btn-push border border-border bg-secondary px-3 py-2 text-sm">Письмо: {script === 'latin' ? 'латиница' : 'кириллица'}</button>
          <div className="flex items-center gap-2">
            <PaletteIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <PalettePicker value={palette} onChange={onSelectPalette} />
          </div>
        </div>
      </section>
    </div>
  );
}
