import { DAILY_GOALS, type UserPreferences } from '../types/profile';

const PREFERENCES_KEY = 'ucimo-srpski-preferences-v1';

export const DEFAULT_PREFERENCES: UserPreferences = { dailyGoal: 10 };

export function loadPreferences(): UserPreferences {
  try {
    const parsed = JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? '{}') as Partial<UserPreferences>;
    return DAILY_GOALS.includes(parsed.dailyGoal as (typeof DAILY_GOALS)[number])
      ? { dailyGoal: parsed.dailyGoal as UserPreferences['dailyGoal'] }
      : DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(preferences: UserPreferences): boolean {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    return true;
  } catch {
    return false;
  }
}
