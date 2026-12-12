import type { Progress } from '../types';

export interface RemoteProgressEntry {
  itemType: 'LESSON' | 'VOCABULARY' | 'GRAMMAR' | 'SECTION';
  itemId: string;
  completed: boolean;
  xp: number;
  mistakes: number;
}

export interface ProgressSnapshot {
  entries: RemoteProgressEntry[];
  totals: { xp: number; streak: number; lastPlayed: string };
}

export function mergeRemoteProgress(local: Progress, remote: ProgressSnapshot): Progress {
  const lessons = new Set(local.completedLessons);
  const words = new Set(local.learnedWords);
  const sections = new Set(local.unlockedSections);
  const errors = { ...local.errorStats };
  for (const entry of remote.entries) {
    if (entry.itemType === 'LESSON' && entry.completed) lessons.add(entry.itemId);
    if (entry.itemType === 'VOCABULARY' && entry.completed) words.add(entry.itemId);
    if (entry.itemType === 'SECTION' && entry.completed && /^\d+$/.test(entry.itemId)) sections.add(Number(entry.itemId));
    if (entry.itemType === 'GRAMMAR') errors[entry.itemId] = Math.max(errors[entry.itemId] ?? 0, entry.mistakes);
  }
  return {
    ...local, completedLessons: [...lessons], learnedWords: [...words], unlockedSections: [...sections],
    errorStats: errors, xp: remote.totals.xp, streak: remote.totals.streak, lastPlayed: remote.totals.lastPlayed,
  };
}
