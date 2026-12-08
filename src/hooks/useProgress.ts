import { useCallback, useEffect, useState } from 'react';
import type { Progress } from '../types';

const KEY = 'ucimo-srpski-progress-v1';

const DEFAULT_PROGRESS: Progress = {
  completedLessons: [],
  xp: 0,
  streak: 0,
  lastPlayed: '',
  unlockedSections: [1],
  learnedWords: [],
  errorStats: {},
};

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
    } catch {
      // storage unavailable — progress is session-only
    }
  }, [progress]);

  const completeLesson = useCallback((lessonId: string, xpEarned: number) => {
    setProgress((p) => {
      const already = p.completedLessons.includes(lessonId);
      const today = todayStr();
      let streak = p.streak;
      if (p.lastPlayed !== today) {
        streak = p.lastPlayed === yesterdayStr() ? p.streak + 1 : 1;
      }
      return {
        ...p,
        completedLessons: already
          ? p.completedLessons
          : [...p.completedLessons, lessonId],
        xp: p.xp + xpEarned,
        streak,
        lastPlayed: today,
      };
    });
  }, []);

  // Открываем модуль и все предыдущие: если пользователь прошёл марафон
  // дальнего модуля, промежуточные закрытыми висеть не должны.
  const unlockSection = useCallback((sectionIndex: number) => {
    setProgress((p) => {
      const missing: number[] = [];
      for (let i = 0; i <= sectionIndex; i++) {
        if (!p.unlockedSections.includes(i)) missing.push(i);
      }
      return missing.length === 0
        ? p
        : { ...p, unlockedSections: [...p.unlockedSections, ...missing] };
    });
  }, []);

  const markWordLearned = useCallback((wordId: string) => {
    setProgress((p) =>
      p.learnedWords.includes(wordId)
        ? p
        : { ...p, learnedWords: [...p.learnedWords, wordId] }
    );
  }, []);

  const recordError = useCallback((topicId: string) => {
    setProgress((p) => ({
      ...p,
      errorStats: { ...p.errorStats, [topicId]: (p.errorStats[topicId] ?? 0) + 1 },
    }));
  }, []);

  /** Одно верное решение в тренировке слабых мест гасит одну ошибку по теме. */
  const fixError = useCallback((topicId: string) => {
    setProgress((p) => {
      const n = p.errorStats[topicId] ?? 0;
      if (n <= 0) return p;
      return {
        ...p,
        errorStats: { ...p.errorStats, [topicId]: n - 1 },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // storage unavailable — nothing to clear
    }
    setProgress(DEFAULT_PROGRESS);
  }, []);

  /** Импорт прогресса из JSON (экспортированного этим же приложением).
   *  Возвращает true, если данные валидны и применены. */
  const importProgress = useCallback((data: unknown): boolean => {
    if (!data || typeof data !== 'object') return false;
    const d = data as Partial<Progress>;
    if (!Array.isArray(d.completedLessons) || typeof d.xp !== 'number') return false;
    setProgress({
      ...DEFAULT_PROGRESS,
      completedLessons: d.completedLessons.filter((x): x is string => typeof x === 'string'),
      xp: d.xp,
      streak: typeof d.streak === 'number' ? d.streak : 0,
      lastPlayed: typeof d.lastPlayed === 'string' ? d.lastPlayed : '',
      unlockedSections: Array.isArray(d.unlockedSections)
        ? d.unlockedSections.filter((x): x is number => typeof x === 'number')
        : [1],
      learnedWords: Array.isArray(d.learnedWords)
        ? d.learnedWords.filter((x): x is string => typeof x === 'string')
        : [],
      errorStats:
        d.errorStats && typeof d.errorStats === 'object' && !Array.isArray(d.errorStats)
          ? Object.fromEntries(
              Object.entries(d.errorStats).filter(
                (e): e is [string, number] => typeof e[1] === 'number'
              )
            )
          : {},
    });
    return true;
  }, []);

  const isCompleted = useCallback(
    (lessonId: string) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons]
  );

  return { progress, completeLesson, unlockSection, markWordLearned, isCompleted, resetProgress, importProgress, recordError, fixError };
}
