// Локальный прогресс ситуативных тем (как прогресс тренажёра грамматики):
// отметки по шагам темы и лучший результат итоговой практики.

export interface TopicProgress {
  wordsDone?: boolean;
  phrasesDone?: boolean;
  /** id пройденных тем тренажёра из блока «Грамматика» темы. */
  grammarDone?: string[];
  practiceBest?: number;
  practiceTotal?: number;
}

export type TopicProgressStore = Record<string, TopicProgress>;

const STORAGE_KEY = 'ucimo-srpski-topics-v1';

export function loadTopicProgress(): TopicProgressStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as TopicProgressStore;
  } catch {
    return {};
  }
}

export function saveTopicProgress(progress: TopicProgressStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Тема остаётся доступной в текущей сессии, даже если хранилище недоступно.
  }
}
