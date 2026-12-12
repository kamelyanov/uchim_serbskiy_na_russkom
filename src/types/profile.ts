export const DAILY_GOALS = [5, 10, 20, 30] as const;
export type DailyGoal = (typeof DAILY_GOALS)[number];

export interface UserPreferences {
  dailyGoal: DailyGoal;
}

export interface TrainerProgressEntry {
  done: number;
  total: number;
  best: number;
}

export type TrainerProgressStore = Record<string, TrainerProgressEntry>;

export interface ModuleSummary {
  id: string;
  title: string;
  completed: number;
  total: number;
  percent: number;
  unlocked: boolean;
}

export interface ProfileStatistics {
  totalLessons: number;
  completedLessons: number;
  totalModules: number;
  completedModules: number;
  modulePercent: number;
  activeErrors: number;
  weakTopics: number;
  trainerTopicsStarted: number;
}
